import { useState } from 'react';

import LogoutIcon from '@mui/icons-material/Logout';
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Toolbar,
  Typography
} from '@mui/material';
import { useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { useBranding } from '@/hooks/useBranding';
import { logoutAction } from '@/redux/auth/slice';
import { useAppDispatch } from '@/redux/store';

export const Header = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, client, isAgency } = useAuth();
  const branding = useBranding();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleOpenMenu = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  const handleLogout = () => {
    handleCloseMenu();
    dispatch(logoutAction());
    navigate('/login', { replace: true });
  };

  const companyName = isAgency ? 'TalariaOS' : branding?.companyName || client?.name || 'TalariaOS';
  const logoUrl = isAgency ? null : (branding?.logoUrl ?? null);

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
          {logoUrl && (
            <Box
              component="img"
              src={logoUrl}
              alt={companyName}
              sx={{ height: 32, maxWidth: 140, objectFit: 'contain' }}
            />
          )}
          <Typography variant="h6" component="div" noWrap>
            {companyName}
          </Typography>
        </Box>

        {user && (
          <>
            <IconButton onClick={handleOpenMenu} size="small" sx={{ p: 0 }} aria-label="Cuenta">
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main', fontSize: 14 }}>
                {user.email.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleCloseMenu}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <Box sx={{ px: 2, py: 1, minWidth: 220 }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  {user.email}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user.level} · {user.role}
                </Typography>
              </Box>
              <Divider />
              <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                Cerrar sesión
              </MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
