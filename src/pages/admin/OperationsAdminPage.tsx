import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckSquare,
  Home,
  LogOut,
  PackageCheck,
  ShoppingCart,
  Sparkles,
  Square,
} from 'lucide-react';
import { adminApi, getAdminToken, setAdminToken, type AdminUser } from '@/services/api/admin.api';
import { loadCaretakerProfiles, saveCaretakerProfiles, type CaretakerProfile } from '@/data/caretakerData';
import { PageHead } from '@/components/common/PageHead';
import { Badge } from '@/components/ui/Badge';

type OpsTab = 'my-villa' | 'alerts';

export function OperationsAdminPage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [email, setEmail] = useState('ops@aureva.co.uk');
  const [password, setPassword] = useState('Operations123!');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<OpsTab>('my-villa');
  const [villaProfile, setVillaProfile] = useState<CaretakerProfile>(() => loadCaretakerProfiles()[0]!);
  const [selectedVillaId, setSelectedVillaId] = useState<string>(
    () => loadCaretakerProfiles()[0]!.assignedVillas[0]!.id
  );
  const [buyRequests, setBuyRequests] = useState<string[]>([]);
  const [cleanerIssued, setCleanerIssued] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<Awaited<ReturnType<typeof adminApi.getOpsAlerts>>['alerts']>([]);
  const [actionBanner, setActionBanner] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    const al = await adminApi.getOpsAlerts();
    setAlerts(al.alerts);
  }, []);

  useEffect(() => {
    if (!getAdminToken()) return;
    adminApi
      .me()
      .then((res) => {
        setUser(res.user);
        return loadAll();
      })
      .catch(() => setAdminToken(null));
  }, [loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoading(true);
    try {
      const res = await adminApi.login(email, password);
      setAdminToken(res.token);
      setUser(res.user);
      await loadAll();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#FAF6EE] px-4 py-12">
        <PageHead title="Operations Admin Sign In" description="AUREVA Villa Operations Console" />
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-8 shadow-[0_18px_45px_-12px_rgba(36,27,19,0.18)]"
        >
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8792C]">
            AUREVA Operations Portal
          </p>
          <h1 className="mt-2 font-editorial text-3xl text-[#241B13]">Operations Admin</h1>
          <p className="mt-2 text-xs text-[#5B4632]">
            Sign in with Operations Manager, Inventory, Housekeeping, or Maintenance credentials.
          </p>
          {authError && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-800">{authError}</p>
          )}
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#5B4632]">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2.5 text-sm text-[#241B13]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#5B4632]">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2.5 text-sm text-[#241B13]"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#241B13] py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F4D9A0] hover:bg-[#5B4632]"
            >
              {loading ? 'Signing In...' : 'Enter Operations Console'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6EE] py-10">
      <PageHead title="Operations Admin" description="AUREVA Physical Villa Operations" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE0D0] pb-5">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8792C]">
              Operations Admin · {user.full_name} ({user.roles.map((r) => r.name).join(', ')})
            </p>
            <h1 className="mt-1 font-editorial text-3xl text-[#241B13]">
              Villa Operations &amp; Inventory Engine
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              setAdminToken(null);
              setUser(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#EAE0D0] bg-[#FFFFFF] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>

        {actionBanner && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
            {actionBanner}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { id: 'my-villa', label: 'My Villa Operations', icon: Home },
              { id: 'alerts', label: `Alerts (${alerts.filter((a) => a.status !== 'Resolved').length})`, icon: AlertTriangle },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium uppercase tracking-wider ${tab === t.id ? 'bg-[#5B4632] text-[#FAF6EE]' : 'bg-[#FFFFFF] text-[#5B4632]'
                  }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {tab === 'my-villa' && (() => {
          const activeVilla =
            villaProfile.assignedVillas.find((v) => v.id === selectedVillaId) ??
            villaProfile.assignedVillas[0]!;
          const needToBuy = activeVilla.stock.filter((s) => s.available < s.required);
          return (
            <div className="mt-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#C8792C]">
                    Assigned Villa Workspace
                  </p>
                  <h2 className="font-editorial text-2xl text-[#241B13]">{activeVilla.name}</h2>
                  <p className="text-xs text-[#5B4632]">{activeVilla.location}</p>
                </div>
                {villaProfile.assignedVillas.length > 1 && (
                  <select
                    value={selectedVillaId}
                    onChange={(e) => setSelectedVillaId(e.target.value)}
                    className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2 text-xs font-medium text-[#241B13]"
                  >
                    {villaProfile.assignedVillas.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} ({v.id})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
                  <div className="flex items-center justify-between text-[#C8792C]">
                    <span className="text-xs uppercase tracking-wider">Checklist Progress</span>
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <p className="mt-2 font-editorial text-3xl text-[#241B13]">
                    {activeVilla.checklist.filter((c) => c.done).length} / {activeVilla.checklist.length}
                  </p>
                  <p className="mt-1 text-xs text-[#5B4632]">Daily tasks completed</p>
                </div>
                <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
                  <div className="flex items-center justify-between text-[#C8792C]">
                    <span className="text-xs uppercase tracking-wider">Products To Buy</span>
                    <ShoppingCart className="h-4 w-4" />
                  </div>
                  <p className="mt-2 font-editorial text-3xl text-[#241B13]">{needToBuy.length}</p>
                  <p className="mt-1 text-xs text-[#5B4632]">Below required level</p>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 lg:col-span-5">
                  <h3 className="font-editorial text-2xl text-[#241B13]">Daily &amp; Turnover Checklist</h3>
                  <div className="mt-4 space-y-3">
                    {activeVilla.checklist.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setVillaProfile((prev) => {
                            const updated: CaretakerProfile = {
                              ...prev,
                              assignedVillas: prev.assignedVillas.map((v) =>
                                v.id !== activeVilla.id
                                  ? v
                                  : {
                                    ...v,
                                    checklist: v.checklist.map((c) =>
                                      c.id === item.id
                                        ? {
                                          ...c,
                                          done: !c.done,
                                          time: !c.done
                                            ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                            : 'Pending',
                                        }
                                        : c
                                    ),
                                  }
                              ),
                            };
                            const all = loadCaretakerProfiles().map((p) => (p.id === updated.id ? updated : p));
                            saveCaretakerProfiles(all);
                            return updated;
                          })
                        }
                        className="flex w-full items-start justify-between gap-3 rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-3.5 text-left"
                      >
                        <div className="flex items-start gap-2.5">
                          {item.done ? (
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                          ) : (
                            <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#5B4632]" />
                          )}
                          <span className={`text-sm ${item.done ? 'text-emerald-900 font-medium' : 'text-[#241B13]'}`}>
                            {item.task}
                          </span>
                        </div>
                        <span className="shrink-0 text-[11px] text-[#5B4632]">{item.time}</span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 lg:col-span-7">
                  <h3 className="font-editorial text-2xl text-[#241B13]">
                    Clothes, Amenities &amp; Cleaning Stock
                  </h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#EAE0D0] text-[11px] uppercase tracking-wider text-[#5B4632]">
                          <th className="py-2.5 pr-3">Product</th>
                          <th className="py-2.5 pr-3">Available</th>
                          <th className="py-2.5 pr-3">Required</th>
                          <th className="py-2.5 pr-3">Backup</th>
                          <th className="py-2.5 pr-3">To Buy</th>
                          <th className="py-2.5">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAE0D0]/60">
                        {activeVilla.stock.map((s) => {
                          const shortage = Math.max(0, s.required - s.available);
                          const requested = buyRequests.includes(s.id);
                          const issued = cleanerIssued.includes(s.id);
                          return (
                            <tr key={s.id}>
                              <td className="py-2.5 pr-3">
                                <p className="font-medium text-[#241B13]">{s.name}</p>
                                <p className="text-[11px] text-[#5B4632]">{s.category}</p>
                              </td>
                              <td className={`py-2.5 pr-3 font-semibold ${shortage > 0 ? 'text-red-700' : 'text-emerald-800'}`}>
                                {s.available} {s.unit}
                              </td>
                              <td className="py-2.5 pr-3 text-[#5B4632]">{s.required}</td>
                              <td className="py-2.5 pr-3 text-[#5B4632]">{s.backup}</td>
                              <td className="py-2.5 pr-3">
                                {shortage > 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => setBuyRequests((prev) => [...prev, s.id])}
                                    disabled={requested}
                                    className="rounded-lg bg-[#241B13] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#F4D9A0] disabled:opacity-50"
                                  >
                                    {requested ? 'Requested' : `Buy ${shortage}`}
                                  </button>
                                ) : (
                                  <span className="text-xs text-[#5B4632]">—</span>
                                )}
                              </td>
                              <td className="py-2.5">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {s.backup > 0 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setVillaProfile((prev) => {
                                          const updated: CaretakerProfile = {
                                            ...prev,
                                            assignedVillas: prev.assignedVillas.map((v) =>
                                              v.id !== activeVilla.id
                                                ? v
                                                : {
                                                  ...v,
                                                  stock: v.stock.map((item) =>
                                                    item.id === s.id && item.backup > 0
                                                      ? { ...item, backup: item.backup - 1, available: item.available + 1 }
                                                      : item
                                                  ),
                                                }
                                            ),
                                          };
                                          const all = loadCaretakerProfiles().map((p) =>
                                            p.id === updated.id ? updated : p
                                          );
                                          saveCaretakerProfiles(all);
                                          return updated;
                                        })
                                      }
                                      className="rounded-lg border border-[#C8792C] bg-[#FAF6EE] px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-[#C8792C] hover:bg-[#C8792C] hover:text-[#FAF6EE]"
                                    >
                                      Use Backup (-1)
                                    </button>
                                  )}
                                  {s.category === 'Cleaning Supplies' ? (
                                    <button
                                      type="button"
                                      onClick={() => setCleanerIssued((prev) => [...prev, s.id])}
                                      disabled={issued}
                                      className="inline-flex items-center gap-1 rounded-lg border border-[#5B4632] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#5B4632] disabled:opacity-50"
                                    >
                                      <PackageCheck className="h-3 w-3" />
                                      {issued ? 'Issued' : 'Issue Cleaner'}
                                    </button>
                                  ) : shortage === 0 ? (
                                    <Badge tone="gold">Healthy</Badge>
                                  ) : null}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>

              {/* Laundry Dispatch & Return Schedule (Clothes & Linen only) */}
              <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6">
                <h3 className="font-editorial text-2xl text-[#241B13]">
                  Laundry Dispatch &amp; Return Schedule
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {activeVilla.stock
                    .filter((s) => s.category === 'Clothes & Linen' && (s.inLaundry ?? 0) > 0)
                    .map((s) => (
                      <div
                        key={`lnd-${s.id}`}
                        className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4"
                      >
                        <p className="font-medium text-[#241B13]">
                          {s.name} — <span className="text-[#C8792C]">{s.inLaundry} {s.unit}</span>
                        </p>
                        <p className="mt-1 text-xs text-[#5B4632]">
                          Sent to Laundry: <strong>{s.laundrySentTime ?? '09:00 AM'}</strong>
                        </p>
                        <p className="mt-0.5 text-xs text-emerald-800">
                          Expected Return: <strong>{s.laundryReturnEta ?? '1 day'}</strong>
                        </p>
                      </div>
                    ))}
                </div>
              </section>
            </div>
          );
        })()}

        {tab === 'alerts' && (
          <div className="mt-6 space-y-3">
            {alerts.map((a) => (
              <div
                key={a.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Badge tone={a.priority === 'CRITICAL' || a.priority === 'URGENT' ? 'gold' : 'charcoal'}>
                      {a.priority}
                    </Badge>
                    <span className="text-xs font-medium text-[#5B4632]">
                      {a.property_name} {a.room_name ? `· ${a.room_name}` : ''}
                    </span>
                  </div>
                  <p className="mt-1.5 font-medium text-[#241B13]">{a.description}</p>
                </div>
                <select
                  value={a.status}
                  onChange={async (e) => {
                    const nextStatus = e.target.value;
                    await adminApi.updateAlertStatus(a.id, nextStatus);
                    setActionBanner(`Alert status updated to ${nextStatus === 'Open' ? 'Action Required' : nextStatus}.`);
                    await loadAll();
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
        )}
      </div>
    </div>
  );
}
