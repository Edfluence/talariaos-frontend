import { Container } from '@mui/material';
import { Outlet } from 'react-router';

import Footer from '@/Components/Footer';
import Header from '@/Components/Header';

function AuthenticatedLayout() {
  return (
    <>
      <Header />
      <Container
        maxWidth="xl"
        component="main"
        sx={(theme) => ({
          pt: {
            xs: `calc(${theme.mixins.toolbar.minHeight}px + 24px)`,
            sm: `calc(64px + 24px)`
          },
          pb: '40px'
        })}
      >
        <Outlet />
      </Container>
      <Footer />
    </>
  );
}

export default AuthenticatedLayout;
