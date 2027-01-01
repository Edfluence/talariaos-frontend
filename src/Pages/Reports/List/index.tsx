import { useEffect, useMemo } from 'react';

import { Alert, Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { DateTime } from 'luxon';
import { useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { listAction as listClientsAction } from '@/redux/clients/slice';
import { listAction } from '@/redux/reports/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import { ClassificationChip, PriorityChip, StatusChip } from '../shared/Chip';
import { useReportsBasePath } from '../shared/shared';

const STATUS_OPTIONS: TReportStatus[] = [
  'PENDING_TRIAGE',
  'RECEIVED',
  'CLASSIFYING',
  'CLASSIFIED',
  'SYNCING',
  'SYNCED',
  'FAILED',
  'CLOSED'
];

const CLASSIFICATION_OPTIONS: TReportClassification[] = ['FEATURE', 'FIX'];

const ReportsList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const basePath = useReportsBasePath();
  const { isAgency } = useAuth();

  const { data, isLoading, error, page, pageSize, filters } = useAppSelector((state) => state.reports.list);
  const clientsList = useAppSelector((state) => state.clients.list.data);
  const clientsLoaded = useAppSelector((state) => state.clients.list.success);

  useEffect(() => {
    dispatch(listAction({ page, pageSize, filters }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, page, pageSize, JSON.stringify(filters)]);

  useEffect(() => {
    if (isAgency && !clientsLoaded) {
      dispatch(listClientsAction({ page: 1, pageSize: 100, search: '' }));
    }
  }, [dispatch, isAgency, clientsLoaded]);

  const updateFilters = (patch: Partial<TReportsFilters>) => {
    dispatch(listAction({ page: 1, pageSize, filters: { ...filters, ...patch } }));
  };

  const columns: GridColDef<TReportDetail>[] = useMemo(() => {
    const base: GridColDef<TReportDetail>[] = [{ field: 'title', headerName: 'Título', flex: 1, minWidth: 260 }];

    if (isAgency) {
      base.push({
        field: 'client',
        headerName: 'Cliente',
        width: 180,
        valueGetter: (_, row) => row.client?.name ?? '—'
      });
    }

    base.push(
      {
        field: 'status',
        headerName: 'Estado',
        width: 150,
        renderCell: (params) => <StatusChip status={params.row.status} />
      },
      {
        field: 'classification',
        headerName: 'Clasificación',
        width: 140,
        renderCell: (params) => <ClassificationChip value={params.row.classification} />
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
      }
    );

    return base;
  }, [isAgency]);

  const rows = data?.items ?? [];
  const total = data?.meta.total ?? 0;

  return (
    <Box>
      <Stack direction="row" sx={{ mb: 3, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h4">Reportes</Typography>
        <Button variant="contained" onClick={() => navigate(`${basePath}/create`)}>
          Nuevo reporte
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
          sx={{ flexGrow: 1, minWidth: 200 }}
        />
        {isAgency && (
          <TextField
            size="small"
            select
            label="Cliente"
            value={filters.clientId ?? ''}
            onChange={(e) => updateFilters({ clientId: e.target.value || undefined })}
            sx={{ minWidth: 200 }}
          >
            <MenuItem value="">Todos</MenuItem>
            {(clientsList?.items ?? []).map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </TextField>
        )}
        <TextField
          size="small"
          select
          label="Estado"
          value={filters.status ?? ''}
          onChange={(e) => updateFilters({ status: (e.target.value || undefined) as TReportStatus | undefined })}
          sx={{ minWidth: 160 }}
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
          label="Clasificación"
          value={filters.classification ?? ''}
          onChange={(e) =>
            updateFilters({ classification: (e.target.value || undefined) as TReportClassification | undefined })
          }
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="">Todas</MenuItem>
          {CLASSIFICATION_OPTIONS.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      <Box sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          getRowId={(r) => r.id}
          loading={isLoading}
          disableColumnMenu
          disableColumnSorting
          rowCount={total}
          paginationMode="server"
          paginationModel={{ page: page - 1, pageSize }}
          onPaginationModelChange={(model) =>
            dispatch(listAction({ page: model.page + 1, pageSize: model.pageSize, filters }))
          }
          pageSizeOptions={[10, 20, 50]}
          onRowClick={(params) => navigate(`${basePath}/${params.row.id}`)}
          sx={{ '& .MuiDataGrid-row': { cursor: 'pointer' } }}
        />
      </Box>
    </Box>
  );
};

export default ReportsList;
