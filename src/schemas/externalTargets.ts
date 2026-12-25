import * as Yup from 'yup';

export type TTargetForm = {
  provider: TExternalProvider;
  workspaceId: string;
  listId: string;
  projectKey: string;
  credentialRef: string;
  token: string;
  isDefault: boolean;
};

export const makeTargetSchema = (mode: 'create' | 'edit') =>
  Yup.object({
    provider: Yup.string().oneOf(['CLICKUP', 'JIRA'], 'Provider inválido').required('Provider obligatorio'),
    workspaceId: Yup.string().required('Workspace ID obligatorio'),
    listId: Yup.string().when('provider', {
      is: 'CLICKUP',
      then: (s) => s.required('List ID obligatorio para ClickUp').max(100),
      otherwise: (s) => s.notRequired().max(100)
    }),
    projectKey: Yup.string().when('provider', {
      is: 'JIRA',
      then: (s) => s.required('Project Key obligatorio para Jira').max(100),
      otherwise: (s) => s.notRequired().max(100)
    }),
    credentialRef: Yup.string().required('Etiqueta obligatoria').max(200),
    token:
      mode === 'create'
        ? Yup.string().required('Token obligatorio').min(1, 'Token no puede estar vacío')
        : Yup.string().optional(),
    isDefault: Yup.boolean().default(false)
  });
