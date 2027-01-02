import { useCallback, useEffect, useState } from 'react';

import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Alert, Box, Button, CircularProgress, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { DateTime } from 'luxon';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { triageAction, triageListAction, triageResetAction } from '@/redux/reports/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import { PriorityChip } from '../shared/Chip';
import TriageActionDialog from '../shared/TriageActionDialog';

type TDialogState = {
  open: boolean;
  mode: 'approve' | 'reject';
  report: TReportDetail | null;
};

const TriagePage = () => {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { clientSlug } = useAuth();

  const { listData, listLoading, listError, actionLoading, actionError, actionSuccess, lastAction } = useAppSelector(
    (state) => state.reports.triage
  );

  const [dialog, setDialog] = useState<TDialogState>({ open: false, mode: 'approve', report: null });

  if (actionSuccess && dialog.open) {
    setDialog({ open: false, mode: 'approve', report: null });
  }

  const dialogOpen = dialog.open && !actionSuccess;

  useEffect(() => {
    dispatch(triageListAction());
  }, [dispatch]);

  useEffect(() => {
    if (actionSuccess) {
      if (lastAction === 'approve') {
        enqueueSnackbar('Reporte aprobado. Iniciando clasificación.', { variant: 'success' });
      } else if (lastAction === 'reject') {
        enqueueSnackbar('Reporte rechazado.', { variant: 'info' });
      }
      dispatch(triageResetAction());
    }
  }, [actionSuccess, lastAction, dispatch, enqueueSnackbar]);

  const openApproveDialog = useCallback(
    (report: TReportDetail) => {
      dispatch(triageResetAction());
      setDialog({ open: true, mode: 'approve', report });
    },
    [dispatch]
  );

  const openRejectDialog = useCallback(
    (report: TReportDetail) => {
      dispatch(triageResetAction());
      setDialog({ open: true, mode: 'reject', report });
    },
    [dispatch]
  );

  const closeDialog = useCallback(() => {
    setDialog({ open: false, mode: 'approve', report: null });
    dispatch(triageResetAction());
  }, [dispatch]);

  const handleConfirm = useCallback(
    (reason?: string) => {
      if (!dialog.report) return;
      dispatch(
        triageAction({
          reportId: dialog.report.id,
          action: dialog.mode,
          reason
        })
      );
    },
    [dispatch, dialog]
  );

  const handleRefresh = () => {
    dispatch(triageListAction());
  };

  const columns: GridColDef<TReportDetail>[] = [
    {
      field: 'title',
      headerName: 'Título',
      flex: 1,
      minWidth: 240,
      renderCell: (params) => (
        <Box
          sx={{ cursor: 'pointer', color: 'primary.main', textDecoration: 'underline' }}
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/c/${clientSlug}/reports/${params.row.id}`);
          }}
        >
          {params.row.title}
        </Box>
      )
    },
    {
      field: 'submittedBy',
      headerName: 'Reportado por',
      width: 220,
      valueGetter: (_, row) => row.submittedBy?.email ?? '—'
    },
    {
      field: 'priority',
      headerName: 'Prioridad',
      width: 120,
      renderCell: (params) => <PriorityChip value={params.row.priority} />
    },
    {
      field: 'createdAt',
      headerName: 'Creado',
      width: 170,
      valueFormatter: (value: string) => DateTime.fromISO(value).toFormat('dd/LL/yyyy HH:mm')
    },
    {
      field: 'actions',
      headerName: 'Acciones',
      width: 140,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={0}>
          <Tooltip title="Aprobar">
            <IconButton
              size="small"
              color="success"
              onClick={(e) => {
                e.stopPropagation();
                openApproveDialog(params.row);
              }}
            >
              <CheckCircleIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Rechazar">
            <IconButton
              size="small"
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                openRejectDialog(params.row);
              }}
            >
              <CancelIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      )
    }
  ];

  const rows = listData ?? [];

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          mb: 2,
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'space-between'
        }}
      >
        <Typography variant="h4">Triage</Typography>
        <Button
          startIcon={<RefreshIcon />}
          onClick={handleRefresh}
          disabled={listLoading}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          Actualizar
        </Button>
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Reportes de tus usuarios finales que requieren tu aprobación antes de procesarse.
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Al <strong>aprobar</strong>, el reporte entra al pipeline de clasificación IA y se sincroniza con tu herramienta
        de gestión. Al <strong>rechazar</strong>, se cierra y el usuario recibe una notificación con tu motivo.
      </Alert>

      {listError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {listError}
        </Alert>
      )}

      {listLoading && rows.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
          <CircularProgress />
        </Box>
      ) : rows.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No hay reportes pendientes de triage
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Cuando un usuario final reporte algo, aparecerá acá para que lo revises.
          </Typography>
        </Box>
      ) : (
        <Box sx={{ height: { xs: 480, sm: 560 }, width: '100%' }}>
          <DataGrid
            rows={rows}
            columns={columns}
            getRowId={(r) => r.id}
            loading={listLoading}
            disableColumnMenu
            disableColumnSorting
            pageSizeOptions={[10, 20, 50]}
            sx={{ '& .MuiDataGrid-row': { cursor: 'pointer' } }}
            onRowClick={(params) => {
              navigate(`/c/${clientSlug}/reports/${params.row.id}`);
            }}
          />
        </Box>
      )}

      <TriageActionDialog
        open={dialogOpen}
        mode={dialog.mode}
        report={dialog.report}
        isLoading={actionLoading}
        error={actionError}
        onClose={closeDialog}
        onConfirm={handleConfirm}
      />
    </Box>
  );
};

export default TriagePage;
