import { useEffect } from 'react';

import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router';

import { listAction as listClientsAction } from '@/redux/clients/slice';
import { createProjectAction, createProjectResetAction } from '@/redux/projects/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

import { emptyProjectForm, formToCreatePayload } from '../shared/helpers';
import ProjectForm from '../shared/ProjectForm';

const ProjectsCreate = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading, error, success, createdProjectId } = useAppSelector((state) => state.projects.create);
  const clientsList = useAppSelector((state) => state.clients.list.data);
  const clientsLoaded = useAppSelector((state) => state.clients.list.success);

  useEffect(() => {
    if (!clientsLoaded) {
      dispatch(listClientsAction({ page: 1, pageSize: 100, search: '' }));
    }
  }, [dispatch, clientsLoaded]);

  useEffect(() => {
    return () => {
      dispatch(createProjectResetAction());
    };
  }, [dispatch]);

  useEffect(() => {
    if (success && createdProjectId) {
      navigate(`/admin/projects/${createdProjectId}`, { replace: true });
    }
  }, [success, createdProjectId, navigate]);

  const clients = (clientsList?.items ?? []).map((c) => ({ id: c.id, name: c.name }));

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Nuevo proyecto
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Un proyecto pertenece a un cliente y define el tipo de servicio asociado.
      </Typography>

      <ProjectForm
        initialValues={emptyProjectForm}
        mode="create"
        clients={clients}
        isSubmitting={isLoading}
        error={error}
        onSubmit={(values) => dispatch(createProjectAction(formToCreatePayload(values)))}
        onCancel={() => navigate('/admin/projects')}
      />
    </Box>
  );
};

export default ProjectsCreate;
