import { useEffect } from 'react';

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography
} from '@mui/material';
import { useFormik } from 'formik';

import { useAuth } from '@/hooks/useAuth';
import { makeUserSchema, type TUserForm } from '@/schemas/users';

const ROLE_OPTIONS: TUserRoleValue[] = ['ADMIN', 'STAFF'];

type TUserFormProps = {
  initialValues: TUserForm;
  mode: 'create' | 'edit';
  clients: Array<{ id: string; name: string }>;
  clientName?: string;
  originalLevel?: TUserLevelValue;
  editingUserId?: string;
  isSubmitting: boolean;
  error?: string | null;
  submitLabel?: string;
  disabled?: boolean;
  onSubmit: (values: TUserForm) => void;
  onCancel: () => void;
};

const UserForm = ({
  initialValues,
  mode,
  clients,
  clientName,
  originalLevel,
  editingUserId,
  isSubmitting,
  error,
  submitLabel,
  disabled = false,
  onSubmit,
  onCancel
}: TUserFormProps) => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';
  const isEditingSelf = !!editingUserId && user?.id === editingUserId;

  const levelOptions: TUserLevelValue[] = isAdmin ? ['AGENCY', 'CLIENT', 'END_USER'] : ['CLIENT', 'END_USER'];

  const formik = useFormik<TUserForm>({
    initialValues,
    validationSchema: makeUserSchema(mode),
    enableReinitialize: true,
    onSubmit: (values) => onSubmit(values)
  });

  const level = mode === 'create' ? formik.values.level : (originalLevel ?? formik.values.level);
  const isAgency = level === 'AGENCY';
  const isDisabled = isSubmitting || disabled;

  const canChangePassword = mode === 'create' || isAdmin || isEditingSelf;
  const canChangeRole = mode === 'create' ? isAdmin : isAdmin;

  useEffect(() => {
    if (mode !== 'create') return;

    if (formik.values.level === 'AGENCY' && formik.values.clientId) {
      formik.setFieldValue('clientId', '');
    }

    if (formik.values.level !== 'AGENCY' && formik.values.role) {
      formik.setFieldValue('role', '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.level, mode]);

  const handleLevelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    formik.handleChange(e);
  };

  return (
    <Box component="form" onSubmit={formik.handleSubmit} noValidate>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Stack spacing={3}>
        <Card variant="outlined">
          <CardHeader title="Credenciales" />
          <CardContent>
            <Stack spacing={2}>
              <TextField
                fullWidth
                name="email"
                label="Email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                disabled={isDisabled || mode === 'edit'}
              />
              <TextField
                fullWidth
                name="password"
                label={mode === 'edit' ? 'Nueva contraseña (opcional)' : 'Contraseña (opcional)'}
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={
                  (formik.touched.password && formik.errors.password) ||
                  (mode === 'edit'
                    ? canChangePassword
                      ? 'Dejar vacío para mantener la contraseña actual.'
                      : 'Solo ADMIN puede cambiar la contraseña de otros usuarios.'
                    : 'Mínimo 8 caracteres. Dejar vacío si el usuario solo accede por magic link.')
                }
                disabled={isDisabled || !canChangePassword}
                autoComplete="new-password"
              />
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Nivel y acceso" />
          <CardContent>
            <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
              {mode === 'create' ? (
                <TextField
                  select
                  fullWidth
                  name="level"
                  label="Nivel"
                  value={formik.values.level}
                  onChange={handleLevelChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.level && Boolean(formik.errors.level)}
                  helperText={formik.touched.level && formik.errors.level}
                  disabled={isDisabled}
                >
                  {levelOptions.map((opt) => (
                    <MenuItem key={opt} value={opt}>
                      {opt}
                    </MenuItem>
                  ))}
                </TextField>
              ) : (
                <TextField fullWidth label="Nivel" value={level} disabled helperText="El nivel no se puede cambiar." />
              )}

              {isAgency && (
                <TextField
                  select
                  fullWidth
                  name="role"
                  label="Rol"
                  value={formik.values.role}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.role && Boolean(formik.errors.role)}
                  helperText={
                    (formik.touched.role && formik.errors.role) ||
                    (canChangeRole ? 'ADMIN o STAFF.' : 'Solo ADMIN puede cambiar roles.')
                  }
                  disabled={isDisabled || !canChangeRole}
                >
                  {ROLE_OPTIONS.map((r) => (
                    <MenuItem key={r} value={r}>
                      {r}
                    </MenuItem>
                  ))}
                </TextField>
              )}

              {!isAgency &&
                (mode === 'create' ? (
                  <TextField
                    select
                    fullWidth
                    name="clientId"
                    label="Cliente"
                    value={formik.values.clientId}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.clientId && Boolean(formik.errors.clientId)}
                    helperText={formik.touched.clientId && formik.errors.clientId}
                    disabled={isDisabled}
                  >
                    <MenuItem value="">
                      <em>Seleccioná un cliente</em>
                    </MenuItem>
                    {clients.map((c) => (
                      <MenuItem key={c.id} value={c.id}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </TextField>
                ) : (
                  <TextField
                    fullWidth
                    label="Cliente"
                    value={clientName ?? ''}
                    disabled
                    helperText="El cliente no se puede cambiar."
                  />
                ))}
            </Stack>
          </CardContent>
        </Card>

        {mode === 'edit' && (
          <Card variant="outlined">
            <CardHeader title="Estado" />
            <CardContent>
              <Stack
                direction="row"
                sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}
              >
                <Box>
                  <Typography variant="body2">Cuenta {formik.values.isActive ? 'activa' : 'inactiva'}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Los usuarios inactivos no pueden iniciar sesión.
                  </Typography>
                </Box>
                <Switch
                  name="isActive"
                  checked={formik.values.isActive}
                  onChange={formik.handleChange}
                  disabled={isDisabled}
                />
              </Stack>
            </CardContent>
          </Card>
        )}

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            variant="outlined"
            onClick={onCancel}
            disabled={isSubmitting}
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={isDisabled} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            {isSubmitting ? 'Guardando…' : (submitLabel ?? (mode === 'create' ? 'Crear usuario' : 'Guardar cambios'))}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default UserForm;
