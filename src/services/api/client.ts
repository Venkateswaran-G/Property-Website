import axios, { AxiosError, type AxiosInstance } from 'axios';

export interface ApiError {
  status: number;
  message: string;
  code?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

/**
 * Centralised Axios instance for AUREVA backend communication.
 * Uses `withCredentials: true` so authentication relies on secure HTTP-only
 * session cookies managed by the backend rather than localStorage tokens.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; code?: string }>) => {
    const normalized: ApiError = {
      status: error.response?.status ?? 0,
      message:
        error.response?.data?.message ||
        (error.code === 'ECONNABORTED'
          ? 'The request timed out. Please try again.'
          : 'Unable to reach the AUREVA service at this moment.'),
      code: error.response?.data?.code ?? error.code,
    };

    return Promise.reject(normalized);
  }
);
