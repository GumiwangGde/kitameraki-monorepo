import axios, { AxiosError } from 'axios';
import { ApiError } from './errors';
import { msalInstance } from '../../authConfig'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:7071/api';

export const DEFAULT_ORG_ID =
  import.meta.env.VITE_DEFAULT_ORG_ID || 'd3b07384-d113-46c1-a9c1-236b28900a01';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ success?: boolean; error?: { code?: string; message?: string } }>) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    const statusCode = error.response?.status ?? 0;
    const backendError = error.response?.data?.error;
    const message =
      backendError?.message ||
      error.message ||
      'Terjadi kesalahan saat berkomunikasi dengan server.';
    const code = backendError?.code || (statusCode === 0 ? 'NETWORK_ERROR' : 'HTTP_ERROR');

    return Promise.reject(new ApiError(message, statusCode, code, error.response?.data));
  }
);

apiClient.interceptors.request.use(async (config) => {
  const account = msalInstance.getActiveAccount() ?? msalInstance.getAllAccounts()[0];
  if (!account) return config;

  const authResult = await msalInstance.acquireTokenSilent({
    scopes: [import.meta.env.VITE_API_SCOPE],
    account: account
  });
  config.headers.Authorization = (`Bearer ${authResult.accessToken}`);

  return config;
});
