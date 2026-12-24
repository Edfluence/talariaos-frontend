import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const listClients = async (params: TListClientsQuery): Promise<TPaginatedClients> => {
  const { data } = await apiAxiosInstance.get<TPaginatedClients>('/clients', { params });

  return data;
};

export const getClient = async (id: string): Promise<TClientDetail> => {
  const { data } = await apiAxiosInstance.get<TClientDetail>(`/clients/${id}`);

  return data;
};

export const createClient = async (payload: TCreateClientPayload): Promise<TClientDetail> => {
  const { data } = await apiAxiosInstance.post<TClientDetail>('/clients', payload);

  return data;
};

export const updateClient = async (id: string, payload: TUpdateClientPayload): Promise<TClientDetail> => {
  const { data } = await apiAxiosInstance.patch<TClientDetail>(`/clients/${id}`, payload);

  return data;
};

const clientsService = { listClients, getClient, createClient, updateClient };

export default clientsService;
