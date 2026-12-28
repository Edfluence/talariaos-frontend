import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const getDashboard = async (): Promise<TDashboard> => {
  const { data } = await apiAxiosInstance.get<TDashboard>('/dashboard');

  return data;
};

const dashboardService = { getDashboard };

export default dashboardService;
