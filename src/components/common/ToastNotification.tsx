import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { readQueuedToast, type ToastPayload } from './toast';

type ToastPhase = 'entering' | 'visible' | 'leaving';

const PHASE_CLASSES: Record<ToastPhase, string> = {
  entering: 'translate-x-10 opacity-0',
  visible: 'translate-x-0 opacity-100',
  leaving: 'translate-x-10 opacity-0',
};

export function ToastNotification() {
  const { pathname } = useLocation();
  const [toast, setToast] = useState<ToastPayload | null>(null);
  const [phase, setPhase] = useState<ToastPhase>('entering');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  const dismiss = () => {
    clearTimers();
    setPhase('leaving');
    timersRef.current.push(window.setTimeout(() => setToast(null), 550));
  };

  useEffect(() => {
    const queued = readQueuedToast();
    if (!queued) return;
    clearTimers();
    setToast(queued);
    setPhase('entering');
    const enterTimer = window.setTimeout(() => setPhase('visible'), 60);
    const leaveTimer = window.setTimeout(() => setPhase('leaving'), 4200);
    const removeTimer = window.setTimeout(() => setToast(null), 4750);
    timersRef.current = [enterTimer, leaveTimer, removeTimer];
    return clearTimers;
    // Run on every navigation so a toast queued before redirecting is shown on arrival.
  }, [pathname]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-24 right-4 z-[100] w-[calc(100vw-2rem)] max-w-sm transition-all duration-500 ease-out ${PHASE_CLASSES[phase]}`}
    >
      <div className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-900 shadow-lg">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{toast.title}</p>
          {toast.message && <p className="mt-0.5 text-xs">{toast.message}</p>}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss notification"
          className="shrink-0 rounded p-0.5 text-emerald-800 hover:bg-emerald-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
