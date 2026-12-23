import { AppBar, Divider, Toolbar, Typography } from '@mui/material';

function Header() {
  return (
    <AppBar>
      <Toolbar>
        <Typography variant="h6">TalariaOS</Typography>
      </Toolbar>
      <Divider />
    </AppBar>
  );
}

export default Header;
