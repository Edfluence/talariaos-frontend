import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const listClients = async (params: TListClientsQuery): Promise<TPaginatedClients> => {
  const { data } = await apiAxiosInstance.get<TPaginatedClients>('/clients', { params });

  return data;
};

const clientsService = { listClients };

export default clientsService;
