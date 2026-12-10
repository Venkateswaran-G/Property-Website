import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Building2, ClipboardCheck, LogOut, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import { adminApi, getAdminToken, setAdminToken, type AdminUser } from '@/services/api/admin.api';
import { loadCaretakerProfiles, type CaretakerProfile } from '@/data/caretakerData';
import { formatCurrencyGbp } from '@/utils/format';
import { PageHead } from '@/components/common/PageHead';
import { Badge } from '@/components/ui/Badge';

type SuperTab = 'properties' | 'staff' | 'alerts' | 'audit';

export function SuperAdminPage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [email, setEmail] = useState('super@aureva.co.uk');
  const [password, setPassword] = useState('SuperAdmin123!');
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Awaited<ReturnType<typeof adminApi.getSuperDashboard>> | null>(null);
  const [caretakers, setCaretakers] = useState<CaretakerProfile[]>(() => loadCaretakerProfiles());
  const [tab, setTab] = useState<SuperTab>('properties');
  const [propSearch, setPropSearch] = useState('');

  const filteredProperties = useMemo(() => {
    if (!data) return [];
    const q = propSearch.trim().toLowerCase();
    if (!q) return data.properties;
    return data.properties.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        (p.manager_name?.toLowerCase().includes(q) ?? false)
    );
  }, [data, propSearch]);

  useEffect(() => {
    const sync = () => setCaretakers(loadCaretakerProfiles());
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, []);

  const loadSuper = useCallback(async () => {
    setError(null);
    const res = await adminApi.getSuperDashboard();
    setData(res);
  }, []);

  useEffect(() => {
    if (!getAdminToken()) return;
    adminApi
      .me()
      .then((res) => {
        setUser(res.user);
        return loadSuper();
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Access denied');
      });
  }, [loadSuper]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await adminApi.login(email, password);
      setAdminToken(res.token);
      setUser(res.user);
      await loadSuper();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  if (!user || !data) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#FAF6EE] px-4 py-12">
        <PageHead title="Super Admin Sign In" description="AUREVA Executive Control" />
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-8 shadow-[0_18px_45px_-12px_rgba(36,27,19,0.18)]"
        >
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8792C]">
            AUREVA Executive Portal
          </p>
          <h1 className="mt-2 font-editorial text-3xl text-[#241B13]">Super Admin</h1>
          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-800">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          <div className="mt-6 space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2.5 text-sm"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2.5 text-sm"
              required
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#241B13] py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F4D9A0]"
            >
              Enter Super Admin Console
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6EE] py-10">
      <PageHead title="Super Admin" description="AUREVA Business & Operations Control" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE0D0] pb-5">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8792C]">
              Super Admin · {user.full_name}
            </p>
            <h1 className="mt-1 font-editorial text-3xl text-[#241B13]">
              Executive Business &amp; Operations Control
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              setAdminToken(null);
              setUser(null);
              setData(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#EAE0D0] bg-[#FFFFFF] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#5B4632]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
            <p className="text-xs uppercase tracking-wider text-[#C8792C]">Total Residences</p>
            <p className="mt-2 font-editorial text-3xl text-[#241B13]">{data.kpis.totalProperties}</p>
          </div>
          <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
            <p className="text-xs uppercase tracking-wider text-[#C8792C]">Unresolved Ops Alerts</p>
            <p className="mt-2 font-editorial text-3xl text-[#241B13]">{data.kpis.unresolvedAlerts}</p>
          </div>
          <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
            <p className="text-xs uppercase tracking-wider text-[#C8792C]">Authorised Staff</p>
            <p className="mt-2 font-editorial text-3xl text-[#241B13]">{data.kpis.staffCount}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'properties', label: `Properties (${data.properties.length})`, icon: Building2 },
              { id: 'staff', label: 'Staff & Checklists', icon: ClipboardCheck },
              { id: 'alerts', label: `Ops Alerts (${data.kpis.unresolvedAlerts})`, icon: AlertTriangle },
              { id: 'audit', label: 'Audit Logs', icon: ShieldCheck },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
                  tab === t.id
                    ? 'bg-[#5B4632] text-[#FAF6EE] shadow-sm'
                    : 'bg-[#FFFFFF] text-[#5B4632] hover:bg-[#EFE7D8]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {tab === 'properties' && (
          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D0] pb-4 sm:flex-row sm:items-center">
              <h2 className="font-editorial text-2xl text-[#241B13]">
                18 UK Villas — Status
              </h2>
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5B4632]" />
                <input
                  type="text"
                  value={propSearch}
                  onChange={(e) => setPropSearch(e.target.value)}
                  placeholder="Search villa, region, manager..."
                  className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] py-2 pr-3 pl-9 text-xs text-[#241B13]"
                />
              </div>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE0D0] text-[11px] uppercase tracking-wider text-[#5B4632]">
                    <th className="py-3 pr-4">Property</th>
                    <th className="py-3 pr-4">Region</th>
                    <th className="py-3 pr-4">Assigned Caretaker</th>
                    <th className="py-3 pr-4">Caretaker Commission</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE0D0]/60">
                  {filteredProperties.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF6EE]/60">
                      <td className="py-3 pr-4 font-medium text-[#241B13]">{p.name}</td>
                      <td className="py-3 pr-4 text-[#5B4632]">{p.region}</td>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#241B13]">{p.manager_name || 'Arthur Pendelton'}</p>
                        <p className="text-xs text-[#5B4632]">{p.manager_email || 'ops@aureva.co.uk'}</p>
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#5B4632]">
                        <span className="font-semibold text-[#C8792C]">
                          {formatCurrencyGbp(Math.round(p.nightly_rate_gbp * 0.045))}
                        </span>{' '}
                        (4.5%)
                      </td>
                      <td className="py-3">
                        <Badge tone={p.status === 'Available' ? 'gold' : 'charcoal'}>{p.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {tab === 'staff' && (
          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
            <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl text-[#241B13]">
              Staff Work Progress &amp; Live Checklists
            </h2>
            <button
              type="button"
              onClick={() => setCaretakers(loadCaretakerProfiles())}
              className="rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
            >
              Refresh Progress
            </button>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {caretakers.flatMap((person) =>
              person.assignedVillas.map((villa) => {
                const doneCount = villa.checklist.filter((c) => c.done).length;
                const totalCount = villa.checklist.length;
                const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
                const pendingItems = villa.checklist.filter((c) => !c.done);
                return (
                  <div
                    key={`${person.id}-${villa.id}`}
                    className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-[#241B13]">{villa.name}</p>
                        <p className="text-xs text-[#5B4632]">
                          Assigned: <strong>{person.name}</strong> ({person.id}) · On-time: {villa.onTimeRatePct}% · Commission: {formatCurrencyGbp(villa.earnedCommissionGbp)}
                        </p>
                      </div>
                      <Badge tone={pct === 100 ? 'gold' : 'charcoal'}>
                        {doneCount} / {totalCount} ({pct}%)
                      </Badge>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EAE0D0]">
                      <div
                        className="h-full rounded-full bg-[#C8792C] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="mt-3 space-y-1 text-xs">
                      {villa.checklist.map((c) => (
                        <div key={c.id} className="flex items-center justify-between gap-2">
                          <span className={c.done ? 'text-emerald-800 font-medium' : 'text-[#5B4632]'}>
                            {c.done ? '✓' : '○'} {c.task}
                          </span>
                          <span className="shrink-0 text-[11px] text-[#5B4632]">{c.time}</span>
                        </div>
                      ))}
                    </div>
                    {pendingItems.length > 0 && (
                      <p className="mt-2 text-[11px] font-medium text-red-700">
                        {pendingItems.length} task(s) pending completion
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="mt-8 border-t border-[#EAE0D0] pt-6">
            <h3 className="font-editorial text-2xl text-[#241B13]">
              Laundry Dispatch &amp; Return Schedule (All Villas)
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {caretakers.flatMap((person) =>
                person.assignedVillas.flatMap((villa) =>
                  villa.stock
                    .filter((s) => s.category === 'Clothes & Linen' && (s.inLaundry ?? 0) > 0)
                    .map((s) => (
                      <div
                        key={`super-lnd-${person.id}-${villa.id}-${s.id}`}
                        className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4"
                      >
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                          {villa.name} · {person.name} ({person.id})
                        </p>
                        <p className="mt-1 font-medium text-[#241B13]">
                          {s.name} — <span className="text-[#C8792C]">{s.inLaundry} {s.unit}</span>
                        </p>
                        <p className="mt-1 text-xs text-[#5B4632]">
                          Sent to Laundry: <strong>{s.laundrySentTime ?? '09:00 AM'}</strong>
                        </p>
                        <p className="mt-0.5 text-xs text-emerald-800">
                          Expected Return: <strong>{s.laundryReturnEta ?? '1 day'}</strong>
                        </p>
                      </div>
                    ))
                )
              )}
            </div>
          </div>
        </section>
        )}

        {tab === 'alerts' && (
          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
            <h2 className="font-editorial text-2xl text-[#241B13]">Operational Alerts Across All Villas</h2>
            <div className="mt-4 space-y-3">
              {data.alerts.map((a) => (
                <div
                  key={a.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={a.priority === 'CRITICAL' || a.priority === 'URGENT' ? 'gold' : 'charcoal'}>
                        {a.priority}
                      </Badge>
                      <span className="text-xs font-semibold text-[#241B13]">
                        Villa: {a.property_name}{a.room_name ? ` · ${a.room_name}` : ''}
                      </span>
                      <span className="rounded-md bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-medium text-[#C8792C] border border-[#EAE0D0]">
                        Product / Area: {a.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#241B13]">
                      Problem: {a.description}
                      {a.shortage_or_fault ? ` (${a.shortage_or_fault})` : ''}
                    </p>
                    {a.assigned_name && (
                      <p className="mt-0.5 text-xs text-[#5B4632]">
                        Assigned to: <strong>{a.assigned_name}</strong>
                      </p>
                    )}
                  </div>
                  <select
                    value={a.status}
                    onChange={async (e) => {
                      await adminApi.updateAlertStatus(a.id, e.target.value);
                      await loadSuper();
                    }}
                    aria-label={`Status for alert ${a.description}`}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium uppercase tracking-wider focus:outline-none ${
                      a.status === 'Resolved'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : a.status === 'Acknowledged' || a.status === 'In Progress'
                          ? 'border-amber-200 bg-amber-50 text-amber-900'
                          : 'border-red-200 bg-red-50 text-red-900'
                    }`}
                  >
                    <option value="Open">Action Required</option>
                    <option value="Acknowledged">Acknowledged</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 'audit' && (
        <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
          <div className="flex items-center justify-between border-b border-[#EAE0D0] pb-4">
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C8792C]">
                Security &amp; Compliance
              </p>
              <h2 className="mt-0.5 font-editorial text-2xl text-[#241B13]">Recent Audit Logs</h2>
            </div>
            <span className="rounded-full bg-[#FAF6EE] px-3 py-1 text-xs font-medium text-[#5B4632]">
              {data.auditLogs.length} events
            </span>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#EAE0D0] text-[10px] font-medium tracking-[0.14em] uppercase text-[#5B4632]">
                  <th className="py-2.5 pr-4">Action</th>
                  <th className="py-2.5 pr-4">Details</th>
                  <th className="py-2.5 pr-4">User</th>
                  <th className="py-2.5 text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE0D0]/60">
                {data.auditLogs.map((l) => {
                  const isDenied = l.action === 'ACCESS_DENIED';
                  const isAuth = l.action === 'LOGIN' || l.action === 'LOGOUT';
                  const pillClass = isDenied
                    ? 'bg-red-50 text-red-800 border-red-200'
                    : isAuth
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-[#FAF6EE] text-[#5B4632] border-[#EAE0D0]';
                  return (
                    <tr key={l.id} className="transition-colors hover:bg-[#FAF6EE]/60">
                      <td className="py-3 pr-4">
                        <span className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${pillClass}`}>
                          {l.action}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-sm text-[#241B13]">{l.details}</td>
                      <td className="py-3 pr-4 font-medium text-[#5B4632]">{l.full_name || 'System'}</td>
                      <td className="py-3 text-right font-mono text-[11px] text-[#5B4632]">{l.created_at}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-8 border-t border-[#EAE0D0] pt-6">
            <h3 className="font-editorial text-2xl text-[#241B13]">
              Laundry Dispatch &amp; Return Schedule (All Villas)
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {caretakers.flatMap((person) =>
                person.assignedVillas.flatMap((villa) =>
                  villa.stock
                    .filter((s) => s.category === 'Clothes & Linen' && (s.inLaundry ?? 0) > 0)
                    .map((s) => (
                      <div
                        key={`super-lnd-${person.id}-${villa.id}-${s.id}`}
                        className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4"
                      >
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                          {villa.name} · {person.name} ({person.id})
                        </p>
                        <p className="mt-1 font-medium text-[#241B13]">
                          {s.name} — <span className="text-[#C8792C]">{s.inLaundry} {s.unit}</span>
                        </p>
                        <p className="mt-1 text-xs text-[#5B4632]">
                          Sent to Laundry: <strong>{s.laundrySentTime ?? '09:00 AM'}</strong>
                        </p>
                        <p className="mt-0.5 text-xs text-emerald-800">
                          Expected Return: <strong>{s.laundryReturnEta ?? '1 day'}</strong>
                        </p>
                      </div>
                    ))
                )
              )}
            </div>
          </div>
        </section>
        )}
      </div>
    </div>
  );
}
