import * as Yup from 'yup';

const STATUS_OPTIONS = ['ACTIVE', 'PAUSED', 'COMPLETED', 'ARCHIVED'] as const;
const SERVICE_TYPE_OPTIONS = ['SOFTWARE_DEV', 'SECURITY_AUDIT', 'PEN_TEST', 'CONSULTING', 'OTHER'] as const;

export type TProjectForm = {
  name: string;
  description: string;
  status: TProjectStatus;
  serviceType: TServiceType;
  clientId: string;
};

export const makeProjectSchema = (isCreate: boolean) =>
  Yup.object({
    name: Yup.string().required('El nombre es obligatorio').max(100, 'Máximo 100 caracteres'),
    description: Yup.string().optional(),
    status: Yup.string()
      .oneOf([...STATUS_OPTIONS], 'Estado inválido')
      .required('Estado obligatorio'),
    serviceType: Yup.string()
      .oneOf([...SERVICE_TYPE_OPTIONS], 'Tipo de servicio inválido')
      .required('Tipo obligatorio'),
    clientId: isCreate
      ? Yup.string().required('Seleccioná un cliente').uuid('Cliente inválido')
      : Yup.string().notRequired()
  });
