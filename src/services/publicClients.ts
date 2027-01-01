import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const getPublicClient = async (slug: string): Promise<TPublicClient> => {
  const { data } = await apiAxiosInstance.get<TPublicClient>(`/public/clients/${slug}`);

  return data;
};

const publicClientsService = { getPublicClient };

export default publicClientsService;
