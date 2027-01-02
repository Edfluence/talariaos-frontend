import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const getOllamaSettings = async (): Promise<TOllamaSettings> => {
  const { data } = await apiAxiosInstance.get<TOllamaSettings>('/settings/ollama');

  return data;
};

export const updateOllamaSettings = async (payload: TUpdateOllamaSettings): Promise<TOllamaSettings> => {
  const { data } = await apiAxiosInstance.patch<TOllamaSettings>('/settings/ollama', payload);

  return data;
};

export const getAvailableOllamaModels = async (): Promise<TOllamaAvailableModels> => {
  const { data } = await apiAxiosInstance.get<TOllamaAvailableModels>('/settings/ollama/models');

  return data;
};

const settingsService = { getOllamaSettings, updateOllamaSettings, getAvailableOllamaModels };

export default settingsService;
