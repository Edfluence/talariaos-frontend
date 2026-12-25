import { useEffect } from 'react';

import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { listAction as listClientsAction } from '@/redux/clients/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { createUserAction, createUserResetAction } from '@/redux/users/slice';

import { emptyUserForm, formToCreatePayload } from '../shared/helpers';
import UserForm from '../shared/UserForm';

const UsersCreate = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  const { isLoading, error, success, createdUserId } = useAppSelector((state) => state.users.create);
  const clientsList = useAppSelector((state) => state.clients.list.data);
  const clientsLoaded = useAppSelector((state) => state.clients.list.success);

  useEffect(() => {
    if (!clientsLoaded) {
      dispatch(listClientsAction({ page: 1, pageSize: 100, search: '' }));
    }
  }, [dispatch, clientsLoaded]);

  useEffect(() => {
    return () => {
      dispatch(createUserResetAction());
    };
  }, [dispatch]);

  useEffect(() => {
    if (success && createdUserId) {
      navigate(`/admin/users/${createdUserId}`, { replace: true });
    }
  }, [success, createdUserId, navigate]);

  const clients = (clientsList?.items ?? []).map((c) => ({ id: c.id, name: c.name }));

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Nuevo usuario
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {isAdmin
          ? 'Podés crear usuarios AGENCY (ADMIN/STAFF), CLIENT o END_USER.'
          : 'Como STAFF solo podés crear usuarios CLIENT o END_USER.'}
      </Typography>

      <UserForm
        initialValues={emptyUserForm}
        mode="create"
        clients={clients}
        isSubmitting={isLoading}
        error={error}
        onSubmit={(values) => dispatch(createUserAction(formToCreatePayload(values)))}
        onCancel={() => navigate('/admin/users')}
      />
    </Box>
  );
};

export default UsersCreate;
