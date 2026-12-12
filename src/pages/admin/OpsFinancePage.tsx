import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, PoundSterling, RefreshCw } from 'lucide-react';
import {
  adminApi,
  downloadOpsReport,
  getAdminToken,
  type OpsFinanceData,
  type OpsReportKind,
} from '@/services/api/admin.api';
import { formatCurrencyGbp } from '@/utils/format';
import { formatDateDdMmYyyy } from '@/utils/date';
import { PageHead } from '@/components/common/PageHead';

const BOOKING_STATUS_CLASSES: Record<string, string> = {
  Confirmed: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  Pending: 'border-amber-200 bg-amber-50 text-amber-800',
  'Checked-In': 'border-[#C6A46A]/60 bg-[#F7F5EF] text-[#5B4632]',
  'Checked-Out': 'border-[#EAE0D0] bg-[#FAF6EE] text-[#5B4632]',
  Cancelled: 'border-red-200 bg-red-50 text-red-700',
};

const REPORTS: Array<{ kind: OpsReportKind; label: string; description: string }> = [
  { kind: 'bookings', label: 'Bookings CSV', description: 'All reservations with totals and payments' },
  { kind: 'maintenance', label: 'Maintenance CSV', description: 'Requests, priorities and assignees' },
  { kind: 'housekeeping', label: 'Housekeeping CSV', description: 'Tasks, rooms and readiness' },
  { kind: 'laundry', label: 'Laundry CSV', description: 'Linen records by stage' },
  { kind: 'inventory', label: 'Inventory CSV', description: 'Stock by item and location' },
];

