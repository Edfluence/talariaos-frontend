import type { TProjectForm } from '@/schemas/projects';

export const emptyProjectForm: TProjectForm = {
  name: '',
  description: '',
  status: 'ACTIVE',
  serviceType: 'SOFTWARE_DEV',
  clientId: ''
};

export const projectToForm = (project: TProjectDetail): TProjectForm => ({
  name: project.name,
  description: project.description ?? '',
  status: project.status,
  serviceType: project.serviceType,
  clientId: project.clientId
});

export const formToCreatePayload = (form: TProjectForm): TCreateProjectPayload => ({
  name: form.name,
  description: form.description || undefined,
  status: form.status,
  serviceType: form.serviceType,
  clientId: form.clientId
});

export const formToUpdatePayload = (form: TProjectForm): TUpdateProjectPayload => ({
  name: form.name,
  description: form.description || undefined,
  status: form.status,
  serviceType: form.serviceType
});
