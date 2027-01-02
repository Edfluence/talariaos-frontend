import { useEffect, useState } from 'react';

import DeleteIcon from '@mui/icons-material/Delete';
import DescriptionIcon from '@mui/icons-material/Description';
import RefreshIcon from '@mui/icons-material/Refresh';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import { DateTime } from 'luxon';
import { enqueueSnackbar } from 'notistack';
import { useNavigate, useParams } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { useReportStream } from '@/hooks/useReportStream';
import { useIsSmallScreen } from '@/hooks/useResponsive';
import {
  deleteAttachmentAction,
  deleteAttachmentResetAction,
  listAttachmentsAction,
  uploadAttachmentsAction,
  uploadAttachmentsResetAction
} from '@/redux/attachments/slice';
import { detailAction, reprocessAction, triageAction, triageResetAction } from '@/redux/reports/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { formatBytes } from '@/utils/format';

import { ClassificationChip, PriorityChip, StatusChip } from '../shared/Chip';
import FileDropzone from '../shared/FileDropzone';
import { useReportsBasePath } from '../shared/shared';
import TriageActionDialog from '../shared/TriageActionDialog';

const REPROCESSABLE: TReportStatus[] = ['RECEIVED', 'CLASSIFYING', 'CLASSIFIED', 'SYNCING', 'FAILED'];
const IMMUTABLE: TReportStatus[] = ['SYNCED', 'CLOSED'];

