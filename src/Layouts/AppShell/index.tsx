import { Box, Toolbar } from '@mui/material';
import { Outlet } from 'react-router';

import Footer from '@/Components/Footer';
import Header from '@/Components/Header';
import Sidebar from '@/Components/Sidebar';

const AppShell = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        <Sidebar />
        <Box component="main" sx={{ flexGrow: 1, p: 3, minWidth: 0 }}>
          <Toolbar />
          <Outlet />
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default AppShell;
