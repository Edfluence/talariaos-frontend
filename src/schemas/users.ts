import * as Yup from 'yup';

export type TUserForm = {
  email: string;
  password: string;
  level: TUserLevelValue;
  role: TUserRoleValue | '';
  clientId: string;
  isActive: boolean;
};

export const makeUserSchema = (mode: 'create' | 'edit') =>
  Yup.object({
    email:
      mode === 'create'
        ? Yup.string().email('Email inválido').required('El email es obligatorio')
        : Yup.string().notRequired(),
    password: Yup.string().min(8, 'Mínimo 8 caracteres').optional(),
    level:
      mode === 'create'
        ? Yup.string().oneOf(['AGENCY', 'CLIENT', 'END_USER'], 'Nivel inválido').required('El nivel es obligatorio')
        : Yup.string().notRequired(),
    role: Yup.string().when('level', {
      is: 'AGENCY',
      then: (schema) => schema.oneOf(['ADMIN', 'STAFF'], 'Rol inválido').required('Rol obligatorio para AGENCY'),
      otherwise: (schema) => schema.notRequired()
    }),
    clientId:
      mode === 'create'
        ? Yup.string().when('level', {
            is: (val: string) => val === 'CLIENT' || val === 'END_USER',
            then: (schema) => schema.required('Cliente obligatorio').uuid('Cliente inválido'),
            otherwise: (schema) => schema.notRequired()
          })
        : Yup.string().notRequired(),
    isActive: Yup.boolean().optional()
  });
