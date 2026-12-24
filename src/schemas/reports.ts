import * as Yup from 'yup';

export const createReportSchema = (requireClient: boolean) =>
  Yup.object({
    title: Yup.string().required('El título es obligatorio').max(200, 'Máximo 200 caracteres'),
    description: Yup.string().required('La descripción es obligatoria').max(10000, 'Máximo 10000 caracteres'),
    priority: Yup.string().oneOf(['', 'URGENT', 'HIGH', 'MEDIUM', 'LOW'], 'Prioridad inválida').optional(),
    clientId: requireClient
      ? Yup.string().required('Seleccioná un cliente').uuid('Cliente inválido')
      : Yup.string().optional()
  });

export type TCreateReportForm = {
  title: string;
  description: string;
  priority: string;
  clientId: string;
};
