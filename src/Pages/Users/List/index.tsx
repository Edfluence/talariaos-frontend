import { useEffect } from 'react';

import { Alert, Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { DateTime } from 'luxon';
import { useNavigate } from 'react-router';

import { listAction as listClientsAction } from '@/redux/clients/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { listUsersAction } from '@/redux/users/slice';

import { ActiveChip, LevelChip, RoleChip } from '../shared/Chip';

const LEVEL_OPTIONS: TUserLevelValue[] = ['AGENCY', 'CLIENT', 'END_USER'];
const ROLE_OPTIONS: TUserRoleValue[] = ['ADMIN', 'STAFF', 'CLIENT'];

const UsersList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { data, isLoading, error, page, pageSize, filters } = useAppSelector((state) => state.users.list);
  const clientsList = useAppSelector((state) => state.clients.list.data);
  const clientsLoaded = useAppSelector((state) => state.clients.list.success);

  useEffect(() => {
    dispatch(listUsersAction({ page, pageSize, filters }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, page, pageSize, JSON.stringify(filters)]);

  useEffect(() => {
    if (!clientsLoaded) {
      dispatch(listClientsAction({ page: 1, pageSize: 100, search: '' }));
    }
  }, [dispatch, clientsLoaded]);

  const updateFilters = (patch: Partial<TUsersFilters>) => {
    dispatch(listUsersAction({ page: 1, pageSize, filters: { ...filters, ...patch } }));
  };

  const columns: GridColDef<TUserDetail>[] = [
    { field: 'email', headerName: 'Email', flex: 1, minWidth: 240 },
    {
      field: 'level',
      headerName: 'Nivel',
      width: 130,
      renderCell: (params) => <LevelChip level={params.row.level} />
    },
    {
      field: 'role',
      headerName: 'Rol',
      width: 120,
      renderCell: (params) => <RoleChip role={params.row.role} />
    },
    {
      field: 'client',
      headerName: 'Cliente',
      width: 180,
      valueGetter: (_, row) => row.client?.name ?? '—'
    },
    {
      field: 'isActive',
      headerName: 'Activo',
      width: 110,
      renderCell: (params) => <ActiveChip isActive={params.row.isActive} />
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
        <Typography variant="h4">Usuarios</Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/admin/users/create')}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          Nuevo usuario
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
          label="Buscar por email"
          value={filters.search ?? ''}
          onChange={(e) => updateFilters({ search: e.target.value || undefined })}
          sx={{ flexGrow: 1, minWidth: { xs: 0, sm: 220 }, width: { xs: '100%', sm: 'auto' } }}
        />
        <TextField
          size="small"
          select
          label="Nivel"
          value={filters.level ?? ''}
          onChange={(e) => updateFilters({ level: (e.target.value || undefined) as TUserLevelValue | undefined })}
          sx={{ minWidth: { xs: 0, sm: 140 }, width: { xs: '100%', sm: 'auto' } }}
        >
          <MenuItem value="">Todos</MenuItem>
          {LEVEL_OPTIONS.map((l) => (
            <MenuItem key={l} value={l}>
              {l}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          size="small"
          select
          label="Rol"
          value={filters.role ?? ''}
          onChange={(e) => updateFilters({ role: (e.target.value || undefined) as TUserRoleValue | undefined })}
          sx={{ minWidth: { xs: 0, sm: 140 }, width: { xs: '100%', sm: 'auto' } }}
        >
          <MenuItem value="">Todos</MenuItem>
          {ROLE_OPTIONS.map((r) => (
            <MenuItem key={r} value={r}>
              {r}
            </MenuItem>
          ))}
        </TextField>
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
          value={filters.isActive === undefined ? '' : filters.isActive ? 'true' : 'false'}
          onChange={(e) =>
            updateFilters({
              isActive: e.target.value === '' ? undefined : e.target.value === 'true'
            })
          }
          sx={{ minWidth: { xs: 0, sm: 140 }, width: { xs: '100%', sm: 'auto' } }}
        >
          <MenuItem value="">Todos</MenuItem>
          <MenuItem value="true">Activos</MenuItem>
          <MenuItem value="false">Inactivos</MenuItem>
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
            dispatch(listUsersAction({ page: model.page + 1, pageSize: model.pageSize, filters }))
          }
          pageSizeOptions={[10, 20, 50]}
          onRowClick={(params) => navigate(`/admin/users/${params.row.id}`)}
          sx={{ '& .MuiDataGrid-row': { cursor: 'pointer' } }}
        />
      </Box>
    </Box>
  );
};

export default UsersList;
