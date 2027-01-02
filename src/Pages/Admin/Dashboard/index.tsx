import { useEffect } from 'react';

import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BusinessIcon from '@mui/icons-material/Business';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import FolderIcon from '@mui/icons-material/Folder';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import PeopleIcon from '@mui/icons-material/People';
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { PieChart } from '@mui/x-charts/PieChart';
import { DateTime } from 'luxon';
import { useNavigate } from 'react-router';

import { useIsSmallScreen } from '@/hooks/useResponsive';
import { ClassificationChip, PriorityChip, StatusChip } from '@/Pages/Reports/shared/Chip';
import { fetchAdminDashboardAction } from '@/redux/dashboard/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

const formatResolution = (minutes: number): string => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours < 24) return `${hours}h ${mins}m`;
  const days = Math.floor(hours / 24);

  return `${days}d ${hours % 24}h`;
};

const AdminDashboard = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmall = useIsSmallScreen();
  const { data, isLoading, error } = useAppSelector((state) => state.dashboard.adminFetch);

  useEffect(() => {
    dispatch(fetchAdminDashboardAction());
  }, [dispatch]);

  if (isLoading && !data) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
        <CircularProgress />
      </Box>
    );
  }
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!data) return null;

  const { metrics, distribution, reportsByClient, recentActivity } = data;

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
  const hasFailed = metrics.failed > 0;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Resumen global de TalariaOS — todos los clientes.
      </Typography>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => navigate('/admin/clients')}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <BusinessIcon color="primary" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  CLIENTES
                </Typography>
              </Stack>
              <Typography variant="h3">{metrics.totalClients}</Typography>
              <Typography variant="caption" color="text.secondary">
                {metrics.activeClients} activos
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => navigate('/admin/projects')}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <FolderIcon color="primary" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  PROYECTOS
                </Typography>
              </Stack>
              <Typography variant="h3">{metrics.totalProjects}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => navigate('/admin/users')}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <PeopleIcon color="primary" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  USUARIOS
                </Typography>
              </Stack>
              <Typography variant="h3">{metrics.totalUsers}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <AccessTimeIcon color="primary" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  AVG RESOLUCIÓN
                </Typography>
              </Stack>
              <Typography variant="h3">
                {metrics.averageResolutionMinutes !== null ? formatResolution(metrics.averageResolutionMinutes) : '—'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {metrics.averageResolutionMinutes !== null ? 'Tiempo medio SYNCED' : 'Sin datos aún'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => navigate('/admin/reports')}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <AssignmentIcon color="primary" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  TOTAL REPORTES
                </Typography>
              </Stack>
              <Typography variant="h3">{metrics.totalReports}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            sx={{
              height: '100%',
              cursor: 'pointer',
              border: hasPendingTriage ? '2px solid' : 'none',
              borderColor: 'warning.main'
            }}
            onClick={() => navigate('/admin/reports')}
          >
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <PendingActionsIcon color={hasPendingTriage ? 'warning' : 'disabled'} fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  PENDIENTES TRIAGE
                </Typography>
              </Stack>
              <Typography variant="h3" color={hasPendingTriage ? 'warning.main' : 'text.primary'}>
                {metrics.pendingTriage}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => navigate('/admin/reports')}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <CheckCircleIcon color="success" fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  RESUELTOS
                </Typography>
              </Stack>
              <Typography variant="h3">{metrics.resolved}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            sx={{
              height: '100%',
              cursor: 'pointer',
              border: hasFailed ? '2px solid' : 'none',
              borderColor: 'error.main'
            }}
            onClick={() => navigate('/admin/reports')}
          >
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
                <ErrorIcon color={hasFailed ? 'error' : 'disabled'} fontSize="small" />
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                  FALLIDOS
                </Typography>
              </Stack>
              <Typography variant="h3" color={hasFailed ? 'error.main' : 'text.primary'}>
                {metrics.failed}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title="Distribución global" subheader="Features vs Fixes" />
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
                      cornerRadius: 4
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
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title="Reportes por cliente" />
            <Divider />
            <CardContent sx={{ p: 0 }}>
              {reportsByClient.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    No hay clientes con reportes todavía.
                  </Typography>
                </Box>
              ) : (
                <TableContainer sx={{ overflowX: 'auto' }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Cliente</TableCell>
                        <TableCell align="right">Total</TableCell>
                        <TableCell align="right">Pendientes</TableCell>
                        <TableCell align="right">Resueltos</TableCell>
                        <TableCell align="right">Fallidos</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {reportsByClient.map((c) => (
                        <TableRow
                          key={c.clientId}
                          hover
                          sx={{ cursor: 'pointer' }}
                          onClick={() => navigate(`/admin/clients/${c.clientId}`)}
                        >
                          <TableCell sx={{ whiteSpace: 'nowrap' }}>{c.clientName}</TableCell>
                          <TableCell align="right">
                            <strong>{c.totalReports}</strong>
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{ color: c.pendingTriage > 0 ? 'warning.main' : 'text.secondary' }}
                          >
                            {c.pendingTriage}
                          </TableCell>
                          <TableCell align="right">{c.resolved}</TableCell>
                          <TableCell align="right" sx={{ color: c.failed > 0 ? 'error.main' : 'text.secondary' }}>
                            {c.failed}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardHeader
          title="Actividad reciente"
          subheader="Los últimos 10 reportes creados en cualquier cliente"
          action={
            <Button size="small" onClick={() => navigate('/admin/reports')}>
              Ver todos
            </Button>
          }
        />
        <Divider />
        <CardContent>
          {recentActivity.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body2" color="text.secondary">
                No hay reportes todavía.
              </Typography>
            </Box>
          ) : (
            <List disablePadding>
              {recentActivity.map((r, i) => (
                <ListItemButton
                  key={r.id}
                  onClick={() => navigate(`/admin/reports/${r.id}`)}
                  divider={i < recentActivity.length - 1}
                  sx={{ borderRadius: 1 }}
                >
                  <ListItemText
                    primary={
                      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
                        <Typography variant="body2" sx={{ fontWeight: 'medium', flexGrow: 1, wordBreak: 'break-word' }}>
                          {r.title}
                        </Typography>
                        <StatusChip status={r.status as TReportStatus} />
                      </Stack>
                    }
                    secondary={
                      <Stack direction="row" spacing={1} sx={{ mt: 0.5, flexWrap: 'wrap', alignItems: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                          {r.clientName} · {DateTime.fromISO(r.createdAt).toRelative() ?? ''}
                        </Typography>
                        {r.classification && <ClassificationChip value={r.classification as TReportClassification} />}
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
    </Box>
  );
};

export default AdminDashboard;
