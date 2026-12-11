import { apiClient } from './client';
import type { AuthResponse, LoginPayload, RegisterPayload } from '@/types/auth';

/** Shape returned by the AUREVA server login endpoint (`/api/auth/login`). */
export interface GuestSessionUser {
  id: string;
  email: string;
  full_name: string;
  department?: string;
}

export interface GuestSession {
  token: string;
  user: GuestSessionUser;
}

const GUEST_TOKEN_KEY = 'aureva_guest_token';
const GUEST_USER_KEY = 'aureva_guest_user';

export function getGuestSession(): GuestSession | null {
  try {
    const token = localStorage.getItem(GUEST_TOKEN_KEY);
    const rawUser = localStorage.getItem(GUEST_USER_KEY);
    if (!token || !rawUser) return null;
    return { token, user: JSON.parse(rawUser) as GuestSessionUser };
  } catch {
    return null;
  }
}

function notifyGuestSessionChanged() {
  try {
    window.dispatchEvent(new Event('aureva-guest-session-changed'));
  } catch {
    // ignore (non-browser environment)
  }
}

export function setGuestSession(session: GuestSession) {
  try {
    localStorage.setItem(GUEST_TOKEN_KEY, session.token);
    localStorage.setItem(GUEST_USER_KEY, JSON.stringify(session.user));
  } catch {
    // ignore storage errors
  }
  notifyGuestSessionChanged();
}

export function clearGuestSession() {
  try {
    localStorage.removeItem(GUEST_TOKEN_KEY);
    localStorage.removeItem(GUEST_USER_KEY);
  } catch {
    // ignore storage errors
  }
  notifyGuestSessionChanged();
}

export function isGuestSignedIn(): boolean {
  return Boolean(getGuestSession()?.token);
}

export const authApi = {
  login: async (payload: LoginPayload): Promise<GuestSession> => {
    const response = await apiClient.post<GuestSession>('/auth/login', payload);
    return response.data;
  },

  register: async (payload: RegisterPayload): Promise<GuestSession> => {
    const response = await apiClient.post<GuestSession>('/auth/register', payload);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },

  me: async (): Promise<AuthResponse> => {
    const response = await apiClient.get<AuthResponse>('/auth/me');
    return response.data;
  },
};
