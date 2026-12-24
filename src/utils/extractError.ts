import { AxiosError } from 'axios';

export const extractError = (error: unknown): string => {
  if (error instanceof AxiosError) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message.join('. ');
    if (typeof message === 'string') return message;

    return 'Error desconocido';
  }

  return 'Ocurrió un error inesperado';
};
