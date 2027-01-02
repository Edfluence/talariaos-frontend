import { useEffect, useRef } from 'react';

import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import { useNavigate, useSearchParams } from 'react-router';

import { magicLinkConsumeAction } from '@/redux/auth/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

const MagicLinkConsume = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const { consumeLoading, consumeError } = useAppSelector((state) => state.auth.magicLink);

  const dispatchedRef = useRef(false);

  useEffect(() => {
    if (token && !dispatchedRef.current) {
      dispatchedRef.current = true;
      dispatch(magicLinkConsumeAction({ token }));
    }
  }, [dispatch, token]);

  if (!token) {
    return (
      <Box sx={{ width: '100%', maxWidth: 480, mx: 'auto' }}>
        <Paper elevation={2} sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 3 }}>
          <Box
            component="img"
            src="/talaria-mark.svg"
            alt="TalariaOS"
            sx={{ height: 40, mb: 2 }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <Typography variant="h5" gutterBottom>
            Enlace inválido
          </Typography>
          <Alert severity="error" sx={{ my: 2 }}>
            El enlace no contiene un token válido. Es posible que hayas copiado mal la URL.
          </Alert>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Solicitá un nuevo enlace para acceder.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" onClick={() => navigate('/auth/magic-link')}>
              Solicitar nuevo enlace
            </Button>
            <Button variant="text" onClick={() => navigate('/login')}>
              Volver al login
            </Button>
          </Stack>
        </Paper>
      </Box>
    );
  }

  if (consumeError) {
    return (
      <Box sx={{ width: '100%', maxWidth: 480, mx: 'auto' }}>
        <Paper elevation={2} sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 3 }}>
          <Box
            component="img"
            src="/talaria-mark.svg"
            alt="TalariaOS"
            sx={{ height: 40, mb: 2 }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <Typography variant="h5" gutterBottom>
            No se pudo verificar el enlace
          </Typography>
          <Alert severity="error" sx={{ my: 2 }}>
            {consumeError}
          </Alert>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            El enlace puede haber expirado, ya haber sido usado, o tu cuenta puede estar inactiva.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" onClick={() => navigate('/auth/magic-link')}>
              Solicitar nuevo enlace
            </Button>
            <Button variant="text" onClick={() => navigate('/login')}>
              Volver al login
            </Button>
          </Stack>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', maxWidth: 480, mx: 'auto' }}>
      <Box
        sx={{
          mt: { xs: 4, sm: 8 },
          mb: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}
      >
        <CircularProgress sx={{ mb: 2 }} />
        <Typography variant="body2" color="text.secondary">
          {consumeLoading ? 'Verificando enlace…' : 'Redirigiendo…'}
        </Typography>
      </Box>
    </Box>
  );
};

export default MagicLinkConsume;
