import { useState } from 'react';
import {
  CheckSquare,
  Clock,
  LogOut,
  PackageCheck,
  PoundSterling,
  ShoppingCart,
  Sparkles,
  Square,
} from 'lucide-react';
import { CARETAKER_PROFILES, type CaretakerProfile } from '@/data/caretakerData';
import { formatCurrencyGbp } from '@/utils/format';
import { PageHead } from '@/components/common/PageHead';
import { Badge } from '@/components/ui/Badge';

export function CaretakerPortalPage() {
  const [profile, setProfile] = useState<CaretakerProfile | null>(null);
  const [email, setEmail] = useState('arthur@aureva.co.uk');
  const [password, setPassword] = useState('Caretaker123!');
  const [error, setError] = useState<string | null>(null);
  const [selectedVillaId, setSelectedVillaId] = useState<string>('');
  const [buyRequests, setBuyRequests] = useState<string[]>([]);
  const [cleanerIssued, setCleanerIssued] = useState<string[]>([]);
  const [shiftNote, setShiftNote] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const found = CARETAKER_PROFILES.find(
      (p) => p.email.toLowerCase() === email.trim().toLowerCase() && p.password === password
    );
    if (!found) {
      setError('Invalid caretaker email or password');
      return;
    }
    setProfile(structuredClone(found));
    setSelectedVillaId(found.assignedVillas[0]?.id ?? '');
  };

  if (!profile) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#FAF6EE] px-4 py-12">
        <PageHead title="Villa Caretaker Login" description="Individual Villa Operations & Maintenance Portal" />
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-8 shadow-[0_18px_45px_-12px_rgba(36,27,19,0.18)]"
        >
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8792C]">
            Individual Villa Operations
          </p>
          <h1 className="mt-2 font-editorial text-3xl text-[#241B13]">Caretaker Portal</h1>
          <p className="mt-2 text-xs text-[#5B4632]">
            Sign in to manage your assigned villa(s), daily checklist, laundry, cleaning supplies &amp; commission.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {CARETAKER_PROFILES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setEmail(p.email);
                  setPassword(p.password);
                }}
                className="rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-2.5 py-1 text-[11px] text-[#5B4632] hover:border-[#5B4632]"
              >
                Demo: {p.name} ({p.assignedVillas.length} villas)
              </button>
            ))}
          </div>

          {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-800">{error}</p>}

          <div className="mt-5 space-y-4">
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
              className="w-full rounded-xl bg-[#241B13] py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F4D9A0] hover:bg-[#5B4632]"
            >
              Sign In to Villa Workspace
            </button>
          </div>
        </form>
      </div>
    );
  }

  const activeVilla =
    profile.assignedVillas.find((v) => v.id === selectedVillaId) ?? profile.assignedVillas[0];
  if (!activeVilla) return null;

  const needToBuy = activeVilla.stock.filter((s) => s.available < s.required);

  const toggleChecklist = (id: string) => {
    setProfile({
      ...profile,
      assignedVillas: profile.assignedVillas.map((v) =>
        v.id !== activeVilla.id
          ? v
          : {
              ...v,
              checklist: v.checklist.map((c) =>
                c.id === id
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
    });
  };

  const addShiftNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shiftNote.trim()) return;
    const noteText = shiftNote.trim();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setProfile({
      ...profile,
      assignedVillas: profile.assignedVillas.map((v) =>
        v.id !== activeVilla.id ? v : { ...v, notesLog: [...v.notesLog, { time, text: noteText }] }
      ),
    });
    setShiftNote('');
  };

  return (
    <div className="bg-[#FAF6EE] py-10">
      <PageHead title="Villa Caretaker Workspace" description="Daily Villa Operations & Stock" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE0D0] pb-5">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8792C]">
              Caretaker: {profile.name} ({profile.id})
            </p>
            <h1 className="mt-1 font-editorial text-3xl text-[#241B13]">
              {activeVilla.name} — Operations
            </h1>
            <p className="text-xs text-[#5B4632]">{activeVilla.location}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {profile.assignedVillas.length > 1 && (
              <select
                value={selectedVillaId}
                onChange={(e) => setSelectedVillaId(e.target.value)}
                className="rounded-xl border border-[#EAE0D0] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#241B13]"
              >
                {profile.assignedVillas.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} ({v.id})
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              onClick={() => setProfile(null)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE0D0] bg-[#FFFFFF] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#5B4632]"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
            <div className="flex items-center justify-between text-[#C8792C]">
              <span className="text-xs uppercase tracking-wider">Commission Earned</span>
              <PoundSterling className="h-4 w-4" />
            </div>
            <p className="mt-2 font-editorial text-3xl text-[#241B13]">
              {formatCurrencyGbp(activeVilla.earnedCommissionGbp)}
            </p>
            <p className="mt-1 text-xs text-[#5B4632]">{profile.commissionRatePct}% per stay</p>
          </div>

          <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-5">
            <div className="flex items-center justify-between text-[#C8792C]">
              <span className="text-xs uppercase tracking-wider">On-Time Attendance</span>
              <Clock className="h-4 w-4" />
            </div>
            <p className="mt-2 font-editorial text-3xl text-[#241B13]">{activeVilla.onTimeRatePct}%</p>
            <p className="mt-1 text-xs text-[#5B4632]">Monitored by Admin</p>
          </div>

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
            <h2 className="font-editorial text-2xl text-[#241B13]">Daily &amp; Turnover Checklist</h2>
            <div className="mt-4 space-y-3">
              {activeVilla.checklist.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  className="flex w-full items-start justify-between gap-3 rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-3.5 text-left transition-colors hover:border-[#5B4632]"
                >
                  <div className="flex items-start gap-2.5">
                    {item.done ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#5B4632]" />
                    )}
                    <span className={`text-sm ${item.done ? 'line-through text-[#5B4632]' : 'text-[#241B13]'}`}>
                      {item.task}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#5B4632]">{item.time}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 lg:col-span-7">
            <h2 className="font-editorial text-2xl text-[#241B13]">
              Clothes, Amenities &amp; Cleaning Stock
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE0D0] text-[11px] uppercase tracking-wider text-[#5B4632]">
                    <th className="py-2.5 pr-3">Product</th>
                    <th className="py-2.5 pr-3">Available</th>
                    <th className="py-2.5 pr-3">Required</th>
                    <th className="py-2.5 pr-3">Backup</th>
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
                        <td className="py-2.5">
                          {shortage > 0 ? (
                            <button
                              type="button"
                              onClick={() => setBuyRequests((prev) => [...prev, s.id])}
                              disabled={requested}
                              className="rounded-lg bg-[#241B13] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#F4D9A0] disabled:opacity-50"
                            >
                              {requested ? 'Buy Requested' : `Buy ${shortage}`}
                            </button>
                          ) : s.category === 'Cleaning Supplies' ? (
                            <button
                              type="button"
                              onClick={() => setCleanerIssued((prev) => [...prev, s.id])}
                              disabled={issued}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#5B4632] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#5B4632] disabled:opacity-50"
                            >
                              <PackageCheck className="h-3 w-3" />
                              {issued ? 'Issued' : 'Issue Cleaner'}
                            </button>
                          ) : (
                            <Badge tone="gold">Healthy</Badge>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6">
          <h2 className="font-editorial text-2xl text-[#241B13]">
            Admin Monitoring &amp; Shift Communication
          </h2>
          <div className="mt-4 space-y-2">
            {activeVilla.notesLog.map((n, i) => (
              <div key={i} className="rounded-xl bg-[#FAF6EE] px-4 py-2.5 text-sm text-[#241B13]">
                <span className="mr-2 text-xs font-semibold text-[#C8792C]">{n.time}</span>
                {n.text}
              </div>
            ))}
          </div>
          <form onSubmit={addShiftNote} className="mt-4 flex gap-2">
            <input
              type="text"
              value={shiftNote}
              onChange={(e) => setShiftNote(e.target.value)}
              placeholder="Send shift, laundry, or supply update to Admin..."
              className="flex-1 rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#241B13] px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#F4D9A0]"
            >
              Send Update
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
