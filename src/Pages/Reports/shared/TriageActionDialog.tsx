import { useState } from 'react';

import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from '@mui/material';

import { useIsSmallScreen } from '@/hooks/useResponsive';

type TTriageActionDialogProps = {
  open: boolean;
  mode: 'approve' | 'reject';
  report: TReportDetail | null;
  isLoading: boolean;
  error?: string | null;
  onClose: () => void;
  onConfirm: (reason?: string) => void;
};

const TriageActionDialog = ({ open, mode, report, isLoading, error, onClose, onConfirm }: TTriageActionDialogProps) => {
  const isSmall = useIsSmallScreen();
  const isReject = mode === 'reject';
  const [reason, setReason] = useState('');
  const [wasOpen, setWasOpen] = useState(open);

  if (open !== wasOpen) {
    setWasOpen(open);

    if (open) {
      setReason('');
    }
  }

  const handleConfirm = () => {
    if (isReject && reason.trim().length === 0) return;
    onConfirm(isReject ? reason.trim() : undefined);
  };

  const canConfirm = !isReject || reason.trim().length > 0;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth fullScreen={isSmall}>
      <DialogTitle>{isReject ? 'Rechazar reporte' : 'Aprobar reporte'}</DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ mb: isReject ? 2 : 0 }}>
          {isReject
            ? `El reporte "${report?.title ?? ''}" será marcado como cerrado. El usuario final recibirá una notificación con el motivo que escribas abajo.`
            : `El reporte "${report?.title ?? ''}" será enviado al pipeline de clasificación IA. Se generarán las tareas correspondientes y se sincronizarán con la herramienta del cliente.`}
        </Typography>

        {isReject && (
          <TextField
            fullWidth
            multiline
            minRows={3}
            label="Motivo del rechazo"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            helperText="Este motivo será enviado al usuario final en el email de notificación."
            disabled={isLoading}
            autoFocus
          />
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isLoading}>
          Cancelar
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color={isReject ? 'error' : 'primary'}
          disabled={isLoading || !canConfirm}
        >
          {isLoading ? 'Procesando…' : isReject ? 'Rechazar' : 'Aprobar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TriageActionDialog;
