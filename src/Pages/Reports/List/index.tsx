import { useEffect, useMemo, useState } from 'react';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FilterListIcon from '@mui/icons-material/FilterList';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Autocomplete,
  Box,
  Button,
  Chip,
  MenuItem,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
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

const SORT_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'createdAt:desc', label: 'Más recientes' },
  { value: 'createdAt:asc', label: 'Más antiguos' },
  { value: 'updatedAt:desc', label: 'Actualizados recientemente' },
  { value: 'updatedAt:asc', label: 'Actualizados hace más tiempo' },
  { value: 'title:asc', label: 'Título A-Z' },
  { value: 'title:desc', label: 'Título Z-A' }
];

const ReportsList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const basePath = useReportsBasePath();
  const { isAgency } = useAuth();

  const { data, isLoading, error, page, pageSize, filters } = useAppSelector((state) => state.reports.list);
  const clientsList = useAppSelector((state) => state.clients.list.data);
  const clientsLoaded = useAppSelector((state) => state.clients.list.success);

  const [showAdvanced, setShowAdvanced] = useState(false);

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

  const advancedActiveCount = useMemo(() => {
    let n = 0;
    if (filters.statuses && filters.statuses.length > 0) n++;
    if (filters.classification) n++;
    if (filters.clientId) n++;
    if (filters.dateFrom) n++;
    if (filters.dateTo) n++;

    return n;
  }, [filters]);

  const activeChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; onDelete: () => void }> = [];

    if (filters.search) {
      chips.push({
        key: 'search',
        label: `Búsqueda: ${filters.search}`,
        onDelete: () => updateFilters({ search: undefined })
      });
    }

    if (filters.statuses && filters.statuses.length > 0) {
      chips.push({
        key: 'statuses',
        label: `Estados: ${filters.statuses.join(', ')}`,
        onDelete: () => updateFilters({ statuses: undefined })
      });
    }

    if (filters.classification) {
      chips.push({
        key: 'classification',
        label: `Clasificación: ${filters.classification}`,
        onDelete: () => updateFilters({ classification: undefined })
      });
    }

    if (filters.clientId) {
      const clientName = clientsList?.items.find((c) => c.id === filters.clientId)?.name ?? 'Cliente';
      chips.push({
        key: 'clientId',
        label: `Cliente: ${clientName}`,
        onDelete: () => updateFilters({ clientId: undefined })
      });
    }

    if (filters.dateFrom) {
      chips.push({
        key: 'dateFrom',
        label: `Desde: ${DateTime.fromISO(filters.dateFrom).toFormat('dd/LL/yyyy')}`,
        onDelete: () => updateFilters({ dateFrom: undefined })
      });
    }

    if (filters.dateTo) {
      chips.push({
        key: 'dateTo',
        label: `Hasta: ${DateTime.fromISO(filters.dateTo).toFormat('dd/LL/yyyy')}`,
        onDelete: () => updateFilters({ dateTo: undefined })
      });
    }

    return chips;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, clientsList]);

  const clearAllFilters = () => {
    dispatch(
      listAction({
        page: 1,
        pageSize,
        filters: { sortBy: filters.sortBy, sortOrder: filters.sortOrder }
      })
    );
  };

  const sortValue = `${filters.sortBy ?? 'createdAt'}:${filters.sortOrder ?? 'desc'}`;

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

  const hasAnyActiveFilters = activeChips.length > 0;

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
        <Typography variant="h4">Reportes</Typography>
        <Button
          variant="contained"
          onClick={() => navigate(`${basePath}/create`)}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          Nuevo reporte
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          mb: 2,
          alignItems: { xs: 'stretch', sm: 'center' }
        }}
      >
        <TextField
          size="small"
          label="Buscar"
          placeholder="Título, descripción o ID"
          value={filters.search ?? ''}
          onChange={(e) => updateFilters({ search: e.target.value || undefined })}
          sx={{
            flexGrow: 1,
            minWidth: { xs: 0, sm: 240 },
            width: { xs: '100%', sm: 'auto' }
          }}
        />
        <TextField
          select
          size="small"
          label="Ordenar"
          value={sortValue}
          onChange={(e) => {
            const [sortBy, sortOrder] = e.target.value.split(':');
            updateFilters({
              sortBy: sortBy as 'createdAt' | 'updatedAt' | 'title',
              sortOrder: sortOrder as 'asc' | 'desc'
            });
          }}
          sx={{
            minWidth: { xs: 0, sm: 240 },
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          {SORT_OPTIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>
        <Button
          variant={showAdvanced ? 'contained' : 'outlined'}
          startIcon={<FilterListIcon />}
          onClick={() => setShowAdvanced((v) => !v)}
          sx={{
            whiteSpace: 'nowrap',
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          Filtros avanzados{advancedActiveCount > 0 ? ` (${advancedActiveCount})` : ''}
        </Button>
      </Stack>

      {showAdvanced && (
        <Accordion expanded onChange={() => setShowAdvanced(false)} sx={{ mb: 2, '&::before': { display: 'none' } }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2">Filtros avanzados</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ flexWrap: 'wrap', alignItems: { xs: 'stretch', sm: 'center' } }}
              >
                <Autocomplete
                  multiple
                  size="small"
                  options={STATUS_OPTIONS}
                  value={filters.statuses ?? []}
                  onChange={(_, value) => updateFilters({ statuses: value.length > 0 ? value : undefined })}
                  renderInput={(params) => <TextField {...params} label="Estados" placeholder="Cualquiera" />}
                  renderValue={(value, getItemProps) =>
                    value.map((option, index) => {
                      const { key, ...itemProps } = getItemProps({ index });

                      return <Chip key={key} size="small" label={option} {...itemProps} />;
                    })
                  }
                  sx={{
                    flexGrow: 1,
                    minWidth: { xs: 0, sm: 280 },
                    width: { xs: '100%', sm: 'auto' }
                  }}
                />
                <TextField
                  select
                  size="small"
                  label="Clasificación"
                  value={filters.classification ?? ''}
                  onChange={(e) =>
                    updateFilters({
                      classification: (e.target.value || undefined) as TReportClassification | undefined
                    })
                  }
                  sx={{
                    minWidth: { xs: 0, sm: 180 },
                    width: { xs: '100%', sm: 'auto' }
                  }}
                >
                  <MenuItem value="">Todas</MenuItem>
                  {CLASSIFICATION_OPTIONS.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </TextField>
                {isAgency && (
                  <TextField
                    select
                    size="small"
                    label="Cliente"
                    value={filters.clientId ?? ''}
                    onChange={(e) => updateFilters({ clientId: e.target.value || undefined })}
                    sx={{
                      minWidth: { xs: 0, sm: 200 },
                      width: { xs: '100%', sm: 'auto' }
                    }}
                  >
                    <MenuItem value="">Todos</MenuItem>
                    {(clientsList?.items ?? []).map((c) => (
                      <MenuItem key={c.id} value={c.id}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              </Stack>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <DatePicker
                  label="Desde"
                  value={filters.dateFrom ? DateTime.fromISO(filters.dateFrom) : null}
                  onChange={(value) =>
                    updateFilters({
                      dateFrom: value ? (value.startOf('day').toISO() ?? undefined) : undefined
                    })
                  }
                  slotProps={{ textField: { size: 'small', fullWidth: true } }}
                  sx={{ flexGrow: 1 }}
                />
                <DatePicker
                  label="Hasta"
                  value={filters.dateTo ? DateTime.fromISO(filters.dateTo) : null}
                  onChange={(value) =>
                    updateFilters({
                      dateTo: value ? (value.endOf('day').toISO() ?? undefined) : undefined
                    })
                  }
                  slotProps={{ textField: { size: 'small', fullWidth: true } }}
                  sx={{ flexGrow: 1 }}
                />
              </Stack>
            </Stack>
          </AccordionDetails>
        </Accordion>
      )}

      {hasAnyActiveFilters && (
        <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
            Filtros activos:
          </Typography>
          {activeChips.map((chip) => (
            <Chip key={chip.key} label={chip.label} onDelete={chip.onDelete} size="small" />
          ))}
          <Button size="small" onClick={clearAllFilters}>
            Limpiar todo
          </Button>
        </Box>
      )}

      <Box sx={{ height: { xs: 480, sm: 600 }, width: '100%' }}>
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
          slots={{
            noRowsOverlay: () => (
              <Stack sx={{ height: '100%', p: 2, alignItems: 'center', justifyContent: 'center' }}>
                {hasAnyActiveFilters ? (
                  <>
                    <Typography color="text.secondary" gutterBottom align="center">
                      No hay reportes que coincidan con los filtros.
                    </Typography>
                    <Button size="small" onClick={clearAllFilters}>
                      Limpiar filtros
                    </Button>
                  </>
                ) : (
                  <>
                    <Typography color="text.secondary" gutterBottom align="center">
                      No hay reportes todavía.
                    </Typography>
                    <Button size="small" variant="outlined" onClick={() => navigate(`${basePath}/create`)}>
                      Crear el primero
                    </Button>
                  </>
                )}
              </Stack>
            )
          }}
        />
      </Box>
    </Box>
  );
};

export default ReportsList;
