import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';

import { useIsSmallScreen } from '@/hooks/useResponsive';

type TDeleteConfirmDialogProps = {
  open: boolean;
  target: TExternalTarget | null;
  isDeleting: boolean;
  error?: string | null;
  onClose: () => void;
  onConfirm: () => void;
};

const DeleteConfirmDialog = ({ open, target, isDeleting, error, onClose, onConfirm }: TDeleteConfirmDialogProps) => {
  const isSmall = useIsSmallScreen();
  if (!target) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth={isSmall}>
      <DialogTitle>¿Eliminar target?</DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ mb: 1 }}>
          Vas a eliminar el target <strong>{target.credentialRef}</strong> ({target.provider}).
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Los reportes ya sincronizados no se ven afectados. Los futuros reportes de este cliente usarán otro target
          default si existe, o fallarán con un error de configuración.
        </Typography>
        {error && (
          <Typography variant="body2" color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isDeleting}>
          Cancelar
        </Button>
        <Button onClick={onConfirm} color="error" variant="contained" disabled={isDeleting}>
          {isDeleting ? 'Eliminando…' : 'Eliminar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmDialog;