export function OpsFinancePage() {
  const navigate = useNavigate();
  const [finance, setFinance] = useState<OpsFinanceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const [paidDrafts, setPaidDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [downloadingKind, setDownloadingKind] = useState<OpsReportKind | null>(null);

  const loadFinance = useCallback(async () => {
    const res = await adminApi.getOpsFinance();
    setFinance(res);
    setPaidDrafts(Object.fromEntries(res.bookings.map((b) => [b.id, String(b.paid_gbp ?? 0)])));
  }, []);

  useEffect(() => {
    if (!getAdminToken()) {
      navigate('/admin/operations', { replace: true });
      return;
    }
    let cancelled = false;
    adminApi
      .me()
      .then(async (res) => {
        const allowed = res.user.roles.some((r) => r.scope === 'operations' || r.scope === 'super');
        if (!allowed) {
          navigate('/admin/operations', { replace: true });
          return;
        }
        try {
          await loadFinance();
        } catch (err) {
          if (!cancelled) setError(err instanceof Error ? err.message : 'Unable to load finance data.');
        }
      })
      .catch(() => {
        if (!cancelled) navigate('/admin/operations', { replace: true });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [loadFinance, navigate]);

  const handleRecordPayment = async (bookingId: string) => {
    const amount = Number(paidDrafts[bookingId]);
    if (!Number.isFinite(amount) || amount < 0) {
      setBanner(null);
      setError('Enter a valid paid amount (£0 or more).');
      return;
    }
    setSavingId(bookingId);
    try {
      await adminApi.recordOpsPayment(bookingId, amount);
      setBanner(`Payment recorded for booking ${bookingId}: ${formatCurrencyGbp(amount)} paid.`);
      setError(null);
      await loadFinance();
    } catch (err) {
      setBanner(null);
      setError(err instanceof Error ? err.message : 'Failed to record payment.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDownload = async (kind: OpsReportKind) => {
    setDownloadingKind(kind);
    try {
      await downloadOpsReport(kind);
      setBanner(`Report downloaded: ${kind} CSV.`);
      setError(null);
    } catch (err) {
      setBanner(null);
      setError(err instanceof Error ? err.message : 'Report download failed.');
    } finally {
      setDownloadingKind(null);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#5B4632] sm:px-6 lg:px-8">
        <PageHead title="Finance — AUREVA" description="Booking revenue, payments and reports" />
        Loading finance…
      </div>
    );
  }

  if (!finance) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <PageHead title="Finance — AUREVA" description="Booking revenue, payments and reports" />
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error ?? 'Unable to load finance data.'}
        </div>
      </div>
    );
  }

  const { totals, byProperty, bySource, bookings } = finance;

  return (
    <div className="bg-[#FAF6EE] py-10">
      <PageHead title="Finance — AUREVA" description="Booking revenue, payments and reports" />
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE0D0] pb-5">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#9A5A17]">
              <PoundSterling className="h-4 w-4" aria-hidden="true" /> Finance
            </p>
            <h1 className="mt-1 font-editorial text-3xl text-[#241B13]">Finance &amp; Payments</h1>
            <p className="mt-1 text-xs text-[#5B4632]">
              Gross booked value excludes cancelled bookings. Record payments against each booking below.
            </p>
          </div>
          <button
            type="button"
            onClick={() => loadFinance().catch(() => {})}
            className="inline-flex items-center gap-2 rounded-xl border border-[#EAE0D0] bg-[#FFFFFF] px-3 py-2 text-xs font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
        </div>

        {banner && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
            {banner}
          </div>
        )}
        {error && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            {error}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Gross Booked', value: formatCurrencyGbp(totals.grossBookedGbp), sub: 'Excluding cancelled' },
            { label: 'Collected', value: formatCurrencyGbp(totals.collectedGbp), sub: 'Payments recorded' },
            {
              label: 'Outstanding',
              value: formatCurrencyGbp(totals.outstandingGbp),
              sub: 'Due on active bookings',
            },
            { label: 'Cancelled Bookings', value: String(totals.cancelledBookings), sub: 'Excluded from revenue' },
          ].map((card) => (
            <div key={card.label} className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
              <p className="text-xs uppercase tracking-wider text-[#9A5A17]">{card.label}</p>
              <p className="mt-2 font-editorial text-3xl text-[#241B13]">{card.value}</p>
              <p className="mt-1 text-xs text-[#5B4632]">{card.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6">
            <h2 className="font-editorial text-2xl text-[#241B13]">Revenue by Villa</h2>
            {byProperty.length === 0 ? (
              <p className="mt-4 text-xs text-[#5B4632]">No bookings recorded yet.</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#EAE0D0] text-[11px] uppercase tracking-wider text-[#5B4632]">
                      <th className="py-3 pr-4">Villa</th>
                      <th className="py-3 pr-4">Bookings</th>
                      <th className="py-3 pr-4">Revenue</th>
                      <th className="py-3">Collected</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE0D0]/60">
                    {byProperty.map((row) => (
                      <tr key={row.property_id} className="hover:bg-[#FAF6EE]/60">
                        <td className="py-3 pr-4 font-medium text-[#241B13]">{row.property_name}</td>
                        <td className="py-3 pr-4 text-[#5B4632]">{row.bookings}</td>
                        <td className="py-3 pr-4 font-medium whitespace-nowrap text-[#241B13]">
                          {formatCurrencyGbp(row.revenueGbp)}
                        </td>
                        <td className="py-3 whitespace-nowrap text-[#5B4632]">
                          {formatCurrencyGbp(row.collectedGbp)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6">
            <h2 className="font-editorial text-2xl text-[#241B13]">Revenue by Source</h2>
            {bySource.length === 0 ? (
              <p className="mt-4 text-xs text-[#5B4632]">No active bookings yet.</p>
            ) : (
              <div className="mt-4 space-y-3">
                {bySource.map((row) => (
                  <div key={row.source} className="flex items-center justify-between rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-[#241B13]">{row.source}</p>
                      <p className="text-xs text-[#5B4632]">{row.bookings} booking(s)</p>
                    </div>
                    <p className="font-editorial text-xl text-[#241B13]">{formatCurrencyGbp(row.revenueGbp)}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6">
          <h2 className="font-editorial text-2xl text-[#241B13]">Bookings &amp; Payments ({bookings.length})</h2>
          {bookings.length === 0 ? (
            <p className="mt-4 text-xs text-[#5B4632]">No bookings recorded yet.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE0D0] text-[11px] uppercase tracking-wider text-[#5B4632]">
                    <th className="py-3 pr-4">Booking</th>
                    <th className="py-3 pr-4">Guest · Villa</th>
                    <th className="py-3 pr-4">Dates</th>
                    <th className="py-3 pr-4">Total</th>
                    <th className="py-3 pr-4">Paid (£) · Outstanding</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE0D0]/60">
                  {bookings.map((b) => {
                    const draftPaid = Number(paidDrafts[b.id] ?? b.paid_gbp ?? 0);
                    const outstanding = Math.max(0, Number(b.total_gbp || 0) - (Number.isFinite(draftPaid) ? draftPaid : 0));
                    return (
                      <tr key={b.id} className={`hover:bg-[#FAF6EE]/60 ${b.status === 'Cancelled' ? 'opacity-60' : ''}`}>
                        <td className="py-3 pr-4 font-mono text-xs text-[#5B4632]">{b.id}</td>
                        <td className="py-3 pr-4">
                          <p className="font-medium text-[#241B13]">{b.guest_name}</p>
                          <p className="text-xs text-[#5B4632]">
                            {b.property_name} · {b.source}
                          </p>
                        </td>
                        <td className="whitespace-nowrap py-3 pr-4 text-[#5B4632]">
                          {formatDateDdMmYyyy(b.check_in)} ({b.check_in_time || '15:00'}) → {formatDateDdMmYyyy(b.check_out)} ({b.check_out_time || '11:00'})
                        </td>
                        <td className="whitespace-nowrap py-3 pr-4 font-medium text-[#241B13]">
                          {formatCurrencyGbp(b.total_gbp)}
                        </td>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min={0}
                              step="any"
                              value={paidDrafts[b.id] ?? String(b.paid_gbp ?? 0)}
                              onChange={(e) => setPaidDrafts((d) => ({ ...d, [b.id]: e.target.value }))}
                              aria-label={`Paid amount for booking ${b.id}`}
                              className="w-24 rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-2 py-1.5 text-xs text-[#241B13]"
                            />
                            <button
                              type="button"
                              disabled={savingId === b.id}
                              onClick={() => handleRecordPayment(b.id)}
                              className="whitespace-nowrap rounded-lg bg-[#241B13] px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-[#F4D9A0] disabled:opacity-50"
                            >
                              {savingId === b.id ? 'Saving…' : 'Record'}
                            </button>
                          </div>
                          <p className="mt-1 text-[11px] text-[#5B4632]">
                            Outstanding: {formatCurrencyGbp(outstanding)}
                          </p>
                        </td>
                        <td className="py-3">
                          <span
                            className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                              BOOKING_STATUS_CLASSES[b.status] ?? 'border-[#EAE0D0] bg-[#FAF6EE] text-[#5B4632]'
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section id="reports" className="scroll-mt-28 rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6">
          <h2 className="font-editorial text-2xl text-[#241B13]">Reports</h2>
          <p className="mt-1 text-xs text-[#5B4632]">Download operational data as CSV spreadsheets.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {REPORTS.map((report) => (
              <button
                key={report.kind}
                type="button"
                disabled={downloadingKind === report.kind}
                onClick={() => handleDownload(report.kind)}
                className="flex items-start gap-2.5 rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-4 py-3 text-left transition-colors hover:border-[#C8792C]/60 disabled:opacity-50"
              >
                <Download className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5A17]" aria-hidden="true" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#241B13]">
                    {downloadingKind === report.kind ? 'Preparing…' : report.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#5B4632]">{report.description}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
