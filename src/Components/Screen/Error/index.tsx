import { Box, Typography } from '@mui/material';

const ErrorScreen = ({ message }: TErrorScreenProps) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      p: 2,
      textAlign: 'center'
    }}
  >
    <Typography variant="h5" gutterBottom>
      {message}
    </Typography>
    <Typography color="text.secondary">Recargá la página o volvé a iniciar sesión.</Typography>
  </Box>
);

export default ErrorScreen;
