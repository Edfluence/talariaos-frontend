import { Container } from '@mui/material';
import { Outlet } from 'react-router';

function GuestLayout() {
  return (
    <Container
      maxWidth="lg"
      component="main"
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        py: { xs: 3, sm: 6 }
      }}
    >
      <Outlet />
    </Container>
  );
}

export default GuestLayout;
