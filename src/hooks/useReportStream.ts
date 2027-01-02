import { useEffect, useRef } from 'react';

import { fetchEventSource } from '@microsoft/fetch-event-source';
import { useSnackbar } from 'notistack';

import { detailStreamUpdateAction } from '@/redux/reports/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

const TERMINAL: TReportStatus[] = ['SYNCED', 'CLOSED'];

/**
 * Toasts only on meaningful transitions. Silent intermediate states keep the
 * noise down — the user just triggered those or the pipeline moves too fast
 * to make a toast useful.
 */
const TOAST_MESSAGE: Partial<Record<TReportStatus, string>> = {
  CLASSIFYING: 'Iniciando clasificación con IA…',
  CLASSIFIED: 'Clasificación completada. Generando tareas…',
  SYNCED: '¡Reporte sincronizado! Las tareas fueron creadas.',
  FAILED: 'El procesamiento falló. Revisá el error.',
  CLOSED: 'Reporte cerrado.'
};

const TOAST_SEVERITY: Partial<Record<TReportStatus, 'info' | 'success' | 'warning' | 'error'>> = {
  SYNCED: 'success',
  FAILED: 'error',
  CLOSED: 'warning'
};

export const useReportStream = (reportId: string | undefined) => {
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const status = useAppSelector((state) => state.reports.detail.data?.status);
  const accessToken = useAppSelector((state) => state.auth.login.accessToken);

  const prevStatusRef = useRef<TReportStatus | null>(null);

  useEffect(() => {
    if (!status) return;
    const prev = prevStatusRef.current;

    if (prev && prev !== status) {
      const message = TOAST_MESSAGE[status];

      if (message) {
        enqueueSnackbar(message, { variant: TOAST_SEVERITY[status] ?? 'info' });
      }
    }
    prevStatusRef.current = status;
  }, [status, enqueueSnackbar]);

  const isTerminal = status ? TERMINAL.includes(status) : false;

  useEffect(() => {
    if (!reportId || !accessToken || isTerminal) return;

    const baseUrl = import.meta.env.VITE_API_URL;
    const url = `${baseUrl}/reports/${reportId}/stream`;
    const controller = new AbortController();

    void fetchEventSource(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'text/event-stream'
      },
      signal: controller.signal,
      openWhenHidden: true,

      onopen: async (response) => {
        if (response.ok && response.headers.get('content-type')?.includes('text/event-stream')) {
          return;
        }
        const err = new Error(`SSE open failed: ${response.status}`) as Error & {
          status?: number;
        };
        err.status = response.status;
        throw err;
      },

      onmessage: (msg) => {
        if (!msg.data) return;

        try {
          const data = JSON.parse(msg.data) as TReportDetail;
          dispatch(detailStreamUpdateAction(data));
        } catch {
          // Malformed message — ignore. Server bug, not worth crashing UI.
        }
      },

      onerror: (err: unknown) => {
        const status = (err as { status?: number })?.status;

        if (status && status >= 400 && status < 500) {
          throw err;
        }

        return 3000;
      },

      onclose: () => {
        // Server completed the stream. This is expected when the report
        // reached a terminal state — no action needed.
      }
    }).catch((err) => {
      const status = (err as { status?: number })?.status;

      if (status !== 401 && status !== 403 && status !== 404) {
        console.warn('[SSE] Stream error:', err);
      }
    });

    return () => {
      controller.abort();
    };
  }, [reportId, accessToken, isTerminal, dispatch]);
};
