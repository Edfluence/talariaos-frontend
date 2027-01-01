import { useCallback } from 'react';

import AttachFileIcon from '@mui/icons-material/AttachFile';
import CloseIcon from '@mui/icons-material/Close';
import { Box, IconButton, Stack, Typography } from '@mui/material';
import { useDropzone, type FileRejection } from 'react-dropzone';

import { formatBytes } from '@/utils/format';

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_FILES = 10;

const ACCEPT = {
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/webp': ['.webp'],
  'image/gif': ['.gif'],
  'application/pdf': ['.pdf']
};

type TFileDropzoneProps = {
  files: File[];
  onChange: (files: File[]) => void;
  disabled?: boolean;
  helperText?: string;
};

const FileDropzone = ({ files, onChange, disabled = false, helperText }: TFileDropzoneProps) => {
  const onDrop = useCallback(
    (accepted: File[], rejections: FileRejection[]) => {
      if (rejections.length > 0) {
        const firstReason = rejections[0].errors[0]?.message ?? 'archivo rechazado';
        console.warn(`Algunos archivos fueron rechazados: ${firstReason}`);
      }

      const combined = [...files, ...accepted];
      const limited = combined.slice(0, MAX_FILES);
      onChange(limited);
    },
    [files, onChange]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: ACCEPT,
    maxSize: MAX_SIZE,
    maxFiles: MAX_FILES - files.length,
    disabled
  });

  const removeFile = (index: number) => {
    onChange(files.filter((_, i) => i !== index));
  };

  const rejectionMessage =
    fileRejections.length > 0 ? (fileRejections[0].errors[0]?.message ?? 'Archivo rechazado') : null;

  return (
    <Box>
      <Box
        {...getRootProps()}
        sx={{
          border: '2px dashed',
          borderColor: isDragActive ? 'primary.main' : 'divider',
          borderRadius: 1,
          p: 3,
          textAlign: 'center',
          cursor: disabled ? 'not-allowed' : 'pointer',
          bgcolor: isDragActive ? 'action.hover' : 'transparent',
          transition: 'all 0.15s',
          opacity: disabled ? 0.5 : 1
        }}
      >
        <input {...getInputProps()} />
        <AttachFileIcon color="action" sx={{ fontSize: 32, mb: 1 }} />
        <Typography variant="body2" color="text.secondary">
          {isDragActive ? 'Soltá los archivos acá' : 'Arrastrá archivos o hacé click para seleccionar'}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
          PNG, JPG, WebP, GIF o PDF · máx 10 MB · hasta {MAX_FILES} archivos
        </Typography>
      </Box>

      {helperText && (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
          {helperText}
        </Typography>
      )}

      {rejectionMessage && (
        <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1 }}>
          {rejectionMessage}
        </Typography>
      )}

      {files.length > 0 && (
        <Stack spacing={1} sx={{ mt: 2 }}>
          {files.map((file, i) => (
            <Box
              key={`${file.name}-${i}`}
              sx={{
                display: 'flex',
                alignItems: 'center',
                p: 1,
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                bgcolor: 'background.paper'
              }}
            >
              <Typography variant="body2" sx={{ flexGrow: 1, wordBreak: 'break-all' }}>
                {file.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mx: 1 }}>
                {formatBytes(file.size)}
              </Typography>
              {!disabled && (
                <IconButton size="small" onClick={() => removeFile(i)}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          ))}
        </Stack>
      )}
    </Box>
  );
};

export default FileDropzone;
