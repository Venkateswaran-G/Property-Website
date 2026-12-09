import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BarChart3,
  BedDouble,
  Building2,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  PoundSterling,
  Search,
  Sparkles,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import {
  INITIAL_HOUSEKEEPING,
  INITIAL_MAINTENANCE,
  INITIAL_MANAGED_PROPERTIES,
  INITIAL_RESERVATIONS,
  type AdminReservation,
  type HousekeepingTask,
  type MaintenanceTicket,
  type ManagedProperty,
  type PropertyOpStatus,
} from '@/data/adminData';
import { ROUTES } from '@/constants/routes';
import { formatCurrencyGbp } from '@/utils/format';
import { PageHead } from '@/components/common/PageHead';
import { Badge } from '@/components/ui/Badge';

type DateRangePreset = 'today' | '7d' | '30d' | '90d' | 'custom';
type AdminTab = 'overview' | 'properties' | 'reservations' | 'operations';

const TODAY_ISO = '2026-12-09';

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [datePreset, setDatePreset] = useState<DateRangePreset>('30d');
  const [customStart, setCustomStart] = useState('2026-11-01');
  const [customEnd, setCustomEnd] = useState('2026-12-31');

  const [properties, setProperties] = useState<ManagedProperty[]>(INITIAL_MANAGED_PROPERTIES);
  const [reservations, setReservations] = useState<AdminReservation[]>(INITIAL_RESERVATIONS);
  const [maintenance, setMaintenance] = useState<MaintenanceTicket[]>(INITIAL_MAINTENANCE);
  const [housekeeping, setHousekeeping] = useState<HousekeepingTask[]>(INITIAL_HOUSEKEEPING);

  const [propertySearch, setPropertySearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | PropertyOpStatus>('All');
  const [editingRateId, setEditingRateId] = useState<string | null>(null);
  const [draftRate, setDraftRate] = useState<string>('');

  // Filter reservations by selected date range
  const filteredReservations = useMemo(() => {
    const today = new Date(TODAY_ISO);
    return reservations.filter((r) => {
      const checkInDate = new Date(r.checkIn);
      if (datePreset === 'today') return r.checkIn === TODAY_ISO || r.checkOut === TODAY_ISO;
      if (datePreset === 'custom') {
        return r.checkIn >= customStart && r.checkIn <= customEnd;
      }
      const days = datePreset === '7d' ? 7 : datePreset === '30d' ? 30 : 90;
      const cutoff = new Date(today);
      cutoff.setDate(today.getDate() - days);
      const future = new Date(today);
      future.setDate(today.getDate() + days);
      return checkInDate >= cutoff && checkInDate <= future;
    });
  }, [reservations, datePreset, customStart, customEnd]);

  // All KPIs computed from actual records
  const kpis = useMemo(() => {
    const totalProperties = properties.length;
    const availableVillas = properties.filter((p) => p.available).length;
    const occupiedVillas = properties.filter((p) => p.status === 'Occupied').length;

    const upcomingCheckIns = filteredReservations.filter(
      (r) => r.status === 'Confirmed' && r.checkIn >= TODAY_ISO
    ).length;
    const upcomingCheckOuts = filteredReservations.filter(
      (r) => r.status === 'Checked-In' && r.checkOut >= TODAY_ISO
    ).length;
    const activeReservations = filteredReservations.filter(
      (r) => r.status === 'Confirmed' || r.status === 'Checked-In'
    ).length;
    const pendingRequests = filteredReservations.filter((r) => r.status === 'Pending').length;
    const cancelledReservations = filteredReservations.filter((r) => r.status === 'Cancelled').length;

    const nonCancelled = filteredReservations.filter((r) => r.status !== 'Cancelled');
    const totalRevenue = nonCancelled.reduce((sum, r) => sum + r.totalGbp, 0);
    const monthlyRevenue = nonCancelled
      .filter((r) => r.checkIn.startsWith('2026-12'))
      .reduce((sum, r) => sum + r.totalGbp, 0);
    const avgBookingValue = nonCancelled.length > 0 ? Math.round(totalRevenue / nonCancelled.length) : 0;

    const totalNightsBooked = nonCancelled.reduce((sum, r) => sum + r.nights, 0);
    const periodDays = datePreset === 'today' ? 1 : datePreset === '7d' ? 7 : datePreset === '30d' ? 30 : 90;
    const totalAvailableRoomNights = Math.max(totalProperties * periodDays, 1);
    const occupancyRate = Math.min(100, Math.round((totalNightsBooked / totalAvailableRoomNights) * 100));
    const adr = totalNightsBooked > 0 ? Math.round(totalRevenue / totalNightsBooked) : 0;
    const revPar = Math.round(totalRevenue / totalAvailableRoomNights);
    const outstandingPayments = nonCancelled.reduce(
      (sum, r) => sum + Math.max(0, r.totalGbp - r.paidGbp),
      0
    );

    const openMaintenance = maintenance.filter((m) => m.status !== 'Resolved').length;
    const pendingHousekeeping = housekeeping.filter((h) => h.status !== 'Completed').length;

    return {
      totalProperties,
      availableVillas,
      occupiedVillas,
      upcomingCheckIns,
      upcomingCheckOuts,
      activeReservations,
      pendingRequests,
      cancelledReservations,
      totalRevenue,
      monthlyRevenue,
      avgBookingValue,
      occupancyRate,
      adr,
      revPar,
      outstandingPayments,
      openMaintenance,
      pendingHousekeeping,
    };
  }, [properties, filteredReservations, maintenance, housekeeping, datePreset]);

  // Analytics derived from records
  const analytics = useMemo(() => {
    const nonCancelled = filteredReservations.filter((r) => r.status !== 'Cancelled');
    const directCount = nonCancelled.filter((r) => r.source === 'Direct').length;
    const otaCount = nonCancelled.filter((r) => r.source === 'OTA').length;
    const totalSrc = Math.max(directCount + otaCount, 1);

    const revenueByPropMap = new Map<string, number>();
    for (const r of nonCancelled) {
      revenueByPropMap.set(r.villaName, (revenueByPropMap.get(r.villaName) ?? 0) + r.totalGbp);
    }
    const topProperties = Array.from(revenueByPropMap.entries())
      .map(([name, revenue]) => ({ name, revenue }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
    const maxPropRev = Math.max(...topProperties.map((p) => p.revenue), 1);

    const statusCounts: Record<AdminReservation['status'], number> = {
      Confirmed: 0,
      Pending: 0,
      'Checked-In': 0,
      'Checked-Out': 0,
      Cancelled: 0,
    };
    for (const r of filteredReservations) {
      statusCounts[r.status] += 1;
    }

    return {
      directPct: Math.round((directCount / totalSrc) * 100),
      otaPct: Math.round((otaCount / totalSrc) * 100),
      directCount,
      otaCount,
      topProperties,
      maxPropRev,
      statusCounts,
    };
  }, [filteredReservations]);

  const filteredProperties = useMemo(() => {
    const q = propertySearch.trim().toLowerCase();
    return properties.filter((p) => {
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [properties, propertySearch, statusFilter]);

  const cyclePropertyStatus = (id: string) => {
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextStatus: PropertyOpStatus =
          p.status === 'Available'
            ? 'Occupied'
            : p.status === 'Occupied'
              ? 'Maintenance'
              : 'Available';
        return {
          ...p,
          status: nextStatus,
          available: nextStatus === 'Available',
          lastUpdated: TODAY_ISO,
        };
      })
    );
  };

  const saveRate = (id: string) => {
    const parsed = Number(draftRate);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setEditingRateId(null);
      return;
    }
    setProperties((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, nightlyRateGbp: Math.round(parsed), lastUpdated: TODAY_ISO } : p
      )
    );
    setEditingRateId(null);
  };

  const cycleReservationStatus = (id: string) => {
    const order: AdminReservation['status'][] = [
      'Pending',
      'Confirmed',
      'Checked-In',
      'Checked-Out',
      'Cancelled',
    ];
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const next = order[(order.indexOf(r.status) + 1) % order.length] ?? 'Confirmed';
        return { ...r, status: next };
      })
    );
  };

  const toggleMaintenanceStatus = (id: string) => {
    setMaintenance((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: m.status === 'Resolved' ? 'Open' : 'Resolved' }
          : m
      )
    );
  };

  const toggleHousekeepingStatus = (id: string) => {
    setHousekeeping((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, status: h.status === 'Completed' ? 'Pending' : 'Completed' }
          : h
      )
    );
  };

  return (
    <div className="bg-[#FAF6EE] py-10 lg:py-14">
      <PageHead
        title="Admin Console"
        description="AUREVA Executive Operations & Villa Management System."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Date Filters */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#EAE0D0] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8792C]">
              AUREVA Executive Operations
            </p>
            <h1 className="mt-1.5 font-editorial text-3xl font-normal text-[#241B13] sm:text-4xl">
              Admin Dashboard &amp; Villa Management
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'today', label: 'Today' },
                { id: '7d', label: '7 Days' },
                { id: '30d', label: '30 Days' },
                { id: '90d', label: '90 Days' },
                { id: 'custom', label: 'Custom Range' },
              ] as const
            ).map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setDatePreset(preset.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                  datePreset === preset.id
                    ? 'bg-[#241B13] text-[#F4D9A0]'
                    : 'border border-[#EAE0D0] bg-[#FFFFFF] text-[#5B4632] hover:border-[#5B4632]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {datePreset === 'custom' && (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#EAE0D0] bg-[#FFFFFF] p-4">
            <span className="text-xs font-medium uppercase tracking-wider text-[#5B4632]">
              Custom Period:
            </span>
            <input
              type="date"
              value={customStart}
              onChange={(e) => setCustomStart(e.target.value)}
              className="rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-1.5 text-xs text-[#241B13]"
            />
            <span className="text-xs text-[#5B4632]">to</span>
            <input
              type="date"
              value={customEnd}
              onChange={(e) => setCustomEnd(e.target.value)}
              className="rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-1.5 text-xs text-[#241B13]"
            />
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-[#EAE0D0] pb-4">
          {(
            [
              { id: 'overview', label: 'Overview & Analytics' },
              { id: 'properties', label: `Property Management (${properties.length})` },
              { id: 'reservations', label: `Reservations (${filteredReservations.length})` },
              { id: 'operations', label: 'Operations & Alerts' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-all ${
                activeTab === tab.id
                  ? 'bg-[#5B4632] text-[#FAF6EE] shadow-sm'
                  : 'bg-[#FFFFFF] text-[#5B4632] hover:bg-[#EFE7D8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === 'overview' && (
          <div className="mt-8 space-y-8">
            {/* 17 Real-Time Business KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
              {[
                { label: 'Total Properties', value: kpis.totalProperties, icon: Building2 },
                { label: 'Available Villas', value: kpis.availableVillas, icon: CheckCircle2 },
                { label: 'Occupied Villas', value: kpis.occupiedVillas, icon: BedDouble },
                { label: 'Upcoming Check-Ins', value: kpis.upcomingCheckIns, icon: CalendarCheck },
                { label: 'Upcoming Check-Outs', value: kpis.upcomingCheckOuts, icon: CalendarClock },
                { label: 'Active Reservations', value: kpis.activeReservations, icon: Sparkles },
                { label: 'Pending Requests', value: kpis.pendingRequests, icon: ClipboardList },
                { label: 'Cancelled', value: kpis.cancelledReservations, icon: AlertTriangle },
                { label: 'Total Revenue', value: formatCurrencyGbp(kpis.totalRevenue), icon: PoundSterling },
                { label: 'Monthly Revenue', value: formatCurrencyGbp(kpis.monthlyRevenue), icon: TrendingUp },
                { label: 'Avg Booking Value', value: formatCurrencyGbp(kpis.avgBookingValue), icon: BarChart3 },
                { label: 'Occupancy Rate', value: `${kpis.occupancyRate}%`, icon: Sparkles },
                { label: 'Avg Nightly (ADR)', value: formatCurrencyGbp(kpis.adr), icon: PoundSterling },
                { label: 'RevPAR', value: formatCurrencyGbp(kpis.revPar), icon: TrendingUp },
                { label: 'Outstanding', value: formatCurrencyGbp(kpis.outstandingPayments), icon: CreditCard },
                { label: 'Maintenance', value: kpis.openMaintenance, icon: Wrench },
                { label: 'Housekeeping', value: kpis.pendingHousekeeping, icon: ClipboardList },
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-4 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(36,27,19,0.14)]"
                  >
                    <div className="flex items-center justify-between text-[#C8792C]">
                      <span className="text-[10px] font-medium tracking-[0.12em] uppercase">
                        {kpi.label}
                      </span>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="mt-2 font-editorial text-2xl text-[#241B13]">{kpi.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Visualisations Row */}
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Revenue by Property */}
              <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)] lg:col-span-7">
                <h2 className="font-editorial text-2xl text-[#241B13]">
                  Revenue by Property (Top Performers)
                </h2>
                <div className="mt-5 space-y-4">
                  {analytics.topProperties.map((prop) => (
                    <div key={prop.name}>
                      <div className="flex justify-between text-xs font-medium text-[#241B13]">
                        <span>{prop.name}</span>
                        <span>{formatCurrencyGbp(prop.revenue)}</span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#FAF6EE]">
                        <div
                          className="h-full rounded-full bg-[#C8792C] transition-all duration-500"
                          style={{ width: `${Math.round((prop.revenue / analytics.maxPropRev) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Source & Status Distribution */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
                  <h2 className="font-editorial text-2xl text-[#241B13]">
                    Booking Source (Direct vs OTA)
                  </h2>
                  <div className="mt-4 flex h-4 overflow-hidden rounded-full bg-[#FAF6EE]">
                    <div
                      className="bg-[#5B4632]"
                      style={{ width: `${analytics.directPct}%` }}
                      title={`Direct: ${analytics.directPct}%`}
                    />
                    <div
                      className="bg-[#C8792C]"
                      style={{ width: `${analytics.otaPct}%` }}
                      title={`OTA: ${analytics.otaPct}%`}
                    />
                  </div>
                  <div className="mt-3 flex justify-between text-xs text-[#5B4632]">
                    <span>
                      Direct: <strong className="text-[#241B13]">{analytics.directPct}%</strong> ({analytics.directCount})
                    </span>
                    <span>
                      OTA: <strong className="text-[#241B13]">{analytics.otaPct}%</strong> ({analytics.otaCount})
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
                  <h2 className="font-editorial text-2xl text-[#241B13]">
                    Reservation Status Distribution
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                    {Object.entries(analytics.statusCounts).map(([status, count]) => (
                      <div
                        key={status}
                        className="flex items-center justify-between rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2"
                      >
                        <span className="text-[#5B4632]">{status}</span>
                        <span className="font-semibold text-[#241B13]">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROPERTY MANAGEMENT (ALL 18 UK VILLAS) */}
        {activeTab === 'properties' && (
          <section className="mt-8 rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D0] pb-4 sm:flex-row sm:items-center">
              <h2 className="font-editorial text-2xl text-[#241B13]">
                All 18 UK Residences ({filteredProperties.length})
              </h2>
              <div className="flex flex-wrap gap-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'All' | PropertyOpStatus)}
                  className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2 text-xs text-[#241B13]"
                >
                  <option value="All">All Statuses</option>
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
                <div className="relative w-64">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5B4632]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={propertySearch}
                    onChange={(e) => setPropertySearch(e.target.value)}
                    placeholder="Search villa, ID, location..."
                    className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] py-2 pr-3 pl-9 text-xs text-[#241B13]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE0D0] text-[11px] font-medium tracking-[0.12em] uppercase text-[#5B4632]">
                    <th className="py-3 pr-4">Property</th>
                    <th className="py-3 pr-4">Ref ID</th>
                    <th className="py-3 pr-4">Capacity</th>
                    <th className="py-3 pr-4">Nightly Rate</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 pr-4">Updated</th>
                    <th className="py-3">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE0D0]/60">
                  {filteredProperties.map((prop) => (
                    <tr key={prop.id} className="text-[#241B13]">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={prop.thumbnail}
                            alt={prop.name}
                            className="h-11 w-16 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium">{prop.name}</p>
                            <p className="text-xs text-[#5B4632]">{prop.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-xs font-medium text-[#5B4632]">{prop.id}</td>
                      <td className="py-3 pr-4 text-xs text-[#5B4632]">
                        {prop.bedrooms} bd · {prop.maxGuests} guests
                      </td>
                      <td className="py-3 pr-4">
                        {editingRateId === prop.id ? (
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              value={draftRate}
                              onChange={(e) => setDraftRate(e.target.value)}
                              className="w-20 rounded border border-[#5B4632] px-2 py-1 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => saveRate(prop.id)}
                              className="rounded bg-[#241B13] px-2 py-1 text-[10px] uppercase text-[#F4D9A0]"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingRateId(prop.id);
                              setDraftRate(String(prop.nightlyRateGbp));
                            }}
                            className="font-medium hover:text-[#C8792C]"
                            title="Click to edit nightly rate"
                          >
                            {formatCurrencyGbp(prop.nightlyRateGbp)}
                          </button>
                        )}
                      </td>
                      <td className="py-3 pr-4">
                        <button
                          type="button"
                          onClick={() => cyclePropertyStatus(prop.id)}
                          title="Click to cycle status"
                        >
                          <Badge tone={prop.status === 'Available' ? 'gold' : 'charcoal'}>
                            {prop.status}
                          </Badge>
                        </button>
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#5B4632]">{prop.lastUpdated}</td>
                      <td className="py-3">
                        <Link
                          to={ROUTES.villaDetail(prop.slug)}
                          className="text-xs font-medium uppercase tracking-wider text-[#5B4632] underline underline-offset-4 hover:text-[#C8792C]"
                        >
                          Open
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 3: RESERVATIONS */}
        {activeTab === 'reservations' && (
          <section className="mt-8 rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
            <div className="flex items-center justify-between border-b border-[#EAE0D0] pb-4">
              <h2 className="font-editorial text-2xl text-[#241B13]">
                Reservations ({filteredReservations.length})
              </h2>
              <span className="text-xs text-[#5B4632]">Click status badge to update</span>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE0D0] text-[11px] font-medium tracking-[0.12em] uppercase text-[#5B4632]">
                    <th className="py-3 pr-4">Ref</th>
                    <th className="py-3 pr-4">Guest</th>
                    <th className="py-3 pr-4">Residence</th>
                    <th className="py-3 pr-4">Dates</th>
                    <th className="py-3 pr-4">Source</th>
                    <th className="py-3 pr-4">Total</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE0D0]/60">
                  {filteredReservations.map((res) => (
                    <tr key={res.id} className="text-[#241B13]">
                      <td className="py-3 pr-4 font-medium">{res.id}</td>
                      <td className="py-3 pr-4">{res.guestName}</td>
                      <td className="py-3 pr-4">{res.villaName}</td>
                      <td className="py-3 pr-4 text-xs text-[#5B4632]">
                        {res.checkIn} → {res.checkOut} ({res.nights}n)
                      </td>
                      <td className="py-3 pr-4 text-xs">{res.source}</td>
                      <td className="py-3 pr-4 font-medium">{formatCurrencyGbp(res.totalGbp)}</td>
                      <td className="py-3">
                        <button type="button" onClick={() => cycleReservationStatus(res.id)}>
                          <Badge tone={res.status === 'Confirmed' || res.status === 'Checked-In' ? 'gold' : 'charcoal'}>
                            {res.status}
                          </Badge>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 4: OPERATIONS & ALERTS */}
        {activeTab === 'operations' && (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
              <h2 className="font-editorial text-2xl text-[#241B13]">Maintenance Requests</h2>
              <div className="mt-4 space-y-3">
                {maintenance.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#241B13]">{m.title}</p>
                      <p className="text-xs text-[#5B4632]">
                        {m.villaName} · Priority: {m.priority}
                      </p>
                    </div>
                    <button type="button" onClick={() => toggleMaintenanceStatus(m.id)}>
                      <Badge tone={m.status === 'Resolved' ? 'gold' : 'charcoal'}>{m.status}</Badge>
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
              <h2 className="font-editorial text-2xl text-[#241B13]">Housekeeping Tasks</h2>
              <div className="mt-4 space-y-3">
                {housekeeping.map((h) => (
                  <div
                    key={h.id}
                    className="flex items-center justify-between rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#241B13]">{h.task}</p>
                      <p className="text-xs text-[#5B4632]">
                        {h.villaName} · Assignee: {h.assignee}
                      </p>
                    </div>
                    <button type="button" onClick={() => toggleHousekeepingStatus(h.id)}>
                      <Badge tone={h.status === 'Completed' ? 'gold' : 'charcoal'}>{h.status}</Badge>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
