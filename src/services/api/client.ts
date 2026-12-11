import axios, { AxiosError, type AxiosInstance } from 'axios';

export interface ApiError {
  status: number;
  message: string;
  code?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

/**
 * Centralised Axios instance for AUREVA backend communication.
 * Authentication uses Bearer tokens returned by the API (stored client-side
 * for the guest session), not cookies — so credentials are NOT sent. Sending
 * them would make browsers reject the API's `Access-Control-Allow-Origin: *`
 * responses and every request would fail with a network error.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; error?: string; code?: string }>) => {
    const normalized: ApiError = {
      status: error.response?.status ?? 0,
      message:
        error.response?.data?.message ||
        error.response?.data?.error ||
        (error.code === 'ECONNABORTED'
          ? 'The request timed out. Please try again.'
          : 'Unable to reach the AUREVA service at this moment.'),
      code: error.response?.data?.code ?? error.code,
    };

    return Promise.reject(normalized);
  }
);
