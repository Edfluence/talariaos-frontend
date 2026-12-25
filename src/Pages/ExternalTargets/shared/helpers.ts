import type { TTargetForm } from '@/schemas/externalTargets';

export const emptyTargetForm: TTargetForm = {
  provider: 'CLICKUP',
  workspaceId: '',
  listId: '',
  projectKey: '',
  credentialRef: '',
  token: '',
  isDefault: false
};

export const targetToForm = (target: TExternalTarget): TTargetForm => ({
  provider: target.provider,
  workspaceId: target.workspaceId,
  listId: target.listId ?? '',
  projectKey: target.projectKey ?? '',
  credentialRef: target.credentialRef,
  token: '',
  isDefault: target.isDefault
});

export const formToCreatePayload = (form: TTargetForm): TCreateExternalTargetPayload => ({
  provider: form.provider,
  workspaceId: form.workspaceId,
  ...(form.provider === 'CLICKUP' ? { listId: form.listId } : { projectKey: form.projectKey }),
  credentialRef: form.credentialRef,
  token: form.token,
  isDefault: form.isDefault
});

export const formToUpdatePayload = (form: TTargetForm): TUpdateExternalTargetPayload => ({
  workspaceId: form.workspaceId,
  ...(form.provider === 'CLICKUP' ? { listId: form.listId } : { projectKey: form.projectKey }),
  credentialRef: form.credentialRef,
  isDefault: form.isDefault,
  ...(form.token ? { token: form.token } : {})
});
