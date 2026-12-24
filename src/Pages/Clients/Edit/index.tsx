import { useEffect, useMemo } from 'react';

import { Alert, Box, CircularProgress, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { detailClientAction, updateClientAction, updateClientResetAction } from '@/redux/clients/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import ClientForm from '../shared/ClientForm';
import { clientToForm, formToUpdatePayload } from '../shared/helpers';

const ClientsEdit = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';
  const { clientId } = useParams<{ clientId: string }>();

  const detail = useAppSelector((state) => state.clients.detail);
  const update = useAppSelector((state) => state.clients.update);

  useEffect(() => {
    if (clientId) {
      dispatch(detailClientAction(clientId));
    }

    return () => {
      dispatch(updateClientResetAction());
    };
  }, [dispatch, clientId]);

  useEffect(() => {
    if (update.success && clientId) {
      dispatch(detailClientAction(clientId));
    }
  }, [update.success, clientId, dispatch]);

  const initialValues = useMemo(() => (detail.data ? clientToForm(detail.data) : null), [detail.data]);

  if (detail.isLoading && !detail.data) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (detail.error) {
    return (
      <Box>
        <Alert severity="error" sx={{ mb: 2 }}>
          {detail.error}
        </Alert>
      </Box>
    );
  }

  if (!detail.data || !initialValues) return null;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {detail.data.name}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
        Slug: <code>{detail.data.slug}</code>
      </Typography>

      {!isAdmin && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Solo un administrador puede modificar los datos del cliente.
        </Alert>
      )}
      {update.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {update.error}
        </Alert>
      )}
      {update.success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Cambios guardados.
        </Alert>
      )}

      <ClientForm
        initialValues={initialValues}
        mode="edit"
        isSubmitting={update.isLoading}
        submitLabel="Guardar cambios"
        disabled={!isAdmin}
        onSubmit={(values) => {
          if (!clientId) return;
          dispatch(updateClientAction({ id: clientId, payload: formToUpdatePayload(values) }));
        }}
        onCancel={() => navigate('/admin/clients')}
      />
    </Box>
  );
};

export default ClientsEdit;
