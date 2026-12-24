import { useEffect } from 'react';

import { Alert, Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router';

import { createAction, createResetAction } from '@/redux/reports/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { createReportSchema, type TCreateReportForm } from '@/schemas/reports';

import { useReportsBasePath } from '../shared';

const ReportsCreate = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const basePath = useReportsBasePath();
  const { isLoading, error, success, createdReportId } = useAppSelector((state) => state.reports.create);

  useEffect(() => {
    return () => {
      dispatch(createResetAction());
    };
  }, [dispatch]);

  useEffect(() => {
    if (success && createdReportId) {
      navigate(`${basePath}/${createdReportId}`, { replace: true });
    }
  }, [success, createdReportId, navigate, basePath]);

  const formik = useFormik<TCreateReportForm>({
    initialValues: { title: '', description: '', priority: '' },
    validationSchema: createReportSchema,
    onSubmit: (values) => {
      dispatch(
        createAction({
          title: values.title,
          description: values.description,
          ...(values.priority ? { priority: values.priority as TReportPriority } : {})
        })
      );
    }
  });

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
            disabled={isLoading}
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
            disabled={isLoading}
          />
          <TextField
            select
            fullWidth
            id="priority"
            name="priority"
            label="Prioridad (opcional)"
            value={formik.values.priority}
            onChange={formik.handleChange}
            disabled={isLoading}
            sx={{ maxWidth: 240 }}
          >
            <MenuItem value="">Sin especificar</MenuItem>
            <MenuItem value="URGENT">URGENT</MenuItem>
            <MenuItem value="HIGH">HIGH</MenuItem>
            <MenuItem value="MEDIUM">MEDIUM</MenuItem>
            <MenuItem value="LOW">LOW</MenuItem>
          </TextField>

          <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
            <Button variant="outlined" onClick={() => navigate(basePath)} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained" disabled={isLoading}>
              {isLoading ? 'Creando…' : 'Crear reporte'}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default ReportsCreate;
