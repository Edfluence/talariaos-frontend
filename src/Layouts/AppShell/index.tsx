import { useState } from 'react';

import { Box, Toolbar } from '@mui/material';
import { Outlet, useLocation } from 'react-router';

import Footer from '@/Components/Footer';
import Header from '@/Components/Header';
import Sidebar from '@/Components/Sidebar';
import { useIsMobile } from '@/hooks/useResponsive';

const AppShell = () => {
  const isMobile = useIsMobile();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(location.pathname);

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    setMobileOpen(false);
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        bgcolor: 'background.default'
      }}
    >
      <Header showMenuButton={isMobile} onMenuClick={() => setMobileOpen(true)} />
      <Box sx={{ display: 'flex', flexGrow: 1, minWidth: 0 }}>
        <Sidebar isMobile={isMobile} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2, sm: 3 },
            minWidth: 0,
            width: '100%'
          }}
        >
          <Toolbar />
          <Outlet />
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default AppShell;
