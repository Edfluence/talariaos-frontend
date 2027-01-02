import { useEffect, useState } from 'react';

import PsychologyIcon from '@mui/icons-material/Psychology';
import RefreshIcon from '@mui/icons-material/Refresh';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  CircularProgress,
  Divider,
  MenuItem,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { useSnackbar } from 'notistack';

import { useAuth } from '@/hooks/useAuth';
import {
  fetchOllamaModelsAction,
  fetchOllamaSettingsAction,
  updateOllamaSettingsAction,
  updateOllamaSettingsResetAction
} from '@/redux/settings/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

const OllamaSettingsPage = () => {
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  const { current, available, update } = useAppSelector((state) => state.settings.ollama);
  const [draftModel, setDraftModel] = useState<string | null>(null);
  const selectedModel = draftModel ?? current.data?.model ?? '';

  useEffect(() => {
    dispatch(fetchOllamaSettingsAction());
    dispatch(fetchOllamaModelsAction());
  }, [dispatch]);

  useEffect(() => {
    if (update.success) {
      enqueueSnackbar('Modelo actualizado.', { variant: 'success' });
      dispatch(updateOllamaSettingsResetAction());
    }
  }, [update.success, dispatch, enqueueSnackbar]);

  const handleSave = () => {
    if (!selectedModel || selectedModel === current.data?.model) return;
    dispatch(updateOllamaSettingsAction({ model: selectedModel }));
  };

  const handleRefreshModels = () => {
    dispatch(fetchOllamaModelsAction());
  };

  const models = available.data?.models ?? [];
  const hasAvailableModels = models.length > 0;
  const isUnchanged = selectedModel === current.data?.model;
  const isSaving = update.isLoading;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Modelo de IA
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        El modelo de lenguaje que usa el pipeline para clasificar reportes. Cambiarlo afecta únicamente a los reportes
        clasificados en adelante — los ya clasificados no se reprocesan.
      </Typography>

      <Stack spacing={3}>
        <Card variant="outlined">
          <CardHeader title="Modelo actual" />
          <Divider />
          <CardContent>
            {current.isLoading && !current.data ? (
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <CircularProgress size={18} />
                <Typography variant="body2" color="text.secondary">
                  Cargando…
                </Typography>
              </Stack>
            ) : current.error ? (
              <Alert severity="error">{current.error}</Alert>
            ) : current.data ? (
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                <Chip label={current.data.model} color="primary" icon={<PsychologyIcon />} sx={{ fontWeight: 600 }} />
                <Typography variant="caption" color="text.secondary">
                  Aplicado a todos los nuevos reportes.
                </Typography>
              </Stack>
            ) : null}
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader
            title="Cambiar modelo"
            action={
              <Button
                size="small"
                startIcon={<RefreshIcon />}
                onClick={handleRefreshModels}
                disabled={available.isLoading}
              >
                Actualizar
              </Button>
            }
          />
          <Divider />
          <CardContent>
            {available.isLoading && !available.data ? (
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <CircularProgress size={18} />
                <Typography variant="body2" color="text.secondary">
                  Consultando modelos instalados en Ollama…
                </Typography>
              </Stack>
            ) : available.error ? (
              <Stack spacing={2}>
                <Alert severity="error">{available.error}</Alert>
                <Typography variant="caption" color="text.secondary">
                  Si el error menciona a Ollama, verificá que el contenedor esté corriendo:&nbsp;
                  <code>docker compose -f docker-compose.dev.yml ps ollama</code>
                </Typography>
              </Stack>
            ) : !hasAvailableModels ? (
              <Alert severity="warning">
                No hay modelos instalados en Ollama. Corré&nbsp;
                <code>docker compose -f docker-compose.dev.yml exec ollama ollama pull deepseek-r1:1.5b</code>&nbsp; y
                volvé a actualizar.
              </Alert>
            ) : (
              <Stack spacing={2}>
                <TextField
                  select
                  fullWidth
                  label="Modelo"
                  value={selectedModel}
                  onChange={(e) => setDraftModel(e.target.value)}
                  disabled={isSaving || !isAdmin}
                  helperText={
                    !isAdmin
                      ? 'Solo un ADMIN puede cambiar el modelo.'
                      : `Modelos instalados en Ollama (${models.length}).`
                  }
                  sx={{ maxWidth: { xs: '100%', sm: 480 } }}
                >
                  {models.map((m) => (
                    <MenuItem key={m.name} value={m.name}>
                      {m.name}
                    </MenuItem>
                  ))}
                </TextField>

                {update.error && <Alert severity="error">{update.error}</Alert>}

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button
                    variant="contained"
                    onClick={handleSave}
                    disabled={isSaving || isUnchanged || !selectedModel || !isAdmin}
                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                  >
                    {isSaving ? 'Guardando…' : 'Guardar'}
                  </Button>
                  {!isUnchanged && !isSaving && (
                    <Button
                      variant="text"
                      onClick={() => setDraftModel(null)}
                      sx={{ width: { xs: '100%', sm: 'auto' } }}
                    >
                      Cancelar
                    </Button>
                  )}
                </Stack>

                {!isUnchanged && current.data && (
                  <Typography variant="caption" color="text.secondary">
                    Cambio: <strong>{current.data.model}</strong> → <strong>{selectedModel}</strong>
                  </Typography>
                )}
              </Stack>
            )}
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
};

export default OllamaSettingsPage;
