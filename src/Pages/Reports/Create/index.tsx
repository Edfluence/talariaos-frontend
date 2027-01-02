import { useEffect, useMemo, useRef, useState } from 'react';

import { Alert, Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useFormik } from 'formik';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { listAction as listClientsAction } from '@/redux/clients/slice';
import { createAction, createResetAction } from '@/redux/reports/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { createReportSchema, type TCreateReportForm } from '@/schemas/reports';

import FileDropzone from '../shared/FileDropzone';
import { useReportsBasePath } from '../shared/shared';

const ReportsCreate = () => {
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const basePath = useReportsBasePath();
  const { isAgency } = useAuth();

  const { isLoading, error, success, createdReportId, isUploadingFiles, filesUploadError } = useAppSelector(
    (state) => state.reports.create
  );
  const clientsList = useAppSelector((state) => state.clients.list.data);
  const clientsLoaded = useAppSelector((state) => state.clients.list.success);

  const [files, setFiles] = useState<File[]>([]);

  const hasToastedRef = useRef(false);

  useEffect(() => {
    if (isAgency && !clientsLoaded) {
      dispatch(listClientsAction({ page: 1, pageSize: 100, search: '' }));
    }
  }, [dispatch, isAgency, clientsLoaded]);

  useEffect(() => {
    return () => {
      dispatch(createResetAction());
    };
  }, [dispatch]);

  useEffect(() => {
    if (success && createdReportId) {
      if (filesUploadError) {
        enqueueSnackbar('Adjunto(s) subido(s) con error.', { variant: 'error' });
      }

      if (!hasToastedRef.current) {
        hasToastedRef.current = true;
        enqueueSnackbar('Reporte creado.', { variant: 'success' });
      }
      navigate(`${basePath}/${createdReportId}`, { replace: true });
    }
  }, [success, createdReportId, navigate, basePath, enqueueSnackbar, filesUploadError]);

  const schema = useMemo(() => createReportSchema(isAgency), [isAgency]);

  const formik = useFormik<TCreateReportForm>({
    initialValues: { title: '', description: '', priority: '', clientId: '' },
    validationSchema: schema,
    onSubmit: (values) => {
      dispatch(
        createAction({
          payload: {
            title: values.title,
            description: values.description,
            ...(values.priority ? { priority: values.priority as TReportPriority } : {}),
            ...(isAgency ? { clientId: values.clientId } : {})
          },
          files
        })
      );
    }
  });

  const isSubmitting = isLoading || isUploadingFiles;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Nuevo reporte
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Describí el problema o la funcionalidad. El equipo lo va a clasificar automáticamente.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={formik.handleSubmit} noValidate>
        <Stack spacing={2}>
          {isAgency && (
            <TextField
              select
              fullWidth
              id="clientId"
              name="clientId"
              label="Cliente"
              value={formik.values.clientId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.clientId && Boolean(formik.errors.clientId)}
              helperText={formik.touched.clientId && formik.errors.clientId}
              disabled={isSubmitting}
            >
              <MenuItem value="">
                <em>Seleccioná un cliente</em>
              </MenuItem>
              {(clientsList?.items ?? []).map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.name}
                </MenuItem>
              ))}
            </TextField>
          )}
          <TextField
            fullWidth
            id="title"
            name="title"
            label="Título"
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.title && Boolean(formik.errors.title)}
            helperText={formik.touched.title && formik.errors.title}
            disabled={isSubmitting}
          />
          <TextField
            fullWidth
            id="description"
            name="description"
            label="Descripción"
            multiline
            minRows={6}
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.description && Boolean(formik.errors.description)}
            helperText={formik.touched.description && formik.errors.description}
            disabled={isSubmitting}
          />
          <TextField
            select
            fullWidth
            id="priority"
            name="priority"
            label="Prioridad (opcional)"
            value={formik.values.priority}
            onChange={formik.handleChange}
            disabled={isSubmitting}
            sx={{ maxWidth: { xs: '100%', sm: 240 } }}
          >
            <MenuItem value="">Sin especificar</MenuItem>
            <MenuItem value="URGENT">URGENT</MenuItem>
            <MenuItem value="HIGH">HIGH</MenuItem>
            <MenuItem value="MEDIUM">MEDIUM</MenuItem>
            <MenuItem value="LOW">LOW</MenuItem>
          </TextField>

          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Adjuntos (opcional)
            </Typography>
            <FileDropzone
              files={files}
              onChange={setFiles}
              disabled={isSubmitting}
              helperText="Podés adjuntar screenshots del bug o documentos de referencia."
            />
          </Box>

          <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
            <Button
              variant="outlined"
              onClick={() => navigate(basePath)}
              disabled={isSubmitting}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              {isUploadingFiles ? 'Subiendo adjuntos…' : isLoading ? 'Creando…' : 'Crear reporte'}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default ReportsCreate;
