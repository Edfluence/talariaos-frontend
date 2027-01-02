import { useEffect } from 'react';

import { Alert, Box, Button, Chip, Stack, Typography } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { DateTime } from 'luxon';
import { useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { listAction as listClientsAction } from '@/redux/clients/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

const STATUS_COLOR: Record<TClientStatus, 'default' | 'success' | 'warning' | 'error'> = {
  ONBOARDING: 'warning',
  ACTIVE: 'success',
  INACTIVE: 'default',
  ARCHIVED: 'error'
};

const ClientsList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  const { data, isLoading, error } = useAppSelector((state) => state.clients.list);

  useEffect(() => {
    dispatch(listClientsAction({ page: 1, pageSize: 100, search: '' }));
  }, [dispatch]);

  const columns: GridColDef<TClientDetail>[] = [
    { field: 'name', headerName: 'Nombre', flex: 1, minWidth: 220 },
    { field: 'slug', headerName: 'Slug', width: 140 },
    {
      field: 'status',
      headerName: 'Estado',
      width: 140,
      renderCell: (params) => <Chip size="small" label={params.row.status} color={STATUS_COLOR[params.row.status]} />
    },
    {
      field: 'triageMode',
      headerName: 'Triage',
      width: 160,
      valueFormatter: (value: TTriageMode) => (value === 'MANUAL_TRIAGE' ? 'Manual' : 'Auto')
    },
    { field: 'contactEmail', headerName: 'Contacto', width: 220 },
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
        <Typography variant="h4">Clientes</Typography>
        {isAdmin && (
          <Button
            variant="contained"
            onClick={() => navigate('/admin/clients/create')}
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            Nuevo cliente
          </Button>
        )}
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ height: { xs: 480, sm: 600 }, width: '100%' }}>
        <DataGrid
          rows={data?.items ?? []}
          columns={columns}
          getRowId={(r) => r.id}
          loading={isLoading}
          disableColumnMenu
          disableColumnSorting
          onRowClick={(params) => navigate(`/admin/clients/${params.row.id}`)}
          sx={{ '& .MuiDataGrid-row': { cursor: 'pointer' } }}
        />
      </Box>
    </Box>
  );
};

export default ClientsList;
