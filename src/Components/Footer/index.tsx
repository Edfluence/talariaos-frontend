import { AppBar, Toolbar, Typography } from '@mui/material';

import { useAuth } from '@/hooks/useAuth';
import { useBranding } from '@/hooks/useBranding';

function Footer() {
  const { isAgency } = useAuth();
  const branding = useBranding();
  const companyName = isAgency ? 'TalariaOS' : branding?.companyName || 'TalariaOS';

  return (
    <AppBar
      component="footer"
      position="static"
      color="default"
      elevation={0}
      sx={{ borderTop: '1px solid', borderColor: 'divider' }}
    >
      <Toolbar sx={{ justifyContent: 'flex-end' }}>
        <Typography variant="body2" color="text.secondary">
          Copyright © 2026 {companyName}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Footer;
