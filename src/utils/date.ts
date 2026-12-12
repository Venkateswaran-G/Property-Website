/** Format an ISO date (YYYY-MM-DD…) as DD/MM/YYYY. Falls back to '—' for empty values. */
export function formatDateDdMmYyyy(value?: string | null): string {
  if (!value) return '—';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : value;
}

/** Today's local date as DD/MM/YYYY. */
export function todayDdMmYyyy(): string {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${dd}/${mm}/${now.getFullYear()}`;
}

/** Format an ISO datetime as DD/MM/YYYY HH:MM. Falls back to '—' for empty values. */
export function formatDateTimeDdMmYyyy(value?: string | null): string {
  if (!value) return '—';
  const match = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/.exec(value);
  if (match) return `${match[3]}/${match[2]}/${match[1]} ${match[4]}:${match[5]}`;
  return formatDateDdMmYyyy(value);
}
