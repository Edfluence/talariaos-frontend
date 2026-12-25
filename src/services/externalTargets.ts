import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const listTargets = async (
  clientId: string,
  params: TListExternalTargetsQuery
): Promise<TPaginatedExternalTargets> => {
  const { data } = await apiAxiosInstance.get<TPaginatedExternalTargets>(`/clients/${clientId}/external-targets`, {
    params
  });

  return data;
};

export const getTarget = async (clientId: string, id: string): Promise<TExternalTarget> => {
  const { data } = await apiAxiosInstance.get<TExternalTarget>(`/clients/${clientId}/external-targets/${id}`);

  return data;
};

export const createTarget = async (
  clientId: string,
  payload: TCreateExternalTargetPayload
): Promise<TExternalTarget> => {
  const { data } = await apiAxiosInstance.post<TExternalTarget>(`/clients/${clientId}/external-targets`, payload);

  return data;
};

export const updateTarget = async (
  clientId: string,
  id: string,
  payload: TUpdateExternalTargetPayload
): Promise<TExternalTarget> => {
  const { data } = await apiAxiosInstance.patch<TExternalTarget>(
    `/clients/${clientId}/external-targets/${id}`,
    payload
  );

  return data;
};

export const deleteTarget = async (clientId: string, id: string): Promise<void> => {
  await apiAxiosInstance.delete(`/clients/${clientId}/external-targets/${id}`);
};

const externalTargetsService = { listTargets, getTarget, createTarget, updateTarget, deleteTarget };

export default externalTargetsService;
