import { Chip } from '@mui/material';

const LEVEL_COLOR: Record<TUserLevelValue, 'primary' | 'info' | 'default'> = {
  AGENCY: 'primary',
  CLIENT: 'info',
  END_USER: 'default'
};

const ROLE_COLOR: Record<TUserRoleValue, 'error' | 'warning' | 'default'> = {
  ADMIN: 'error',
  STAFF: 'warning',
  CLIENT: 'default'
};

export const LevelChip = ({ level }: { level: TUserLevelValue }) => (
  <Chip size="small" label={level} color={LEVEL_COLOR[level]} />
);

export const RoleChip = ({ role }: { role: TUserRoleValue }) => (
  <Chip size="small" label={role} color={ROLE_COLOR[role]} variant="outlined" />
);

export const ActiveChip = ({ isActive }: { isActive: boolean }) => (
  <Chip size="small" label={isActive ? 'Activo' : 'Inactivo'} color={isActive ? 'success' : 'default'} />
);
