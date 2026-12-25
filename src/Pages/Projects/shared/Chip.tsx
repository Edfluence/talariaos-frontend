import { Chip } from '@mui/material';

const STATUS_COLOR: Record<TProjectStatus, 'default' | 'success' | 'warning' | 'info'> = {
  ACTIVE: 'success',
  PAUSED: 'warning',
  COMPLETED: 'info',
  ARCHIVED: 'default'
};

const SERVICE_COLOR: Record<TServiceType, 'primary' | 'warning' | 'error' | 'info' | 'default'> = {
  SOFTWARE_DEV: 'primary',
  SECURITY_AUDIT: 'warning',
  PEN_TEST: 'error',
  CONSULTING: 'info',
  OTHER: 'default'
};

export const ProjectStatusChip = ({ status }: { status: TProjectStatus }) => (
  <Chip size="small" label={status} color={STATUS_COLOR[status]} />
);

export const ServiceTypeChip = ({ type }: { type: TServiceType }) => (
  <Chip size="small" label={type} color={SERVICE_COLOR[type]} variant="outlined" />
);
