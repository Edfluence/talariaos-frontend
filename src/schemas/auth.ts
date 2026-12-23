import * as yup from 'yup';

import { isValidEmail } from '@/utils/email';

export const emailField = yup
  .string()
  .required('Email es requerido')
  .test('is-valid-email', 'Email inválido', (value) => !!value && isValidEmail(value));

export const loginSchema = yup.object({
  email: emailField,
  password: yup.string().required('Contraseña es requerida')
});

export type TLoginFormValues = yup.InferType<typeof loginSchema>;
