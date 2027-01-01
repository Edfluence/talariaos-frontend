import axios from 'axios';

import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

const BASE_URL = import.meta.env.VITE_API_URL;

export const login = async (email: string, password: string): Promise<TLoginResponse> => {
  const { data } = await apiAxiosInstance.post<TLoginResponse>('/auth/login', { email, password });

  return data;
};

export const refresh = async (refreshToken: string): Promise<TRefreshResponse> => {
  const { data } = await axios.post<TRefreshResponse>(`${BASE_URL}/auth/refresh`, { refreshToken });

  return data;
};

export const getMe = async (): Promise<TProfileResponse> => {
  const { data } = await apiAxiosInstance.get<TProfileResponse>('/auth/me');

  return data;
};

export const requestMagicLink = async (email: string): Promise<TMagicLinkRequestResponse> => {
  const { data } = await apiAxiosInstance.post<TMagicLinkRequestResponse>('/auth/magic-link/request', {
    email
  });

  return data;
};

export const consumeMagicLink = async (token: string): Promise<TLoginResponse> => {
  const { data } = await apiAxiosInstance.get<TLoginResponse>('/auth/magic-link/consume', {
    params: { token }
  });

  return data;
};

const authService = { login, refresh, getMe, requestMagicLink, consumeMagicLink };

export default authService;
