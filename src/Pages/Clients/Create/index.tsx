import { useEffect } from 'react';

import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router';

import { createClientAction, createClientResetAction } from '@/redux/clients/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import ClientForm from '../shared/ClientForm';
import { emptyClientForm, formToCreatePayload } from '../shared/helpers';

const ClientsCreate = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading, error, success, createdClientId } = useAppSelector((state) => state.clients.create);

  useEffect(() => {
    return () => {
      dispatch(createClientResetAction());
    };
  }, [dispatch]);

  useEffect(() => {
    if (success && createdClientId) {
      navigate(`/admin/clients/${createdClientId}`, { replace: true });
    }
  }, [success, createdClientId, navigate]);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Nuevo cliente
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        El slug se usa en el portal del cliente (/c/&#123;slug&#125;) y no se puede cambiar luego.
      </Typography>

      <ClientForm
        initialValues={emptyClientForm}
        mode="create"
        isSubmitting={isLoading}
        error={error}
        onSubmit={(values) => dispatch(createClientAction(formToCreatePayload(values)))}
        onCancel={() => navigate('/admin/clients')}
      />
    </Box>
  );
};

export default ClientsCreate;
