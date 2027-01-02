import { Alert, Box, Button, Card, CardContent, CardHeader, MenuItem, Stack, TextField } from '@mui/material';
import { useFormik } from 'formik';

import { makeProjectSchema, type TProjectForm } from '@/schemas/projects';

const STATUS_OPTIONS: TProjectStatus[] = ['ACTIVE', 'PAUSED', 'COMPLETED', 'ARCHIVED'];
const SERVICE_OPTIONS: TServiceType[] = ['SOFTWARE_DEV', 'SECURITY_AUDIT', 'PEN_TEST', 'CONSULTING', 'OTHER'];

type TProjectFormProps = {
  initialValues: TProjectForm;
  mode: 'create' | 'edit';
  clients: Array<{ id: string; name: string }>;
  clientName?: string;
  isSubmitting: boolean;
  error?: string | null;
  submitLabel?: string;
  disabled?: boolean;
  onSubmit: (values: TProjectForm) => void;
  onCancel: () => void;
};

const ProjectForm = ({
  initialValues,
  mode,
  clients,
  clientName,
  isSubmitting,
  error,
  submitLabel,
  disabled = false,
  onSubmit,
  onCancel
}: TProjectFormProps) => {
  const formik = useFormik<TProjectForm>({
    initialValues,
    validationSchema: makeProjectSchema(mode === 'create'),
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
              {mode === 'create' ? (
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
                  helperText="El cliente de un proyecto no se puede cambiar."
                />
              )}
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
              <TextField
                fullWidth
                multiline
                minRows={4}
                name="description"
                label="Descripción"
                value={formik.values.description}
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
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                select
                fullWidth
                name="status"
                label="Estado"
                value={formik.values.status}
                onChange={formik.handleChange}
                disabled={isDisabled}
              >
                {STATUS_OPTIONS.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                select
                fullWidth
                name="serviceType"
                label="Tipo de servicio"
                value={formik.values.serviceType}
                onChange={formik.handleChange}
                disabled={isDisabled}
                helperText="Solo AGENCY puede cambiar el tipo de servicio."
              >
                {SERVICE_OPTIONS.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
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
            {isSubmitting ? 'Guardando…' : (submitLabel ?? (mode === 'create' ? 'Crear proyecto' : 'Guardar cambios'))}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ProjectForm;
