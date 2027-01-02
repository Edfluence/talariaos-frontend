import { useEffect } from 'react';

import { Alert, Box, Button, Divider, Paper, Stack, TextField, Typography } from '@mui/material';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router';

import { loginAction } from '@/redux/auth/login/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { loginSchema, type TLoginFormValues } from '@/schemas/auth';

const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth.login);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const formik = useFormik<TLoginFormValues>({
    initialValues: { email: '', password: '' },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      dispatch(loginAction(values));
    }
  });

  return (
    <Box sx={{ width: '100%', maxWidth: 480, mx: 'auto' }}>
      <Paper elevation={2} sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 3 }}>
        <Box
          component="img"
          src="/talaria-mark.svg"
          alt="TalariaOS"
          sx={{ height: 40, mb: 2, display: 'block' }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <Typography variant="h5" component="h1" gutterBottom>
          Iniciar sesión
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Accedé a TalariaOS con tu cuenta.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => undefined}>
            {error}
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
              disabled={isLoading}
              autoComplete="email"
              autoFocus
            />
            <TextField
              fullWidth
              id="password"
              name="password"
              label="Contraseña"
              type="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              disabled={isLoading}
              autoComplete="current-password"
            />
            <Button type="submit" variant="contained" fullWidth disabled={isLoading} sx={{ mt: 1 }}>
              {isLoading ? 'Iniciando sesión…' : 'Iniciar sesión'}
            </Button>
            <Divider sx={{ my: 1 }}>
              <Typography variant="caption" color="text.secondary">
                o
              </Typography>
            </Divider>
            <Button variant="outlined" fullWidth onClick={() => navigate('/auth/magic-link')}>
              Acceder con magic link
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;
