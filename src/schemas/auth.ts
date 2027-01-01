import * as yup from 'yup';

import { isValidEmail } from '@/utils/email';

export const emailField = yup
  .string()
  .required('El email es obligatorio')
  .test('is-valid-email', 'Email inválido', (value) => !!value && isValidEmail(value));

export const loginSchema = yup.object({
  email: emailField,
  password: yup.string().min(8, 'Mínimo 8 caracteres').required('La contraseña es obligatoria')
});

export type TLoginFormValues = yup.InferType<typeof loginSchema>;

export const magicLinkRequestSchema = yup.object({
  email: emailField
});

export type TMagicLinkRequestForm = yup.InferType<typeof magicLinkRequestSchema>;
