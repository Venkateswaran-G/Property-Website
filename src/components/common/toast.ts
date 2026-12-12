const TOAST_STORAGE_KEY = 'aureva_pending_toast';

export interface ToastPayload {
  title: string;
  message?: string;
}

/** Queue a toast to be shown on the next page (survives route navigation). */
export function queueToastNotification(toast: ToastPayload) {
  try {
    sessionStorage.setItem(TOAST_STORAGE_KEY, JSON.stringify(toast));
  } catch {
    // ignore storage errors
  }
}

export function readQueuedToast(): ToastPayload | null {
  try {
    const raw = sessionStorage.getItem(TOAST_STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(TOAST_STORAGE_KEY);
    const parsed = JSON.parse(raw) as ToastPayload;
    return parsed && typeof parsed.title === 'string' ? parsed : null;
  } catch {
    return null;
  }
}
