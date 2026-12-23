import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

const login = async (email: string, password: string): Promise<TLoginResponse> => {
  const response = await apiAxiosInstance.post('/login', { email, password });

  return response.data;
};

export default {
  login
};
