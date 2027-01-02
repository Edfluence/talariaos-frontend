import { useEffect } from 'react';

import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassIcon from '@mui/icons-material/HourglassEmpty';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CircularProgress,
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { PieChart } from '@mui/x-charts/PieChart';
import { DateTime } from 'luxon';
import { useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { useIsSmallScreen } from '@/hooks/useResponsive';
import { ClassificationChip, PriorityChip, StatusChip } from '@/Pages/Reports/shared/Chip';
import { fetchDashboardAction } from '@/redux/dashboard/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

const formatResolution = (minutes: number): string => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours < 24) return `${hours}h ${mins}m`;
  const days = Math.floor(hours / 24);

  return `${days}d ${hours % 24}h`;
};

const ClientDashboard = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmall = useIsSmallScreen();
  const { client, clientSlug } = useAuth();
  const { data, isLoading, error } = useAppSelector((state) => state.dashboard.fetch);

  useEffect(() => {
    dispatch(fetchDashboardAction());
  }, [dispatch]);

  if (isLoading && !data) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  if (!data) return null;

  const { metrics, distribution, recentActivity } = data;

  const chartData = [
    { id: 'feature', label: 'Features', value: distribution.features, color: theme.palette.primary.main },
    { id: 'fix', label: 'Fixes', value: distribution.fixes, color: theme.palette.secondary.main },
    {
      id: 'unclassified',
      label: 'Sin clasificar',
      value: distribution.unclassified,
      color: theme.palette.grey[400]
    }
  ].filter((d) => d.value > 0);

  const hasDistribution = chartData.length > 0;
  const hasPendingTriage = metrics.pendingTriage > 0;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Resumen de la actividad de {client?.name ?? 'tu cliente'}.
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <AssignmentIcon color="primary" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  TOTAL
                </Typography>
              </Stack>
              <Typography variant="h3">{metrics.totalReports}</Typography>
              <Typography variant="caption" color="text.secondary">
                Todos los reportes
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            sx={{
              height: '100%',
              cursor: hasPendingTriage ? 'pointer' : 'default',
              border: hasPendingTriage ? '2px solid' : 'none',
              borderColor: 'warning.main',
              transition: 'transform 0.1s',
              '&:hover': hasPendingTriage ? { transform: 'translateY(-2px)' } : {}
            }}
            onClick={() => hasPendingTriage && navigate(`/c/${clientSlug}/triage`)}
          >
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <PendingActionsIcon color={hasPendingTriage ? 'warning' : 'disabled'} fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  PENDIENTES DE TRIAGE
                </Typography>
              </Stack>
              <Typography variant="h3" color={hasPendingTriage ? 'warning.main' : 'text.primary'}>
                {metrics.pendingTriage}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {hasPendingTriage ? 'Click para revisar →' : 'Nada pendiente'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <HourglassIcon color="info" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  EN PROGRESO
                </Typography>
              </Stack>
              <Typography variant="h3">{metrics.inProgress}</Typography>
              <Typography variant="caption" color="text.secondary">
                En clasificación o sincronización
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <CheckCircleIcon color="success" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  RESUELTOS
                </Typography>
              </Stack>
              <Typography variant="h3">{metrics.resolved}</Typography>
              {metrics.averageResolutionMinutes !== null ? (
                <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                  <AccessTimeIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary">
                    Promedio: {formatResolution(metrics.averageResolutionMinutes)}
                  </Typography>
                </Stack>
              ) : (
                <Typography variant="caption" color="text.secondary">
                  Sin datos aún
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title="Distribución" subheader="Features vs Fixes" />
            <Divider />
            <CardContent>
              {!hasDistribution ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    No hay reportes clasificados todavía.
                  </Typography>
                </Box>
              ) : (
                <PieChart
                  series={[
                    {
                      data: chartData,
                      innerRadius: isSmall ? 42 : 50,
                      paddingAngle: 3,
                      cornerRadius: 4,
                      highlightScope: { fade: 'global', highlight: 'item' }
                    }
                  ]}
                  height={isSmall ? 240 : 260}
                  slotProps={{
                    legend: isSmall
                      ? { direction: 'horizontal', position: { vertical: 'bottom', horizontal: 'center' } }
                      : { direction: 'vertical', position: { vertical: 'middle', horizontal: 'end' } }
                  }}
                  margin={isSmall ? { top: 8, right: 8, bottom: 8, left: 8 } : { right: 140 }}
                />
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Actividad reciente"
              action={
                <Button size="small" onClick={() => navigate(`/c/${clientSlug}/reports`)}>
                  Ver todos
                </Button>
              }
            />
            <Divider />
            <CardContent>
              {recentActivity.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    No hay reportes todavía.
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => navigate(`/c/${clientSlug}/reports/create`)}
                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                  >
                    Crear el primero
                  </Button>
                </Box>
              ) : (
                <List disablePadding>
                  {recentActivity.map((r, i) => (
                    <ListItemButton
                      key={r.id}
                      onClick={() => navigate(`/c/${clientSlug}/reports/${r.id}`)}
                      divider={i < recentActivity.length - 1}
                      sx={{ borderRadius: 1 }}
                    >
                      <ListItemText
                        primary={
                          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
                            <Typography
                              variant="body2"
                              sx={{ flexGrow: 1, wordBreak: 'break-word', fontWeight: 'medium' }}
                            >
                              {r.title}
                            </Typography>
                            <StatusChip status={r.status as TReportStatus} />
                          </Stack>
                        }
                        secondary={
                          <Stack direction="row" spacing={1} sx={{ mt: 0.5, flexWrap: 'wrap', alignItems: 'center' }}>
                            <Typography variant="caption" color="text.secondary">
                              {DateTime.fromISO(r.createdAt).toRelative() ?? ''}
                            </Typography>
                            {r.classification && (
                              <ClassificationChip value={r.classification as TReportClassification} />
                            )}
                            {r.priority && <PriorityChip value={r.priority as TReportPriority} />}
                          </Stack>
                        }
                      />
                    </ListItemButton>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ClientDashboard;
