import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

import { logoutAction, refreshSuccessAction } from '@/redux/auth/login/slice';

import { getDispatch } from './storeInjector';
import { tokenProvider } from './tokenProvider';

const BASE_URL = import.meta.env.VITE_API_URL;

// Endpoints that must NEVER trigger the refresh-and-retry flow:
//   - /auth/login: 401 means bad credentials, not an expired token
//   - /auth/refresh: 401 means the refresh token itself is expired (no retry)
//   - /auth/magic-link/*: 400/401 means invalid/consumed token, refresh won't help
//   - /public/*: unauthenticated by design
const REFRESH_EXCLUSIONS = ['/auth/login', '/auth/refresh', '/auth/magic-link', '/public/'];

const apiAxiosInstance = axios.create({ baseURL: BASE_URL });

// -- Request interceptor: attach Bearer token ---------------------------------
apiAxiosInstance.interceptors.request.use(
  (config) => {
    const token = tokenProvider.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// -- Response interceptor: refresh on 401 and retry once ----------------------
apiAxiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;

    if (!originalRequest) return Promise.reject(error);
    if (error.response?.status !== 401) return Promise.reject(error);
    if (originalRequest._retry) return Promise.reject(error);

    if (originalRequest.url && REFRESH_EXCLUSIONS.some((p) => originalRequest.url!.includes(p))) {
      return Promise.reject(error);
    }

    const refreshToken = tokenProvider.getRefreshToken();

    if (!refreshToken) {
      // No refresh token available — treat as session expired.
      getDispatch()?.(logoutAction());

      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // Bare axios.post (not the instance) to bypass interceptors and avoid recursion.
      const { data } = await axios.post<TRefreshResponse>(`${BASE_URL}/auth/refresh`, { refreshToken });

      // Dispatch refreshSuccessAction. The store subscriber (set up in main.tsx)
      // will sync the new tokens into tokenProvider synchronously before we
      // proceed with the retry.
      getDispatch()?.(refreshSuccessAction({ accessToken: data.accessToken, refreshToken: data.refreshToken }));

      // Retry the original request with the fresh token. The request
      // interceptor will overwrite the Authorization header from tokenProvider,
      // so this assignment is defensive-but-redundant.
      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;

      return apiAxiosInstance(originalRequest);
    } catch (refreshError) {
      // Refresh itself failed — session is dead, force logout.
      getDispatch()?.(logoutAction());

      return Promise.reject(refreshError);
    }
  }
);

export default apiAxiosInstance;
