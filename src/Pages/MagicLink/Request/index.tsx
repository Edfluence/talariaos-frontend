import { Alert, Box, Button, Container, Divider, Paper, Stack, TextField, Typography } from '@mui/material';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router';

import { magicLinkRequestAction, magicLinkRequestResetAction } from '@/redux/auth/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { magicLinkRequestSchema, type TMagicLinkRequestForm } from '@/schemas/auth';

const MagicLinkRequest = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { requestLoading, requestError, requestSuccess } = useAppSelector((state) => state.auth.magicLink);

  const formik = useFormik<TMagicLinkRequestForm>({
    initialValues: { email: '' },
    validationSchema: magicLinkRequestSchema,
    onSubmit: (values) => {
      dispatch(magicLinkRequestAction({ email: values.email }));
    }
  });

  if (requestSuccess) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ mt: 10, mb: 4 }}>
          <Paper elevation={2} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Revisá tu email
            </Typography>
            <Alert severity="success" sx={{ my: 2 }}>
              Si el email existe, te enviamos un enlace de acceso. Revisá tu bandeja de entrada y hacé click en el
              enlace.
            </Alert>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              El enlace expira en 7 días y solo puede usarse una vez.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" onClick={() => dispatch(magicLinkRequestResetAction())}>
                Usar otro email
              </Button>
              <Button variant="text" onClick={() => navigate('/login')}>
                Volver al login
              </Button>
            </Stack>
          </Paper>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 10, mb: 4 }}>
        <Paper elevation={2} sx={{ p: 4 }}>
          <Typography variant="h5" component="h1" gutterBottom>
            Acceder con magic link
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Ingresá tu email y te enviamos un enlace de acceso. Sin contraseñas.
          </Typography>

          {requestError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {requestError}
            </Alert>
          )}

          <Box component="form" onSubmit={formik.handleSubmit} noValidate>
            <Stack spacing={2}>
              <TextField
                fullWidth
                id="email"
                name="email"
                label="Email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                disabled={requestLoading}
                autoComplete="email"
                autoFocus
              />
              <Button type="submit" variant="contained" fullWidth disabled={requestLoading}>
                {requestLoading ? 'Enviando…' : 'Enviar magic link'}
              </Button>
            </Stack>
          </Box>

          <Divider sx={{ my: 3 }}>
            <Typography variant="caption" color="text.secondary">
              o
            </Typography>
          </Divider>

          <Button variant="text" fullWidth onClick={() => navigate('/login')}>
            Volver al login
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};

export default MagicLinkRequest;
