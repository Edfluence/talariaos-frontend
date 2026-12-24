import { Chip } from '@mui/material';

const STATUS_COLOR: Record<TReportStatus, 'default' | 'info' | 'success' | 'error' | 'warning'> = {
  PENDING_TRIAGE: 'warning',
  RECEIVED: 'info',
  CLASSIFYING: 'info',
  CLASSIFIED: 'info',
  SYNCING: 'info',
  SYNCED: 'success',
  FAILED: 'error',
  CLOSED: 'default'
};

const CLASSIFICATION_COLOR: Record<TReportClassification, 'primary' | 'warning'> = {
  FEATURE: 'primary',
  FIX: 'warning'
};

const PRIORITY_COLOR: Record<TReportPriority, 'default' | 'info' | 'warning' | 'error'> = {
  URGENT: 'error',
  HIGH: 'warning',
  MEDIUM: 'info',
  LOW: 'default'
};

export const StatusChip = ({ status }: { status: TReportStatus }) => (
  <Chip size="small" label={status} color={STATUS_COLOR[status]} />
);

export const ClassificationChip = ({ value }: { value: TReportClassification | null }) =>
  value ? <Chip size="small" label={value} color={CLASSIFICATION_COLOR[value]} /> : <>—</>;

export const PriorityChip = ({ value }: { value: TReportPriority | null }) =>
  value ? <Chip size="small" label={value} color={PRIORITY_COLOR[value]} variant="outlined" /> : <>—</>;