const ReportItemCard = ({ item }: { item: TReportItem }) => (
  <Card variant="outlined" sx={{ mb: 2 }}>
    <CardContent>
      <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
        <Chip size="small" label={item.type} color={item.type === 'BUG' ? 'warning' : 'primary'} />
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          {item.title}
        </Typography>
      </Stack>
      <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', mb: 1 }}>
        {item.description}
      </Typography>
      {item.criteria && item.criteria.length > 0 && (
        <Box sx={{ mt: 1 }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>
            Criterios de aceptación
          </Typography>
          <Box component="ul" sx={{ mt: 0.5, pl: 2 }}>
            {item.criteria.map((c, i) => (
              <li key={i}>
                <Typography variant="body2">{c}</Typography>
              </li>
            ))}
          </Box>
        </Box>
      )}
      {item.externalUrl && (
        <Box sx={{ mt: 1 }}>
          <Button size="small" href={item.externalUrl} target="_blank" rel="noopener noreferrer">
            Ver en {item.externalProvider ?? 'externo'}
          </Button>
        </Box>
      )}
    </CardContent>
  </Card>
);

const AttachmentCard = ({
  attachment,
  onDelete,
  disabled = false
}: {
  attachment: TAttachment;
  onDelete: () => void;
  disabled?: boolean;
}) => {
  const isSmall = useIsSmallScreen();
  const [expanded, setExpanded] = useState(false);
  const isImage = attachment.mimeType.startsWith('image/');
  const isPdf = attachment.mimeType === 'application/pdf';

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 1.5,
          p: 1.5,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          bgcolor: 'background.paper'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            flexGrow: 1,
            minWidth: 0,
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          {isImage ? (
            <Box
              component="img"
              src={attachment.url}
              alt={attachment.originalName}
              onClick={() => setExpanded(true)}
              sx={{
                width: 64,
                height: 64,
                objectFit: 'cover',
                borderRadius: 1,
                cursor: 'pointer',
                flexShrink: 0
              }}
            />
          ) : (
            <Box
              sx={{
                width: 64,
                height: 64,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'action.hover',
                borderRadius: 1,
                flexShrink: 0
              }}
            >
              <DescriptionIcon color="action" />
            </Box>
          )}

          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 'medium' }} noWrap title={attachment.originalName}>
              {attachment.originalName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formatBytes(attachment.sizeBytes)} · {isPdf ? 'PDF' : isImage ? 'Imagen' : attachment.mimeType}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 'medium' }} noWrap title={attachment.originalName}>
            {attachment.originalName}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {formatBytes(attachment.sizeBytes)} · {isPdf ? 'PDF' : isImage ? 'Imagen' : attachment.mimeType}
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            alignItems: 'center',
            flexShrink: 0,
            justifyContent: { xs: 'space-between', sm: 'flex-end' },
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          <Button size="small" href={attachment.url} target="_blank" rel="noopener noreferrer" sx={{ minWidth: 0 }}>
            Abrir
          </Button>

          <Tooltip title="Eliminar">
            <span>
              <IconButton size="small" color="error" onClick={onDelete} disabled={disabled} sx={{ minWidth: 0 }}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
      </Box>

      {isImage && (
        <Dialog open={expanded} onClose={() => setExpanded(false)} maxWidth="lg" fullWidth fullScreen={isSmall}>
          <DialogContent>
            <Box
              component="img"
              src={attachment.url}
              alt={attachment.originalName}
              sx={{ maxWidth: '100%', display: 'block', margin: '0 auto' }}
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

const ReportsDetail = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const basePath = useReportsBasePath();
  const { user } = useAuth();
  const { reportId } = useParams<{ reportId: string }>();

  const { data, isLoading, error, isReprocessing, reprocessError } = useAppSelector((state) => state.reports.detail);
  const triage = useAppSelector((state) => state.reports.triage);
  const attachmentsList = useAppSelector((state) => state.attachments.list);
  const attachmentsUpload = useAppSelector((state) => state.attachments.upload);
  const attachmentsDelete = useAppSelector((state) => state.attachments.delete);

  const [triageDialog, setTriageDialog] = useState<{
    open: boolean;
    mode: 'approve' | 'reject';
  }>({ open: false, mode: 'approve' });
  const triageDialogOpen = triageDialog.open && !triage.actionSuccess;
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    attachment: TAttachment | null;
  }>({ open: false, attachment: null });
  const deleteDialogOpen = deleteDialog.open && !attachmentsDelete.success;
  const [pendingUploadFiles, setPendingUploadFiles] = useState<File[]>([]);
  const uploadFiles = attachmentsUpload.success ? [] : pendingUploadFiles;

  useReportStream(reportId);

  useEffect(() => {
    if (!reportId) return;
    dispatch(detailAction(reportId));
    dispatch(listAttachmentsAction({ reportId }));
  }, [dispatch, reportId]);

  useEffect(() => {
    if (triage.actionSuccess && reportId) {
      dispatch(detailAction(reportId));
    }
  }, [triage.actionSuccess, reportId, dispatch]);

  useEffect(() => {
    if (attachmentsUpload.success && reportId) {
      enqueueSnackbar('Adjunto(s) subido(s).', { variant: 'success' });
      dispatch(listAttachmentsAction({ reportId }));
      dispatch(uploadAttachmentsResetAction());
    }
  }, [attachmentsUpload.success, reportId, dispatch]);

  useEffect(() => {
    if (attachmentsDelete.success && reportId) {
      enqueueSnackbar('Adjunto eliminado.', { variant: 'success' });
      dispatch(listAttachmentsAction({ reportId }));
    }
  }, [attachmentsDelete.success, reportId, dispatch]);

  if (isLoading && !data) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button variant="outlined" onClick={() => navigate(basePath)}>
          Volver
        </Button>
      </Box>
    );
  }

  if (!data) return null;

  const canReprocess = user?.level === 'AGENCY' && user?.role === 'ADMIN' && REPROCESSABLE.includes(data.status);
  const canTriage = user?.level === 'CLIENT' && data.triageStatus === 'PENDING_CLIENT';
  const isMutable = !IMMUTABLE.includes(data.status);
  const attachments = attachmentsList.data ?? [];

  const handleReprocess = () => {
    if (reportId) dispatch(reprocessAction(reportId));
  };

  const handleUpload = () => {
    if (!reportId || uploadFiles.length === 0) return;
    dispatch(uploadAttachmentsAction({ reportId, files: uploadFiles }));
  };

  const handleDeleteConfirm = () => {
    if (!reportId || !deleteDialog.attachment) return;
    dispatch(
      deleteAttachmentAction({
        reportId,
        attachmentId: deleteDialog.attachment.id
      })
    );
  };

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          mb: 3,
          alignItems: { xs: 'stretch', sm: 'center' }
        }}
      >
        <Button
          variant="outlined"
          onClick={() => navigate(basePath)}
          sx={{ width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}
        >
          ← Volver
        </Button>
        <Typography
          variant="h4"
          sx={{
            flexGrow: 1,
            wordBreak: 'break-word',
            minWidth: 0
          }}
        >
          {data.title}
        </Typography>
        {canTriage && (
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ flexShrink: 0 }}>
            <Button
              variant="contained"
              color="success"
              onClick={() => {
                dispatch(triageResetAction());
                setTriageDialog({ open: true, mode: 'approve' });
              }}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              Aprobar
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => {
                dispatch(triageResetAction());
                setTriageDialog({ open: true, mode: 'reject' });
              }}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              Rechazar
            </Button>
          </Stack>
        )}
        {canReprocess && (
          <Button
            variant="contained"
            color="warning"
            onClick={handleReprocess}
            disabled={isReprocessing}
            sx={{ width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}
          >
            {isReprocessing ? 'Reprocesando…' : 'Reprocesar'}
          </Button>
        )}
      </Stack>

      {reprocessError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {reprocessError}
        </Alert>
      )}

      <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap' }}>
        <StatusChip status={data.status} />
        <ClassificationChip value={data.classification} />
        <PriorityChip value={data.priority} />
        {data.severity && <Chip size="small" label={`Severidad: ${data.severity}`} color="error" variant="outlined" />}
      </Stack>

      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {data.description}
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ mb: 3 }}>
        <Typography variant="caption" color="text.secondary">
          Enviado por {data.submittedBy?.email ?? 'desconocido'} ·{' '}
          {DateTime.fromISO(data.createdAt).toFormat('dd/LL/yyyy HH:mm')}
          {data.project && ` · ${data.project.name}`}
          {` · Cliente: ${data.client.name}`}
        </Typography>
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Stack direction="row" sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6">Adjuntos ({attachments.length})</Typography>
        {attachmentsList.isLoading && <CircularProgress size={18} />}
        <Tooltip title="Refrescar URLs (expiran cada 15 min)">
          <span>
            <IconButton
              size="small"
              onClick={() => reportId && dispatch(listAttachmentsAction({ reportId }))}
              disabled={attachmentsList.isLoading}
            >
              <RefreshIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      </Stack>

      {attachmentsList.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {attachmentsList.error}
        </Alert>
      )}

      {attachments.length === 0 && !attachmentsList.isLoading && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Este reporte no tiene adjuntos.
        </Alert>
      )}

      {attachments.length > 0 && (
        <Stack spacing={1} sx={{ mb: 3 }}>
          {attachments.map((a) => (
            <AttachmentCard
              key={a.id}
              attachment={a}
              disabled={!isMutable}
              onDelete={() => {
                dispatch(deleteAttachmentResetAction());
                setDeleteDialog({ open: true, attachment: a });
              }}
            />
          ))}
        </Stack>
      )}

      {isMutable && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Agregar adjuntos
          </Typography>
          <FileDropzone
            files={pendingUploadFiles}
            onChange={setPendingUploadFiles}
            disabled={attachmentsUpload.isUploading}
            helperText="Los adjuntos nuevos se suman a los existentes."
          />
          {attachmentsUpload.error && (
            <Alert severity="error" sx={{ mt: 1 }}>
              {attachmentsUpload.error}
            </Alert>
          )}
          {pendingUploadFiles.length > 0 && (
            <Button
              variant="contained"
              sx={{ mt: 2, width: { xs: '100%', sm: 'auto' } }}
              onClick={handleUpload}
              disabled={attachmentsUpload.isUploading}
            >
              {attachmentsUpload.isUploading
                ? 'Subiendo…'
                : `Subir ${uploadFiles.length} archivo${uploadFiles.length === 1 ? '' : 's'}`}
            </Button>
          )}
        </Box>
      )}

      {!isMutable && attachments.length === 0 && (
        <Alert severity="info" sx={{ mb: 4 }}>
          Este reporte está en estado <strong>{data.status}</strong> y ya no acepta nuevos adjuntos.
        </Alert>
      )}

      <Divider sx={{ mb: 3 }} />

      {data.items.length > 0 && (
        <>
          <Typography variant="h6" gutterBottom>
            Tareas generadas
          </Typography>
          {data.items.map((item) => (
            <ReportItemCard key={item.id} item={item} />
          ))}
        </>
      )}

      {data.lastError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          Último error: {data.lastError}
        </Alert>
      )}

      <TriageActionDialog
        open={triageDialogOpen}
        mode={triageDialog.mode}
        report={data}
        isLoading={triage.actionLoading}
        error={triage.actionError}
        onClose={() => {
          setTriageDialog({ open: false, mode: 'approve' });
          dispatch(triageResetAction());
        }}
        onConfirm={(reason) => {
          if (!reportId) return;
          dispatch(
            triageAction({
              reportId,
              action: triageDialog.mode,
              reason
            })
          );
        }}
      />

      <Dialog
        open={deleteDialogOpen}
        onClose={() => {
          setDeleteDialog({ open: false, attachment: null });
          dispatch(deleteAttachmentResetAction());
        }}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>¿Eliminar adjunto?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            Se va a eliminar <strong>{deleteDialog.attachment?.originalName}</strong>. Esta acción no se puede deshacer.
          </Typography>
          {attachmentsDelete.error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {attachmentsDelete.error}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setDeleteDialog({ open: false, attachment: null });
              dispatch(deleteAttachmentResetAction());
            }}
            disabled={attachmentsDelete.isDeleting}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={attachmentsDelete.isDeleting}
          >
            {attachmentsDelete.isDeleting ? 'Eliminando…' : 'Eliminar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ReportsDetail;
