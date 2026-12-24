import { AppBar, Toolbar, Typography } from '@mui/material';

function Footer() {
  return (
    <AppBar component="footer" position="static" sx={{ bottom: 0, top: 'auto' }}>
      <Toolbar>
        <Typography variant="body2">Copyright © 2026 TalariaOS</Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Footer;
