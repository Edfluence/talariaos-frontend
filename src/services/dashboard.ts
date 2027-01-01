import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const getDashboard = async (): Promise<TDashboard> => {
  const { data } = await apiAxiosInstance.get<TDashboard>('/dashboard');

  return data;
};

export const getAdminDashboard = async (): Promise<TAdminDashboard> => {
  const { data } = await apiAxiosInstance.get<TAdminDashboard>('/dashboard/admin');

  return data;
};

const dashboardService = { getDashboard, getAdminDashboard };

export default dashboardService;
