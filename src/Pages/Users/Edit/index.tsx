import { useEffect, useMemo } from 'react';

import { Alert, Box, CircularProgress, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { detailUserAction, updateUserAction, updateUserResetAction } from '@/redux/users/slice';

import { formToUpdatePayload, userToForm } from '../shared/helpers';
import UserForm from '../shared/UserForm';

const UsersEdit = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { userId } = useParams<{ userId: string }>();

  const detail = useAppSelector((state) => state.users.detail);
  const update = useAppSelector((state) => state.users.update);

  useEffect(() => {
    if (userId) {
      dispatch(detailUserAction(userId));
    }

    return () => {
      dispatch(updateUserResetAction());
    };
  }, [dispatch, userId]);

  useEffect(() => {
    if (update.success && userId) {
      dispatch(detailUserAction(userId));
    }
  }, [update.success, userId, dispatch]);

  const initialValues = useMemo(() => (detail.data ? userToForm(detail.data) : null), [detail.data]);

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

  const targetIsAgency = detail.data.level === 'AGENCY';
  const targetIsAdmin = detail.data.role === 'ADMIN';
  const actorIsAdmin = user?.role === 'ADMIN';

  const cannotEdit = !actorIsAdmin && targetIsAgency && !targetIsAdmin;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {detail.data.email}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
        {detail.data.level} · {detail.data.role}
      </Typography>

      {cannotEdit && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Como STAFF no podés modificar usuarios AGENCY. Solo un ADMIN puede hacerlo.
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

      <UserForm
        initialValues={initialValues}
        mode="edit"
        clients={[]}
        clientName={detail.data.client?.name}
        originalLevel={detail.data.level}
        editingUserId={detail.data.id}
        isSubmitting={update.isLoading}
        submitLabel="Guardar cambios"
        disabled={cannotEdit}
        onSubmit={(values) => {
          if (!userId) return;
          dispatch(
            updateUserAction({
              id: userId,
              payload: formToUpdatePayload(values, detail.data?.level ?? 'AGENCY')
            })
          );
        }}
        onCancel={() => navigate('/admin/users')}
      />
    </Box>
  );
};

export default UsersEdit;
