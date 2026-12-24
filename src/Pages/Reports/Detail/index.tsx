import { useEffect } from 'react';

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Stack,
  Typography
} from '@mui/material';
import { DateTime } from 'luxon';
import { useNavigate, useParams } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { detailAction, reprocessAction } from '@/redux/reports/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import { useReportsBasePath } from '../shared';
import { ClassificationChip, PriorityChip, StatusChip } from '../shared/Chip';

const REPROCESSABLE: TReportStatus[] = ['RECEIVED', 'CLASSIFYING', 'CLASSIFIED', 'SYNCING', 'FAILED'];

const ReportItemCard = ({ item }: { item: TReportItem }) => (
  <Card variant="outlined" sx={{ mb: 2 }}>
    <CardContent>
      <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
        <Chip size="small" label={item.type} color={item.type === 'BUG' ? 'warning' : 'primary'} />
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          {item.title}
        </Typography>
      </Stack>
      <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', mb: 1 }}>
        {item.description}
      </Typography>
      {item.criteria && item.criteria.length > 0 && (
        <Box sx={{ mt: 1 }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
            Criterios de aceptación
          </Typography>
          <Box component="ul" sx={{ mt: 0.5, pl: 2 }}>
            {item.criteria.map((c, i) => (
              <li key={i}>
                <Typography variant="body2">{c}</Typography>
              </li>
            ))}
          </Box>
        </Box>
      )}
      {item.externalUrl && (
        <Box sx={{ mt: 1 }}>
          <Button size="small" href={item.externalUrl} target="_blank" rel="noopener noreferrer">
            Ver en {item.externalProvider ?? 'externo'}
          </Button>
        </Box>
      )}
    </CardContent>
  </Card>
);

const ReportsDetail = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const basePath = useReportsBasePath();
  const { user } = useAuth();
  const { reportId } = useParams<{ reportId: string }>();
  const { data, isLoading, error, isReprocessing, reprocessError } = useAppSelector((state) => state.reports.detail);

  useEffect(() => {
    if (reportId) {
      dispatch(detailAction(reportId));
    }
  }, [dispatch, reportId]);

  if (isLoading && !data) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button variant="outlined" onClick={() => navigate(basePath)}>
          Volver
        </Button>
      </Box>
    );
  }

  if (!data) return null;

  const canReprocess = user?.level === 'AGENCY' && user?.role === 'ADMIN' && REPROCESSABLE.includes(data.status);

  const handleReprocess = () => {
    if (reportId) {
      dispatch(reprocessAction(reportId));
    }
  };

  return (
    <Box>
      <Stack direction="row" spacing={2} sx={{ mb: 3, alignItems: 'center' }}>
        <Button variant="outlined" onClick={() => navigate(basePath)}>
          ← Volver
        </Button>
        <Typography variant="h4" sx={{ flexGrow: 1 }}>
          {data.title}
        </Typography>
        {canReprocess && (
          <Button variant="contained" color="warning" onClick={handleReprocess} disabled={isReprocessing}>
            {isReprocessing ? 'Reprocesando…' : 'Reprocesar'}
          </Button>
        )}
      </Stack>

      {reprocessError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {reprocessError}
        </Alert>
      )}

      <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
        <StatusChip status={data.status} />
        <ClassificationChip value={data.classification} />
        <PriorityChip value={data.priority} />
        {data.severity && <Chip size="small" label={`Severidad: ${data.severity}`} color="error" variant="outlined" />}
      </Stack>

      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
            {data.description}
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ mb: 3 }}>
        <Typography variant="caption" color="text.secondary">
          Enviado por {data.submittedBy?.email ?? 'desconocido'} ·{' '}
          {DateTime.fromISO(data.createdAt).toFormat('dd/LL/yyyy HH:mm')}
          {data.project && ` · ${data.project.name}`}
          {` · Cliente: ${data.client.name}`}
        </Typography>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {data.items.length > 0 && (
        <>
          <Typography variant="h6" gutterBottom>
            Tareas generadas
          </Typography>
          {data.items.map((item) => (
            <ReportItemCard key={item.id} item={item} />
          ))}
        </>
      )}

      {data.lastError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          Último error: {data.lastError}
        </Alert>
      )}
    </Box>
  );
};

export default ReportsDetail;
