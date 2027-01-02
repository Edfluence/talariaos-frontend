import { useEffect } from 'react';

import { Alert, Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { DateTime } from 'luxon';
import { useNavigate } from 'react-router';

import { listAction as listClientsAction } from '@/redux/clients/slice';
import { listProjectsAction } from '@/redux/projects/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import { ProjectStatusChip, ServiceTypeChip } from '../shared/Chip';

const STATUS_OPTIONS: TProjectStatus[] = ['ACTIVE', 'PAUSED', 'COMPLETED', 'ARCHIVED'];
const SERVICE_OPTIONS: TServiceType[] = ['SOFTWARE_DEV', 'SECURITY_AUDIT', 'PEN_TEST', 'CONSULTING', 'OTHER'];

const ProjectsList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { data, isLoading, error, page, pageSize, filters } = useAppSelector((state) => state.projects.list);
  const clientsList = useAppSelector((state) => state.clients.list.data);
  const clientsLoaded = useAppSelector((state) => state.clients.list.success);

  useEffect(() => {
    dispatch(listProjectsAction({ page, pageSize, filters }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, page, pageSize, JSON.stringify(filters)]);

  useEffect(() => {
    if (!clientsLoaded) {
      dispatch(listClientsAction({ page: 1, pageSize: 100, search: '' }));
    }
  }, [dispatch, clientsLoaded]);

  const updateFilters = (patch: Partial<TProjectsFilters>) => {
    dispatch(listProjectsAction({ page: 1, pageSize, filters: { ...filters, ...patch } }));
  };

  const columns: GridColDef<TProjectDetail>[] = [
    { field: 'name', headerName: 'Proyecto', flex: 1, minWidth: 220 },
    {
      field: 'client',
      headerName: 'Cliente',
      width: 180,
      valueGetter: (_, row) => row.client?.name ?? '—'
    },
    {
      field: 'status',
      headerName: 'Estado',
      width: 140,
      renderCell: (params) => <ProjectStatusChip status={params.row.status} />
    },
    {
      field: 'serviceType',
      headerName: 'Tipo',
      width: 160,
      renderCell: (params) => <ServiceTypeChip type={params.row.serviceType} />
    },
    {
      field: 'createdAt',
      headerName: 'Creado',
      width: 170,
      valueFormatter: (value: string) => DateTime.fromISO(value).toFormat('dd/LL/yyyy HH:mm')
    }
  ];

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          mb: 3,
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'space-between'
        }}
      >
        <Typography variant="h4">Proyectos</Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/admin/projects/create')}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          Nuevo proyecto
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2, flexWrap: 'wrap' }}>
        <TextField
          size="small"
          label="Buscar"
          value={filters.search ?? ''}
          onChange={(e) => updateFilters({ search: e.target.value || undefined })}
          sx={{ flexGrow: 1, minWidth: { xs: 0, sm: 200 }, width: { xs: '100%', sm: 'auto' } }}
        />
        <TextField
          size="small"
          select
          label="Cliente"
          value={filters.clientId ?? ''}
          onChange={(e) => updateFilters({ clientId: e.target.value || undefined })}
          sx={{ minWidth: { xs: 0, sm: 200 }, width: { xs: '100%', sm: 'auto' } }}
        >
          <MenuItem value="">Todos</MenuItem>
          {(clientsList?.items ?? []).map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          size="small"
          select
          label="Estado"
          value={filters.status ?? ''}
          onChange={(e) => updateFilters({ status: (e.target.value || undefined) as TProjectStatus | undefined })}
          sx={{ minWidth: { xs: 0, sm: 160 }, width: { xs: '100%', sm: 'auto' } }}
        >
          <MenuItem value="">Todos</MenuItem>
          {STATUS_OPTIONS.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          size="small"
          select
          label="Tipo"
          value={filters.serviceType ?? ''}
          onChange={(e) =>
            updateFilters({
              serviceType: (e.target.value || undefined) as TServiceType | undefined
            })
          }
          sx={{ minWidth: { xs: 0, sm: 180 }, width: { xs: '100%', sm: 'auto' } }}
        >
          <MenuItem value="">Todos</MenuItem>
          {SERVICE_OPTIONS.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      <Box sx={{ height: { xs: 480, sm: 600 }, width: '100%' }}>
        <DataGrid
          rows={data?.items ?? []}
          columns={columns}
          getRowId={(r) => r.id}
          loading={isLoading}
          disableColumnMenu
          disableColumnSorting
          rowCount={data?.meta.total ?? 0}
          paginationMode="server"
          paginationModel={{ page: page - 1, pageSize }}
          onPaginationModelChange={(model) =>
            dispatch(listProjectsAction({ page: model.page + 1, pageSize: model.pageSize, filters }))
          }
          pageSizeOptions={[10, 20, 50]}
          onRowClick={(params) => navigate(`/admin/projects/${params.row.id}`)}
          sx={{ '& .MuiDataGrid-row': { cursor: 'pointer' } }}
        />
      </Box>
    </Box>
  );
};

export default ProjectsList;
