import { Alert, Box, Button, Card, CardContent, CardHeader, Stack, TextField, Typography } from '@mui/material';
import { useFormik } from 'formik';

import { makeClientSchema, type TClientForm } from '@/schemas/clients';

const STATUS_OPTIONS: TClientStatus[] = ['ONBOARDING', 'ACTIVE', 'INACTIVE', 'ARCHIVED'];
const TRIAGE_OPTIONS: TTriageMode[] = ['AUTO_APPROVE', 'MANUAL_TRIAGE'];

type TClientFormProps = {
  initialValues: TClientForm;
  mode: 'create' | 'edit';
  isSubmitting: boolean;
  error?: string | null;
  submitLabel?: string;
  disabled?: boolean;
  onSubmit: (values: TClientForm) => void;
  onCancel: () => void;
};

const ColorField = ({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  helperText,
  disabled
}: {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: boolean;
  helperText?: string | false;
  disabled?: boolean;
}) => (
  <Box>
    <Typography variant="caption" color="text.secondary">
      {label}
    </Typography>
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={1}
      sx={{ mt: 0.5, alignItems: { xs: 'stretch', sm: 'flex-start' } }}
    >
      <Box
        component="input"
        type="color"
        value={value || '#000000'}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          const syntheticEvent = {
            target: { name, value: e.target.value }
          } as unknown as React.ChangeEvent<HTMLInputElement>;
          onChange(syntheticEvent);
        }}
        disabled={disabled}
        sx={{
          width: 40,
          height: 40,
          p: 0,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
      />
      <TextField
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        error={error}
        helperText={helperText}
        disabled={disabled}
        size="small"
        sx={{ flexGrow: 1, maxWidth: { xs: '100%', sm: 200 }, width: { xs: '100%', sm: 'auto' } }}
      />
    </Stack>
  </Box>
);

const ClientForm = ({
  initialValues,
  mode,
  isSubmitting,
  error,
  submitLabel,
  disabled = false,
  onSubmit,
  onCancel
}: TClientFormProps) => {
  const formik = useFormik<TClientForm>({
    initialValues,
    validationSchema: makeClientSchema(mode === 'create'),
    enableReinitialize: true,
    onSubmit: (values) => onSubmit(values)
  });

  const isDisabled = isSubmitting || disabled;

  return (
    <Box component="form" onSubmit={formik.handleSubmit} noValidate>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Stack spacing={3}>
        <Card variant="outlined">
          <CardHeader title="Información básica" />
          <CardContent>
            <Stack spacing={2}>
              <TextField
                fullWidth
                name="name"
                label="Nombre"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
                disabled={isDisabled}
              />
              {mode === 'create' && (
                <TextField
                  fullWidth
                  name="slug"
                  label="Slug"
                  value={formik.values.slug}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.slug && Boolean(formik.errors.slug)}
                  helperText={
                    (formik.touched.slug && formik.errors.slug) ||
                    'Identificador URL-safe. Ej: acme. No se puede cambiar luego.'
                  }
                  disabled={isDisabled}
                />
              )}
              <TextField
                fullWidth
                name="contactEmail"
                label="Email de contacto"
                type="email"
                value={formik.values.contactEmail}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.contactEmail && Boolean(formik.errors.contactEmail)}
                helperText={formik.touched.contactEmail && formik.errors.contactEmail}
                disabled={isDisabled}
              />
              <TextField
                fullWidth
                name="phone"
                label="Teléfono"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                disabled={isDisabled}
              />
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Configuración" />
          <CardContent>
            <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
              <TextField
                select
                fullWidth
                name="status"
                label="Estado"
                value={formik.values.status}
                onChange={formik.handleChange}
                slotProps={{ select: { native: true } }}
                disabled={isDisabled}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </TextField>
              <TextField
                select
                fullWidth
                name="triageMode"
                label="Modo de triage"
                value={formik.values.triageMode}
                onChange={formik.handleChange}
                slotProps={{ select: { native: true } }}
                helperText="AUTO_APPROVE: reportes de end-users pasan directo. MANUAL_TRIAGE: requieren tu aprobación."
                disabled={isDisabled}
              >
                {TRIAGE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </TextField>
              <TextField
                fullWidth
                type="number"
                name="maxReportsPerEndUserPerDay"
                label="Máx. reportes por end-user / día"
                value={formik.values.maxReportsPerEndUserPerDay}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.maxReportsPerEndUserPerDay && Boolean(formik.errors.maxReportsPerEndUserPerDay)}
                helperText={formik.touched.maxReportsPerEndUserPerDay && formik.errors.maxReportsPerEndUserPerDay}
                slotProps={{ htmlInput: { min: 1 } }}
                disabled={isDisabled}
                sx={{ maxWidth: { xs: '100%', sm: 280 } }}
              />
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Branding" />
          <CardContent>
            <Stack spacing={2}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <ColorField
                  name="primaryColor"
                  label="Color primario"
                  value={formik.values.primaryColor}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.primaryColor && Boolean(formik.errors.primaryColor)}
                  helperText={formik.touched.primaryColor && formik.errors.primaryColor}
                  disabled={isDisabled}
                />
                <ColorField
                  name="accentColor"
                  label="Color de acento"
                  value={formik.values.accentColor}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.accentColor && Boolean(formik.errors.accentColor)}
                  helperText={formik.touched.accentColor && formik.errors.accentColor}
                  disabled={isDisabled}
                />
              </Stack>
              <TextField
                fullWidth
                name="companyName"
                label="Nombre de la empresa (para el portal)"
                value={formik.values.companyName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                disabled={isDisabled}
              />
              <TextField
                fullWidth
                name="logoUrl"
                label="URL del logo (opcional)"
                value={formik.values.logoUrl}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.logoUrl && Boolean(formik.errors.logoUrl)}
                helperText={formik.touched.logoUrl && formik.errors.logoUrl}
                disabled={isDisabled}
              />
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Notas internas" />
          <CardContent>
            <TextField
              fullWidth
              multiline
              minRows={4}
              name="notes"
              value={formik.values.notes}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={isDisabled}
            />
          </CardContent>
        </Card>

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
            {isSubmitting ? 'Guardando…' : (submitLabel ?? (mode === 'create' ? 'Crear cliente' : 'Guardar cambios'))}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ClientForm;
