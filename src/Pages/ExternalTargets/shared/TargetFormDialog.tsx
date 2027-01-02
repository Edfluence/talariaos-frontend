import { useEffect } from 'react';

import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography
} from '@mui/material';
import { useFormik } from 'formik';

import { useIsSmallScreen } from '@/hooks/useResponsive';
import { makeTargetSchema, type TTargetForm } from '@/schemas/externalTargets';

type TTargetFormDialogProps = {
  open: boolean;
  mode: 'create' | 'edit';
  initialValues: TTargetForm;
  clientName?: string;
  isSubmitting: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (values: TTargetForm) => void;
};

const TargetFormDialog = ({
  open,
  mode,
  initialValues,
  clientName,
  isSubmitting,
  error,
  onClose,
  onSubmit
}: TTargetFormDialogProps) => {
  const isSmall = useIsSmallScreen();
  const formik = useFormik<TTargetForm>({
    initialValues,
    validationSchema: makeTargetSchema(mode),
    enableReinitialize: true,
    onSubmit: (values) => onSubmit(values)
  });

  const isClickup = formik.values.provider === 'CLICKUP';
  const isJira = formik.values.provider === 'JIRA';
  const providerLocked = mode === 'edit';

  useEffect(() => {
    if (mode !== 'create') return;

    if (formik.values.provider === 'CLICKUP' && formik.values.projectKey) {
      formik.setFieldValue('projectKey', '');
    }

    if (formik.values.provider === 'JIRA' && formik.values.listId) {
      formik.setFieldValue('listId', '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.provider, mode]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      fullScreen={isSmall}
      slotProps={{
        transition: {
          onExited: () => {
            formik.resetForm();
          }
        }
      }}
    >
      <form onSubmit={formik.handleSubmit} noValidate>
        <DialogTitle>
          {mode === 'create' ? 'Nuevo external target' : 'Editar external target'}
          {clientName && (
            <Typography variant="body2" color="text.secondary">
              Cliente: {clientName}
            </Typography>
          )}
        </DialogTitle>

        <DialogContent dividers>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              select
              fullWidth
              name="provider"
              label="Proveedor"
              value={formik.values.provider}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.provider && Boolean(formik.errors.provider)}
              helperText={
                (formik.touched.provider && formik.errors.provider) ||
                (providerLocked ? 'El proveedor no se puede cambiar.' : undefined)
              }
              disabled={isSubmitting || providerLocked}
            >
              <MenuItem value="CLICKUP">ClickUp</MenuItem>
              <MenuItem value="JIRA">Jira</MenuItem>
            </TextField>

            <TextField
              fullWidth
              name="workspaceId"
              label={isClickup ? 'Workspace ID (team_id)' : 'Workspace / Site ID'}
              value={formik.values.workspaceId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.workspaceId && Boolean(formik.errors.workspaceId)}
              helperText={formik.touched.workspaceId && formik.errors.workspaceId}
              disabled={isSubmitting}
            />

            {isClickup && (
              <TextField
                fullWidth
                name="listId"
                label="List ID"
                value={formik.values.listId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.listId && Boolean(formik.errors.listId)}
                helperText={
                  (formik.touched.listId && formik.errors.listId) || 'ID de la lista donde se crearán las tareas.'
                }
                disabled={isSubmitting}
              />
            )}

            {isJira && (
              <TextField
                fullWidth
                name="projectKey"
                label="Project Key"
                value={formik.values.projectKey}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.projectKey && Boolean(formik.errors.projectKey)}
                helperText={(formik.touched.projectKey && formik.errors.projectKey) || 'Ej: PROJ, ACME.'}
                disabled={isSubmitting}
              />
            )}

            <TextField
              fullWidth
              name="credentialRef"
              label="Etiqueta"
              value={formik.values.credentialRef}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.credentialRef && Boolean(formik.errors.credentialRef)}
              helperText={
                (formik.touched.credentialRef && formik.errors.credentialRef) ||
                'Nombre para identificar este target en la UI.'
              }
              disabled={isSubmitting}
            />

            <TextField
              fullWidth
              name="token"
              label={mode === 'create' ? 'Token' : 'Nuevo token (opcional)'}
              type="password"
              value={formik.values.token}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.token && Boolean(formik.errors.token)}
              helperText={
                (formik.touched.token && formik.errors.token) ||
                (mode === 'create'
                  ? 'Token personal de ClickUp (pk_...) o Jira API token. Se cifra en la DB.'
                  : 'Dejar vacío para mantener el token actual. Solo llenar si querés rotarlo.')
              }
              disabled={isSubmitting}
              autoComplete="new-password"
            />

            <FormControlLabel
              control={
                <Switch
                  name="isDefault"
                  checked={formik.values.isDefault}
                  onChange={formik.handleChange}
                  disabled={isSubmitting}
                />
              }
              label="Default para este cliente"
            />
            <Typography variant="caption" color="text.secondary">
              Solo puede haber un target default por cliente. Al activar este, cualquier otro default se desactiva
              automáticamente.
            </Typography>
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando…' : mode === 'create' ? 'Crear' : 'Guardar cambios'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TargetFormDialog;
