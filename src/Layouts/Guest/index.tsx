import { Container } from '@mui/material';
import { Outlet } from 'react-router';

function GuestLayout() {
  return (
    <Container maxWidth="xl" component="main">
      <Outlet />
    </Container>
  );
}

export default GuestLayout;
