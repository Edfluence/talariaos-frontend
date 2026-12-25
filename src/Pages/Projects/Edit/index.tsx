import { useEffect, useMemo } from 'react';

import { Alert, Box, CircularProgress, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { detailProjectAction, updateProjectAction, updateProjectResetAction } from '@/redux/projects/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import { formToUpdatePayload, projectToForm } from '../shared/helpers';
import ProjectForm from '../shared/ProjectForm';

const ProjectsEdit = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAgency = user?.level === 'AGENCY';
  const { projectId } = useParams<{ projectId: string }>();

  const detail = useAppSelector((state) => state.projects.detail);
  const update = useAppSelector((state) => state.projects.update);

  useEffect(() => {
    if (projectId) {
      dispatch(detailProjectAction(projectId));
    }

    return () => {
      dispatch(updateProjectResetAction());
    };
  }, [dispatch, projectId]);

  useEffect(() => {
    if (update.success && projectId) {
      dispatch(detailProjectAction(projectId));
    }
  }, [update.success, projectId, dispatch]);

  const initialValues = useMemo(() => (detail.data ? projectToForm(detail.data) : null), [detail.data]);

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
        Cliente: <strong>{detail.data.client.name}</strong> · Slug: <code>{detail.data.client.slug}</code>
      </Typography>

      {!isAgency && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Solo AGENCY puede modificar proyectos.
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

      <ProjectForm
        initialValues={initialValues}
        mode="edit"
        clients={[]}
        clientName={detail.data.client.name}
        isSubmitting={update.isLoading}
        submitLabel="Guardar cambios"
        disabled={!isAgency}
        onSubmit={(values) => {
          if (!projectId) return;
          dispatch(updateProjectAction({ id: projectId, payload: formToUpdatePayload(values) }));
        }}
        onCancel={() => navigate('/admin/projects')}
      />
    </Box>
  );
};

export default ProjectsEdit;
