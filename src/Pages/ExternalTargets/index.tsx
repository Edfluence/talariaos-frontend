import { useCallback, useEffect, useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import StarIcon from '@mui/icons-material/Star';
import { Alert, Box, Button, Chip, IconButton, MenuItem, Stack, TextField, Tooltip, Typography } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { DateTime } from 'luxon';
import { useSearchParams } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { listAction as listClientsAction } from '@/redux/clients/slice';
import {
  createTargetAction,
  createTargetResetAction,
  deleteTargetAction,
  deleteTargetResetAction,
  listTargetsAction,
  updateTargetAction,
  updateTargetResetAction
} from '@/redux/externalTargets/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import DeleteConfirmDialog from './shared/DeleteConfirmDialog';
import { emptyTargetForm, formToCreatePayload, formToUpdatePayload, targetToForm } from './shared/helpers';
import TargetFormDialog from './shared/TargetFormDialog';

const ProviderChip = ({ provider }: { provider: TExternalProvider }) => (
  <Chip size="small" label={provider} color={provider === 'CLICKUP' ? 'primary' : 'info'} variant="outlined" />
);

const ExternalTargetsPage = () => {
  const dispatch = useAppDispatch();
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';
  const [searchParams, setSearchParams] = useSearchParams();

  const clientsList = useAppSelector((state) => state.clients.list.data);
  const clientsLoaded = useAppSelector((state) => state.clients.list.success);
  const targetsList = useAppSelector((state) => state.externalTargets.list);
  const createState = useAppSelector((state) => state.externalTargets.create);
  const updateState = useAppSelector((state) => state.externalTargets.update);
  const deleteState = useAppSelector((state) => state.externalTargets.delete);

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingTarget, setEditingTarget] = useState<TExternalTarget | null>(null);
  const [deletingTarget, setDeletingTarget] = useState<TExternalTarget | null>(null);

  const clientItems = clientsList?.items ?? [];
  const clientIdFromUrl = searchParams.get('clientId');
  const urlClientId =
    clientIdFromUrl && clientItems.some((client) => client.id === clientIdFromUrl) ? clientIdFromUrl : null;
  const selectedClientId = urlClientId ?? clientItems[0]?.id ?? null;

  if (createState.success && createDialogOpen) {
    setCreateDialogOpen(false);
  }

  if (updateState.success && (editDialogOpen || editingTarget)) {
    setEditDialogOpen(false);
    setEditingTarget(null);
  }

  if (deleteState.success && (deleteDialogOpen || deletingTarget)) {
    setDeleteDialogOpen(false);
    setDeletingTarget(null);
  }

  useEffect(() => {
    if (!clientsLoaded) {
      dispatch(listClientsAction({ page: 1, pageSize: 100, search: '' }));
    }
  }, [dispatch, clientsLoaded]);

  useEffect(() => {
    if (!selectedClientId || searchParams.get('clientId') === selectedClientId) return;

    setSearchParams({ clientId: selectedClientId }, { replace: true });
  }, [selectedClientId, searchParams, setSearchParams]);

  useEffect(() => {
    if (!selectedClientId) return;
    dispatch(
      listTargetsAction({
        clientId: selectedClientId,
        page: 1,
        pageSize: 100,
        filters: {}
      })
    );
  }, [dispatch, selectedClientId]);

  useEffect(() => {
    if (!createState.success) return;

    dispatch(createTargetResetAction());

    if (selectedClientId) {
      dispatch(listTargetsAction({ clientId: selectedClientId, page: 1, pageSize: 100, filters: {} }));
    }
  }, [createState.success, dispatch, selectedClientId]);

  useEffect(() => {
    if (!updateState.success) return;

    dispatch(updateTargetResetAction());

    if (selectedClientId) {
      dispatch(listTargetsAction({ clientId: selectedClientId, page: 1, pageSize: 100, filters: {} }));
    }
  }, [updateState.success, dispatch, selectedClientId]);

  useEffect(() => {
    if (!deleteState.success) return;

    dispatch(deleteTargetResetAction());

    if (selectedClientId) {
      dispatch(listTargetsAction({ clientId: selectedClientId, page: 1, pageSize: 100, filters: {} }));
    }
  }, [deleteState.success, dispatch, selectedClientId]);

  const handleClientChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const id = e.target.value;
      setSearchParams(id ? { clientId: id } : {}, { replace: true });
    },
    [setSearchParams]
  );

  const handleOpenCreate = () => setCreateDialogOpen(true);

  const handleOpenEdit = (target: TExternalTarget) => {
    setEditingTarget(target);
    setEditDialogOpen(true);
  };

  const handleOpenDelete = (target: TExternalTarget) => {
    setDeletingTarget(target);
    setDeleteDialogOpen(true);
  };

  const columns: GridColDef<TExternalTarget>[] = [
    {
      field: 'isDefault',
      headerName: '',
      width: 50,
      sortable: false,
      renderCell: (params) =>
        params.row.isDefault ? (
          <Tooltip title="Default para este cliente">
            <StarIcon fontSize="small" color="warning" />
          </Tooltip>
        ) : null
    },
    {
      field: 'credentialRef',
      headerName: 'Etiqueta',
      flex: 1,
      minWidth: 180
    },
    {
      field: 'provider',
      headerName: 'Proveedor',
      width: 120,
      renderCell: (params) => <ProviderChip provider={params.row.provider} />
    },
    { field: 'workspaceId', headerName: 'Workspace', width: 180 },
    {
      field: 'listOrKey',
      headerName: 'List / Key',
      width: 140,
      valueGetter: (_, row) => row.listId ?? row.projectKey ?? '—'
    },
    {
      field: 'hasToken',
      headerName: 'Token',
      width: 90,
      renderCell: (params) =>
        params.row.hasToken ? (
          <Chip size="small" label="Set" color="success" />
        ) : (
          <Chip size="small" label="Missing" color="error" />
        )
    },
    {
      field: 'createdAt',
      headerName: 'Creado',
      width: 160,
      valueFormatter: (value: string) => DateTime.fromISO(value).toFormat('dd/LL/yyyy HH:mm')
    },
    {
      field: 'actions',
      headerName: '',
      width: 100,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={0}>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenEdit(params.row);
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
          {isAdmin && (
            <IconButton
              size="small"
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenDelete(params.row);
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          )}
        </Stack>
      )
    }
  ];

  const selectedClient = clientsList?.items.find((c) => c.id === selectedClientId);
  const targets = targetsList.data?.items ?? [];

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
        <Typography variant="h4">External Targets</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          disabled={!selectedClientId || !isAdmin}
          onClick={handleOpenCreate}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          Nuevo target
        </Button>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          select
          size="small"
          label="Cliente"
          value={selectedClientId ?? ''}
          onChange={handleClientChange}
          sx={{ minWidth: { xs: 0, sm: 260 }, width: { xs: '100%', sm: 'auto' } }}
        >
          <MenuItem value="">
            <em>Seleccioná un cliente</em>
          </MenuItem>
          {(clientsList?.items ?? []).map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.name}
            </MenuItem>
          ))}
        </TextField>
        {!isAdmin && (
          <Alert severity="info" sx={{ flexGrow: 1 }}>
            Solo un ADMIN puede crear o eliminar targets.
          </Alert>
        )}
      </Stack>

      {!selectedClientId ? (
        <Alert severity="info">Seleccioná un cliente para ver o gestionar sus external targets.</Alert>
      ) : (
        <>
          {targetsList.error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {targetsList.error}
            </Alert>
          )}

          <Box sx={{ height: { xs: 460, sm: 520 }, width: '100%' }}>
            <DataGrid
              rows={targets}
              columns={columns}
              getRowId={(r) => r.id}
              loading={targetsList.isLoading}
              disableColumnMenu
              disableColumnSorting
              pageSizeOptions={[10, 20, 50]}
              onRowClick={(params) => handleOpenEdit(params.row)}
              sx={{ '& .MuiDataGrid-row': { cursor: 'pointer' } }}
              slots={{
                noRowsOverlay: () => (
                  <Stack sx={{ height: '100%', p: 2, alignItems: 'center', justifyContent: 'center' }}>
                    <Typography color="text.secondary" align="center">
                      No hay targets configurados para {selectedClient?.name}.
                    </Typography>
                  </Stack>
                )
              }}
            />
          </Box>
        </>
      )}

      <TargetFormDialog
        open={createDialogOpen}
        mode="create"
        initialValues={emptyTargetForm}
        clientName={selectedClient?.name}
        isSubmitting={createState.isLoading}
        error={createState.error}
        onClose={() => {
          setCreateDialogOpen(false);
          dispatch(createTargetResetAction());
        }}
        onSubmit={(values) => {
          if (!selectedClientId) return;
          dispatch(
            createTargetAction({
              clientId: selectedClientId,
              payload: formToCreatePayload(values)
            })
          );
        }}
      />

      <TargetFormDialog
        open={editDialogOpen && !!editingTarget}
        mode="edit"
        initialValues={editingTarget ? targetToForm(editingTarget) : emptyTargetForm}
        clientName={selectedClient?.name}
        isSubmitting={updateState.isLoading}
        error={updateState.error}
        onClose={() => {
          setEditDialogOpen(false);
          setEditingTarget(null);
          dispatch(updateTargetResetAction());
        }}
        onSubmit={(values) => {
          if (!selectedClientId || !editingTarget) return;
          dispatch(
            updateTargetAction({
              clientId: selectedClientId,
              id: editingTarget.id,
              payload: formToUpdatePayload(values)
            })
          );
        }}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen && !!deletingTarget}
        target={deletingTarget}
        isDeleting={deleteState.isDeleting}
        error={deleteState.error}
        onClose={() => {
          setDeleteDialogOpen(false);
          setDeletingTarget(null);
          dispatch(deleteTargetResetAction());
        }}
        onConfirm={() => {
          if (!selectedClientId || !deletingTarget) return;
          dispatch(deleteTargetAction({ clientId: selectedClientId, id: deletingTarget.id }));
        }}
      />
    </Box>
  );
};

export default ExternalTargetsPage;
