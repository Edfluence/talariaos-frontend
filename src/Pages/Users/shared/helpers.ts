import type { TUserForm } from '@/schemas/users';

export const emptyUserForm: TUserForm = {
  email: '',
  password: '',
  level: 'CLIENT',
  role: '',
  clientId: '',
  isActive: true
};

export const userToForm = (user: TUserDetail): TUserForm => ({
  email: user.email,
  password: '',
  level: user.level,
  role: user.level === 'AGENCY' ? user.role : '',
  clientId: user.clientId ?? '',
  isActive: user.isActive
});

export const formToCreatePayload = (form: TUserForm): TCreateUserPayload => {
  const base: TCreateUserPayload = {
    email: form.email,
    level: form.level,
    ...(form.password ? { password: form.password } : {})
  };

  if (form.level === 'AGENCY') {
    return { ...base, role: form.role as TUserRoleValue };
  }

  return { ...base, clientId: form.clientId };
};

export const formToUpdatePayload = (form: TUserForm, originalLevel: TUserLevelValue): TUpdateUserPayload => {
  const payload: TUpdateUserPayload = {};

  if (form.password) {
    payload.password = form.password;
  }

  if (form.isActive !== undefined) {
    payload.isActive = form.isActive;
  }

  if (originalLevel === 'AGENCY' && form.role) {
    payload.role = form.role as TUserRoleValue;
  }

  return payload;
};
