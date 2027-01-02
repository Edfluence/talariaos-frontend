import AssignmentIcon from '@mui/icons-material/Assignment';
import BusinessIcon from '@mui/icons-material/Business';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FeedbackIcon from '@mui/icons-material/Feedback';
import FolderIcon from '@mui/icons-material/Folder';
import PeopleIcon from '@mui/icons-material/People';
import SettingsIcon from '@mui/icons-material/Settings';
import TuneIcon from '@mui/icons-material/Tune';
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { useBranding } from '@/hooks/useBranding';

export const SIDEBAR_WIDTH = 240;

const getItems = (isAgency: boolean, isClient: boolean, isEndUser: boolean, slug: string | null): TSidebarItem[] => {
  if (isAgency) {
    return [
      { label: 'Dashboard', path: '/admin', icon: <DashboardIcon /> },
      { label: 'Clients', path: '/admin/clients', icon: <BusinessIcon /> },
      { label: 'Projects', path: '/admin/projects', icon: <FolderIcon /> },
      { label: 'Users', path: '/admin/users', icon: <PeopleIcon /> },
      { label: 'Reports', path: '/admin/reports', icon: <AssignmentIcon /> },
      { label: 'External Targets', path: '/admin/targets', icon: <SettingsIcon /> },
      { label: 'Settings', path: '/admin/settings/ollama', icon: <TuneIcon /> }
    ];
  }

  if (isClient && slug) {
    return [
      { label: 'Dashboard', path: `/c/${slug}`, icon: <DashboardIcon /> },
      { label: 'Reports', path: `/c/${slug}/reports`, icon: <AssignmentIcon /> },
      { label: 'Triage', path: `/c/${slug}/triage`, icon: <FeedbackIcon /> }
    ];
  }

  if (isEndUser && slug) {
    return [{ label: 'Mis reportes', path: `/c/${slug}/reports`, icon: <AssignmentIcon /> }];
  }

  return [];
};

const Sidebar = ({ isMobile = false, mobileOpen = false, onClose }: TSidebarProps) => {
  const { isAgency, isClient, isEndUser, clientSlug } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const branding = useBranding();
  const items = getItems(isAgency, isClient, isEndUser, clientSlug);
  const showBrand = !isAgency && !!(branding?.logoUrl || branding?.companyName);

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose?.();
  };

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={isMobile ? mobileOpen : true}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        width: isMobile ? undefined : SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box'
        }
      }}
    >
      <Toolbar />
      {showBrand && (
        <Box sx={{ px: 2, pt: 2, pb: 1, display: 'flex', alignItems: 'center', gap: 1.5, minHeight: 44 }}>
          {branding?.logoUrl ? (
            <Box
              component="img"
              src={branding.logoUrl}
              alt={branding.companyName ?? 'Logo'}
              sx={{ height: 28, maxWidth: 140, objectFit: 'contain' }}
            />
          ) : (
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }} noWrap>
              {branding?.companyName}
            </Typography>
          )}
        </Box>
      )}
      <Box sx={{ overflow: 'auto', mt: 1 }}>
        <List>
          {items.map((item) => {
            const isRoot = item.path === '/admin' || item.path === `/c/${clientSlug}`;
            const isActive = isRoot
              ? location.pathname === item.path
              : location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);

            return (
              <ListItemButton key={item.path} selected={isActive} onClick={() => handleNavigate(item.path)}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
