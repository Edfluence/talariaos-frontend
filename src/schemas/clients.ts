import * as Yup from 'yup';

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{1,30}$/;

export type TClientForm = {
  name: string;
  slug: string;
  contactEmail: string;
  phone: string;
  notes: string;
  status: TClientStatus;
  triageMode: TTriageMode;
  maxReportsPerEndUserPerDay: number;
  primaryColor: string;
  accentColor: string;
  companyName: string;
  logoUrl: string;
};

export const makeClientSchema = (isCreate: boolean) =>
  Yup.object({
    name: Yup.string().required('El nombre es obligatorio').max(100, 'Máximo 100 caracteres'),
    slug: isCreate
      ? Yup.string()
          .required('El slug es obligatorio')
          .matches(SLUG_PATTERN, 'Slug: minúsculas, alfanuméricos y guiones, 2-31 caracteres')
      : Yup.string().notRequired(),
    contactEmail: Yup.string().email('Email inválido').optional(),
    phone: Yup.string().optional(),
    notes: Yup.string().optional(),
    status: Yup.string()
      .oneOf(['ONBOARDING', 'ACTIVE', 'INACTIVE', 'ARCHIVED'], 'Estado inválido')
      .required('Estado obligatorio'),
    triageMode: Yup.string()
      .oneOf(['AUTO_APPROVE', 'MANUAL_TRIAGE'], 'Modo de triage inválido')
      .required('Modo obligatorio'),
    maxReportsPerEndUserPerDay: Yup.number()
      .typeError('Debe ser un número')
      .integer('Debe ser entero')
      .min(1, 'Mínimo 1')
      .required('Requerido'),
    primaryColor: Yup.string().matches(HEX_COLOR, 'Color hex inválido (#RRGGBB)').optional(),
    accentColor: Yup.string().matches(HEX_COLOR, 'Color hex inválido (#RRGGBB)').optional(),
    companyName: Yup.string().optional(),
    logoUrl: Yup.string().url('URL inválida').optional()
  });
