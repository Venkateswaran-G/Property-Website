import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CalendarDays,
  ClipboardCheck,
  LogOut,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import {
  adminApi,
  getAdminToken,
  setAdminToken,
  type AdminUser,
  type SuperReservation,
  type SuperRole,
  type SuperUser,
} from '@/services/api/admin.api';
import { loadCaretakerProfiles, type CaretakerProfile } from '@/data/caretakerData';
import { formatCurrencyGbp } from '@/utils/format';
import { PageHead } from '@/components/common/PageHead';
import { Badge } from '@/components/ui/Badge';

type SuperTab = 'properties' | 'users' | 'bookings' | 'staff' | 'alerts' | 'audit';

const BOOKING_STATUSES = ['Pending', 'Confirmed', 'Checked-In', 'Checked-Out', 'Cancelled'] as const;

const BOOKING_STATUS_CLASSES: Record<string, string> = {
  Confirmed: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  Pending: 'border-amber-200 bg-amber-50 text-amber-800',
  'Checked-In': 'border-[#C6A46A]/60 bg-[#F7F5EF] text-[#5B4632]',
  'Checked-Out': 'border-[#EAE0D0] bg-[#FAF6EE] text-[#5B4632]',
  Cancelled: 'border-red-200 bg-red-50 text-red-700',
};

export function SuperAdminPage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [email, setEmail] = useState('super@aureva.co.uk');
  const [password, setPassword] = useState('SuperAdmin123!');
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Awaited<ReturnType<typeof adminApi.getSuperDashboard>> | null>(null);
  const [caretakers, setCaretakers] = useState<CaretakerProfile[]>(() => loadCaretakerProfiles());
  const [tab, setTab] = useState<SuperTab>('properties');
  const [propSearch, setPropSearch] = useState('');
  const [alertVillaFilter, setAlertVillaFilter] = useState('All');
  const [alertCategoryFilter, setAlertCategoryFilter] = useState('All');
  const [users, setUsers] = useState<SuperUser[]>([]);
  const [roles, setRoles] = useState<SuperRole[]>([]);
  const [bookings, setBookings] = useState<SuperReservation[]>([]);
  const [actionBanner, setActionBanner] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [userSearch, setUserSearch] = useState('');
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState('All');
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUserDraft, setNewUserDraft] = useState({
    full_name: '',
    email: '',
    password: '',
    department: 'Guest',
    role_id: '',
  });
  const [newUserError, setNewUserError] = useState<string | null>(null);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [userEditDraft, setUserEditDraft] = useState({
    full_name: '',
    email: '',
    department: '',
    role_id: '',
    password: '',
  });
  const [userEditError, setUserEditError] = useState<string | null>(null);
  const [confirmingDeactivateUserId, setConfirmingDeactivateUserId] = useState<string | null>(null);
  const [showAddBooking, setShowAddBooking] = useState(false);
  const [newBookingDraft, setNewBookingDraft] = useState({
    property_id: '',
    guest_name: '',
    guest_email: '',
    check_in: '',
    check_out: '',
    guests_count: '2',
    total_gbp: '',
    source: 'Direct',
  });
  const [newBookingError, setNewBookingError] = useState<string | null>(null);
  const [editingBookingId, setEditingBookingId] = useState<string | null>(null);
  const [bookingEditDraft, setBookingEditDraft] = useState({
    property_id: '',
    guest_name: '',
    guest_email: '',
    check_in: '',
    check_out: '',
    guests_count: '2',
    total_gbp: '',
    source: 'Direct',
    status: 'Confirmed',
  });
  const [bookingEditError, setBookingEditError] = useState<string | null>(null);
  const [confirmingDeleteBookingId, setConfirmingDeleteBookingId] = useState<string | null>(null);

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

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.full_name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.department ?? '').toLowerCase().includes(q) ||
        u.role_names.join(' ').toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const filteredBookings = useMemo(() => {
    const q = bookingSearch.trim().toLowerCase();
    return bookings.filter(
      (b) =>
        (bookingStatusFilter === 'All' || b.status === bookingStatusFilter) &&
        (!q ||
          b.id.toLowerCase().includes(q) ||
          b.guest_name.toLowerCase().includes(q) ||
          b.guest_email.toLowerCase().includes(q) ||
          b.property_name.toLowerCase().includes(q))
    );
  }, [bookings, bookingSearch, bookingStatusFilter]);

  const loadSuper = useCallback(async () => {
    setError(null);
    const res = await adminApi.getSuperDashboard();
    setData(res);
  }, []);

  const loadUsers = useCallback(async () => {
    const res = await adminApi.getSuperUsers();
    setUsers(res.users);
  }, []);

  const loadBookings = useCallback(async () => {
    const res = await adminApi.getSuperReservations();
    setBookings(res.reservations);
  }, []);

  const loadRoles = useCallback(async () => {
    const res = await adminApi.getSuperRoles();
    setRoles(res.roles);
  }, []);

  const loadUsersBookings = useCallback(async () => {
    await Promise.allSettled([loadUsers(), loadBookings(), loadRoles()]);
  }, [loadBookings, loadRoles, loadUsers]);

  const showSuccess = (message: string) => {
    setActionBanner(message);
    setActionError(null);
  };

  const showActionError = (err: unknown, fallback: string) => {
    setActionError(err instanceof Error ? err.message : fallback);
    setActionBanner(null);
  };

  const nightsBetween = (from: string, to: string) => {
    if (!from || !to) return 0;
    const n = Math.round((new Date(to).getTime() - new Date(from).getTime()) / 86400000);
    return Number.isFinite(n) ? n : 0;
  };

  const suggestedTotal = (propertyId: string, checkIn: string, checkOut: string) => {
    const property = data?.properties.find((p) => p.id === propertyId);
    const nights = nightsBetween(checkIn, checkOut);
    return property && nights > 0 ? String(nights * property.nightly_rate_gbp) : '';
  };

  const validateBookingDraft = (draft: {
    property_id: string;
    guest_name: string;
    guest_email: string;
    check_in: string;
    check_out: string;
    guests_count: string;
    total_gbp: string;
  }): string | null => {
    if (!draft.property_id) return 'Select a property.';
    if (!draft.guest_name.trim()) return 'Guest name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.guest_email.trim())) return 'Enter a valid guest email.';
    const nights = nightsBetween(draft.check_in, draft.check_out);
    if (!draft.check_in || !draft.check_out || nights < 1) return 'Check-out must be after check-in.';
    if (nights < 2) return 'Minimum stay is 2 nights.';
    const guests = Number(draft.guests_count);
    if (!Number.isInteger(guests) || guests < 1) return 'Guests must be 1 or more.';
    const total = Number(draft.total_gbp);
    if (draft.total_gbp.trim() === '' || !Number.isFinite(total) || total < 0)
      return 'Enter a valid total amount (£).';
    return null;
  };

  const handleCreateUser = async () => {
    const fullName = newUserDraft.full_name.trim();
    const email = newUserDraft.email.trim();
    if (!fullName || !email) {
      setNewUserError('Full name and email are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewUserError('Please enter a valid email address.');
      return;
    }
    if (newUserDraft.password.length < 8) {
      setNewUserError('Password must be at least 8 characters.');
      return;
    }
    try {
      await adminApi.createSuperUser({
        full_name: fullName,
        email,
        password: newUserDraft.password,
        department: newUserDraft.department.trim() || 'Guest',
        role_id: newUserDraft.role_id || undefined,
      });
      setNewUserDraft({ full_name: '', email: '', password: '', department: 'Guest', role_id: '' });
      setNewUserError(null);
      setShowAddUser(false);
      await loadUsers();
      await loadSuper();
      showSuccess(`User created: ${fullName} (${email}).`);
    } catch (err) {
      setNewUserError(err instanceof Error ? err.message : 'Failed to create user.');
    }
  };

  const startEditUser = (target: SuperUser) => {
    setEditingUserId(target.id);
    setConfirmingDeactivateUserId(null);
    setUserEditError(null);
    setUserEditDraft({
      full_name: target.full_name,
      email: target.email,
      department: target.department ?? '',
      role_id: target.role_ids[0] ?? '',
      password: '',
    });
  };

  const handleSaveUser = async () => {
    if (!editingUserId) return;
    const fullName = userEditDraft.full_name.trim();
    const email = userEditDraft.email.trim();
    if (!fullName || !email) {
      setUserEditError('Full name and email are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setUserEditError('Please enter a valid email address.');
      return;
    }
    if (userEditDraft.password.length > 0 && userEditDraft.password.length < 8) {
      setUserEditError('New password must be at least 8 characters (or leave blank to keep it).');
      return;
    }
    try {
      await adminApi.updateSuperUser(editingUserId, {
        full_name: fullName,
        email,
        department: userEditDraft.department.trim(),
        role_id: userEditDraft.role_id || null,
        ...(userEditDraft.password ? { password: userEditDraft.password } : {}),
      });
      setEditingUserId(null);
      setUserEditError(null);
      await loadUsers();
      await loadSuper();
      showSuccess(`User updated: ${fullName}.`);
    } catch (err) {
      setUserEditError(err instanceof Error ? err.message : 'Failed to update user.');
    }
  };

  const handleSetUserActive = async (target: SuperUser, active: boolean) => {
    try {
      await adminApi.updateSuperUser(target.id, { is_active: active });
      setConfirmingDeactivateUserId(null);
      await loadUsers();
      await loadSuper();
      showSuccess(
        active
          ? `User activated: ${target.full_name} can sign in again.`
          : `User deactivated: ${target.full_name} can no longer sign in.`
      );
    } catch (err) {
      showActionError(err, 'Failed to update user status.');
    }
  };

  const handleCreateBooking = async () => {
    const validation = validateBookingDraft(newBookingDraft);
    if (validation) {
      setNewBookingError(validation);
      return;
    }
    try {
      await adminApi.createSuperReservation({
        property_id: newBookingDraft.property_id,
        guest_name: newBookingDraft.guest_name.trim(),
        guest_email: newBookingDraft.guest_email.trim(),
        check_in: newBookingDraft.check_in,
        check_out: newBookingDraft.check_out,
        guests_count: Number(newBookingDraft.guests_count),
        total_gbp: Number(newBookingDraft.total_gbp),
        source: newBookingDraft.source,
      });
      setNewBookingDraft({
        property_id: '',
        guest_name: '',
        guest_email: '',
        check_in: '',
        check_out: '',
        guests_count: '2',
        total_gbp: '',
        source: 'Direct',
      });
      setNewBookingError(null);
      setShowAddBooking(false);
      await loadBookings();
      await loadSuper();
      showSuccess(`Booking created for ${newBookingDraft.guest_name.trim()}.`);
    } catch (err) {
      setNewBookingError(err instanceof Error ? err.message : 'Failed to create booking.');
    }
  };

  const startEditBooking = (booking: SuperReservation) => {
    setEditingBookingId(booking.id);
    setConfirmingDeleteBookingId(null);
    setBookingEditError(null);
    setBookingEditDraft({
      property_id: booking.property_id,
      guest_name: booking.guest_name,
      guest_email: booking.guest_email,
      check_in: booking.check_in,
      check_out: booking.check_out,
      guests_count: String(booking.guests_count),
      total_gbp: String(booking.total_gbp),
      source: booking.source,
      status: booking.status,
    });
  };

  const handleSaveBooking = async () => {
    if (!editingBookingId) return;
    const validation = validateBookingDraft(bookingEditDraft);
    if (validation) {
      setBookingEditError(validation);
      return;
    }
    try {
      await adminApi.updateSuperReservation(editingBookingId, {
        property_id: bookingEditDraft.property_id,
        guest_name: bookingEditDraft.guest_name.trim(),
        guest_email: bookingEditDraft.guest_email.trim(),
        check_in: bookingEditDraft.check_in,
        check_out: bookingEditDraft.check_out,
        guests_count: Number(bookingEditDraft.guests_count),
        total_gbp: Number(bookingEditDraft.total_gbp),
        source: bookingEditDraft.source,
        status: bookingEditDraft.status,
      });
      setEditingBookingId(null);
      setBookingEditError(null);
      await loadBookings();
      await loadSuper();
      showSuccess(`Booking updated for ${bookingEditDraft.guest_name.trim()}.`);
    } catch (err) {
      setBookingEditError(err instanceof Error ? err.message : 'Failed to update booking.');
    }
  };

  const handleDeleteBooking = async (booking: SuperReservation) => {
    try {
      await adminApi.deleteSuperReservation(booking.id);
      setConfirmingDeleteBookingId(null);
      if (editingBookingId === booking.id) setEditingBookingId(null);
      await loadBookings();
      await loadSuper();
      showSuccess(`Booking deleted: ${booking.id} (${booking.guest_name}).`);
    } catch (err) {
      showActionError(err, 'Failed to delete booking.');
    }
  };

  useEffect(() => {
    const sync = () => {
      setCaretakers(loadCaretakerProfiles());
      if (getAdminToken()) {
        loadSuper()
          .then(() => loadUsersBookings())
          .catch(() => {});
      }
    };
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, [loadSuper, loadUsersBookings]);

  useEffect(() => {
    if (!getAdminToken()) return;
    adminApi
      .me()
      .then((res) => {
        setUser(res.user);
        return loadSuper().then(() => loadUsersBookings());
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Access denied');
      });
  }, [loadSuper, loadUsersBookings]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await adminApi.login(email, password);
      setAdminToken(res.token);
      setUser(res.user);
      await loadSuper();
      await loadUsersBookings();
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

        {actionBanner && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
            {actionBanner}
          </div>
        )}

        {actionError && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            {actionError}
          </div>
        )}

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
              { id: 'users', label: `Users (${users.length})`, icon: Users },
              { id: 'bookings', label: `Bookings (${bookings.length})`, icon: CalendarDays },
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

        {tab === 'users' && (
          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D0] pb-4 sm:flex-row sm:items-center">
              <h2 className="font-editorial text-2xl text-[#241B13]">
                Users &amp; Guest Accounts ({filteredUsers.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5B4632]" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search name, email, department, role..."
                    className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] py-2 pr-3 pl-9 text-xs text-[#241B13]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddUser((v) => !v);
                    setNewUserError(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#241B13] px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-[#F4D9A0] hover:bg-[#5B4632]"
                >
                  <Plus className="h-3.5 w-3.5" /> Add User
                </button>
              </div>
            </div>

            {showAddUser && (
              <div className="mt-4 rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Full Name
                    <input
                      type="text"
                      autoFocus
                      value={newUserDraft.full_name}
                      onChange={(e) => setNewUserDraft((d) => ({ ...d, full_name: e.target.value }))}
                      placeholder="e.g. Venkat Guru"
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Email
                    <input
                      type="email"
                      value={newUserDraft.email}
                      onChange={(e) => setNewUserDraft((d) => ({ ...d, email: e.target.value }))}
                      placeholder="name@example.com"
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Password
                    <input
                      type="password"
                      value={newUserDraft.password}
                      onChange={(e) => setNewUserDraft((d) => ({ ...d, password: e.target.value }))}
                      placeholder="At least 8 characters"
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Department
                    <input
                      type="text"
                      value={newUserDraft.department}
                      onChange={(e) => setNewUserDraft((d) => ({ ...d, department: e.target.value }))}
                      placeholder="Guest / Operations / Inventory..."
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Staff Role
                    <select
                      value={newUserDraft.role_id}
                      onChange={(e) => setNewUserDraft((d) => ({ ...d, role_id: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    >
                      <option value="">No staff role (Guest account)</option>
                      {roles.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name} ({r.scope})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                {newUserError && (
                  <p role="alert" className="mt-2 text-[11px] font-medium text-red-700">
                    {newUserError}
                  </p>
                )}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleCreateUser}
                    className="rounded-lg bg-[#241B13] px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#F4D9A0]"
                  >
                    Create User
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddUser(false);
                      setNewUserError(null);
                    }}
                    className="rounded-lg border border-[#EAE0D0] bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {editingUserId && (
              <div className="mt-4 rounded-xl border border-[#C8792C]/50 bg-[#FAF6EE] p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#C8792C]">Editing User</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Full Name
                    <input
                      type="text"
                      value={userEditDraft.full_name}
                      onChange={(e) => setUserEditDraft((d) => ({ ...d, full_name: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Email
                    <input
                      type="email"
                      value={userEditDraft.email}
                      onChange={(e) => setUserEditDraft((d) => ({ ...d, email: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Department
                    <input
                      type="text"
                      value={userEditDraft.department}
                      onChange={(e) => setUserEditDraft((d) => ({ ...d, department: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Staff Role
                    <select
                      value={userEditDraft.role_id}
                      disabled={editingUserId === user.id}
                      onChange={(e) => setUserEditDraft((d) => ({ ...d, role_id: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13] disabled:opacity-60"
                    >
                      <option value="">No staff role (Guest account)</option>
                      {roles.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name} ({r.scope})
                        </option>
                      ))}
                    </select>
                    {editingUserId === user.id && (
                      <span className="mt-1 block text-[10px] font-normal normal-case tracking-normal text-[#5B4632]">
                        Your own role cannot be changed here.
                      </span>
                    )}
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    New Password
                    <input
                      type="password"
                      value={userEditDraft.password}
                      onChange={(e) => setUserEditDraft((d) => ({ ...d, password: e.target.value }))}
                      placeholder="Leave blank to keep current"
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                </div>
                {userEditError && (
                  <p role="alert" className="mt-2 text-[11px] font-medium text-red-700">
                    {userEditError}
                  </p>
                )}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleSaveUser}
                    className="rounded-lg bg-[#241B13] px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#F4D9A0]"
                  >
                    Save User
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingUserId(null);
                      setUserEditError(null);
                    }}
                    className="rounded-lg border border-[#EAE0D0] bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE0D0] text-[11px] uppercase tracking-wider text-[#5B4632]">
                    <th className="py-3 pr-4">User</th>
                    <th className="py-3 pr-4">Department</th>
                    <th className="py-3 pr-4">Role</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 pr-4">Created</th>
                    <th className="py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE0D0]/60">
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-4 text-xs text-[#5B4632]">
                        No users found. Use &ldquo;+ Add User&rdquo; to create one.
                      </td>
                    </tr>
                  )}
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-[#FAF6EE]/60">
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#241B13]">{u.full_name}</p>
                        <p className="text-xs text-[#5B4632]">{u.email}</p>
                      </td>
                      <td className="py-3 pr-4 text-[#5B4632]">{u.department || '—'}</td>
                      <td className="py-3 pr-4 text-[#5B4632]">
                        {u.role_names.length > 0 ? u.role_names.join(', ') : 'Guest (no staff role)'}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                            u.is_active
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'border-red-200 bg-red-50 text-red-700'
                          }`}
                        >
                          {u.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#5B4632]">{u.created_at?.slice(0, 10) || '—'}</td>
                      <td className="py-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEditUser(u)}
                            className="rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
                          >
                            Edit
                          </button>
                          {u.id === user.id ? (
                            <Badge tone="gold">You</Badge>
                          ) : u.is_active ? (
                            confirmingDeactivateUserId === u.id ? (
                              <>
                                <span className="text-[10px] font-medium uppercase tracking-wider text-red-700">
                                  Deactivate?
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleSetUserActive(u, false)}
                                  className="rounded-lg bg-red-700 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white hover:bg-red-800"
                                >
                                  Yes, Deactivate
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmingDeactivateUserId(null)}
                                  className="rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
                                >
                                  Keep
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmingDeactivateUserId(u.id)}
                                className="rounded-lg border border-red-300 bg-[#FAF6EE] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-red-700 hover:bg-red-50"
                              >
                                Deactivate
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSetUserActive(u, true)}
                              className="rounded-lg border border-emerald-300 bg-[#FAF6EE] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-emerald-800 hover:bg-emerald-50"
                            >
                              Activate
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[11px] text-[#5B4632]">
              Deactivated users cannot sign in. Accounts are deactivated rather than deleted so audit history is
              preserved.
            </p>
          </section>
        )}

        {tab === 'bookings' && (
          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D0] pb-4 lg:flex-row lg:items-center">
              <h2 className="font-editorial text-2xl text-[#241B13]">
                Bookings &amp; Reservations ({filteredBookings.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:w-56">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5B4632]" />
                  <input
                    type="text"
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                    placeholder="Search guest, villa, booking ID..."
                    className="w-full rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] py-2 pr-3 pl-9 text-xs text-[#241B13]"
                  />
                </div>
                <select
                  value={bookingStatusFilter}
                  onChange={(e) => setBookingStatusFilter(e.target.value)}
                  aria-label="Filter bookings by status"
                  className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2 text-xs text-[#241B13]"
                >
                  <option value="All">All Statuses</option>
                  {BOOKING_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddBooking((v) => !v);
                    setNewBookingError(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#241B13] px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-[#F4D9A0] hover:bg-[#5B4632]"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Booking
                </button>
              </div>
            </div>

            {showAddBooking && (
              <div className="mt-4 rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] p-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Property
                    <select
                      value={newBookingDraft.property_id}
                      onChange={(e) =>
                        setNewBookingDraft((d) => ({
                          ...d,
                          property_id: e.target.value,
                          total_gbp: suggestedTotal(e.target.value, d.check_in, d.check_out) || d.total_gbp,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    >
                      <option value="">Select property</option>
                      {data.properties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatCurrencyGbp(p.nightly_rate_gbp)}/night)
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Guest Name
                    <input
                      type="text"
                      value={newBookingDraft.guest_name}
                      onChange={(e) => setNewBookingDraft((d) => ({ ...d, guest_name: e.target.value }))}
                      placeholder="e.g. Venkat Guru"
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Guest Email
                    <input
                      type="email"
                      value={newBookingDraft.guest_email}
                      onChange={(e) => setNewBookingDraft((d) => ({ ...d, guest_email: e.target.value }))}
                      placeholder="guest@example.com"
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Source
                    <select
                      value={newBookingDraft.source}
                      onChange={(e) => setNewBookingDraft((d) => ({ ...d, source: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    >
                      <option value="Direct">Direct</option>
                      <option value="OTA">OTA</option>
                    </select>
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Check-in
                    <input
                      type="date"
                      value={newBookingDraft.check_in}
                      onChange={(e) =>
                        setNewBookingDraft((d) => ({
                          ...d,
                          check_in: e.target.value,
                          total_gbp: suggestedTotal(d.property_id, e.target.value, d.check_out) || d.total_gbp,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Check-out
                    <input
                      type="date"
                      value={newBookingDraft.check_out}
                      onChange={(e) =>
                        setNewBookingDraft((d) => ({
                          ...d,
                          check_out: e.target.value,
                          total_gbp: suggestedTotal(d.property_id, d.check_in, e.target.value) || d.total_gbp,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Guests
                    <input
                      type="number"
                      min={1}
                      value={newBookingDraft.guests_count}
                      onChange={(e) => setNewBookingDraft((d) => ({ ...d, guests_count: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Total (£)
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={newBookingDraft.total_gbp}
                      onChange={(e) => setNewBookingDraft((d) => ({ ...d, total_gbp: e.target.value }))}
                      placeholder="Auto-filled from nightly rate"
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                </div>
                {nightsBetween(newBookingDraft.check_in, newBookingDraft.check_out) > 0 && (
                  <p
                    className={`mt-2 text-[11px] font-medium ${
                      nightsBetween(newBookingDraft.check_in, newBookingDraft.check_out) < 2
                        ? 'text-red-700'
                        : 'text-emerald-800'
                    }`}
                  >
                    {nightsBetween(newBookingDraft.check_in, newBookingDraft.check_out)} night(s)
                    {nightsBetween(newBookingDraft.check_in, newBookingDraft.check_out) < 2
                      ? ' — minimum stay is 2 nights'
                      : ''}
                  </p>
                )}
                {newBookingError && (
                  <p role="alert" className="mt-2 text-[11px] font-medium text-red-700">
                    {newBookingError}
                  </p>
                )}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleCreateBooking}
                    className="rounded-lg bg-[#241B13] px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#F4D9A0]"
                  >
                    Create Booking
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddBooking(false);
                      setNewBookingError(null);
                    }}
                    className="rounded-lg border border-[#EAE0D0] bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {editingBookingId && (
              <div className="mt-4 rounded-xl border border-[#C8792C]/50 bg-[#FAF6EE] p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#C8792C]">
                  Editing Booking {editingBookingId}
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Property
                    <select
                      value={bookingEditDraft.property_id}
                      onChange={(e) =>
                        setBookingEditDraft((d) => ({
                          ...d,
                          property_id: e.target.value,
                          total_gbp: suggestedTotal(e.target.value, d.check_in, d.check_out) || d.total_gbp,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    >
                      <option value="">Select property</option>
                      {data.properties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatCurrencyGbp(p.nightly_rate_gbp)}/night)
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Guest Name
                    <input
                      type="text"
                      value={bookingEditDraft.guest_name}
                      onChange={(e) => setBookingEditDraft((d) => ({ ...d, guest_name: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Guest Email
                    <input
                      type="email"
                      value={bookingEditDraft.guest_email}
                      onChange={(e) => setBookingEditDraft((d) => ({ ...d, guest_email: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Status
                    <select
                      value={bookingEditDraft.status}
                      onChange={(e) => setBookingEditDraft((d) => ({ ...d, status: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    >
                      {BOOKING_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Check-in
                    <input
                      type="date"
                      value={bookingEditDraft.check_in}
                      onChange={(e) =>
                        setBookingEditDraft((d) => ({
                          ...d,
                          check_in: e.target.value,
                          total_gbp: suggestedTotal(d.property_id, e.target.value, d.check_out) || d.total_gbp,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Check-out
                    <input
                      type="date"
                      value={bookingEditDraft.check_out}
                      onChange={(e) =>
                        setBookingEditDraft((d) => ({
                          ...d,
                          check_out: e.target.value,
                          total_gbp: suggestedTotal(d.property_id, d.check_in, e.target.value) || d.total_gbp,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Guests
                    <input
                      type="number"
                      min={1}
                      value={bookingEditDraft.guests_count}
                      onChange={(e) => setBookingEditDraft((d) => ({ ...d, guests_count: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                    />
                  </label>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#5B4632]">
                    Total (£) · Source
                    <div className="mt-1 flex gap-2">
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={bookingEditDraft.total_gbp}
                        onChange={(e) => setBookingEditDraft((d) => ({ ...d, total_gbp: e.target.value }))}
                        className="w-full rounded-xl border border-[#EAE0D0] bg-white px-3 py-2 text-sm text-[#241B13]"
                      />
                      <select
                        value={bookingEditDraft.source}
                        onChange={(e) => setBookingEditDraft((d) => ({ ...d, source: e.target.value }))}
                        aria-label="Booking source"
                        className="rounded-xl border border-[#EAE0D0] bg-white px-2 py-2 text-sm text-[#241B13]"
                      >
                        <option value="Direct">Direct</option>
                        <option value="OTA">OTA</option>
                      </select>
                    </div>
                  </label>
                </div>
                {bookingEditError && (
                  <p role="alert" className="mt-2 text-[11px] font-medium text-red-700">
                    {bookingEditError}
                  </p>
                )}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleSaveBooking}
                    className="rounded-lg bg-[#241B13] px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#F4D9A0]"
                  >
                    Save Booking
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBookingId(null);
                      setBookingEditError(null);
                    }}
                    className="rounded-lg border border-[#EAE0D0] bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#EAE0D0] text-[11px] uppercase tracking-wider text-[#5B4632]">
                    <th className="py-3 pr-4">Booking</th>
                    <th className="py-3 pr-4">Guest</th>
                    <th className="py-3 pr-4">Property</th>
                    <th className="py-3 pr-4">Dates</th>
                    <th className="py-3 pr-4">Guests</th>
                    <th className="py-3 pr-4">Source</th>
                    <th className="py-3 pr-4">Total</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE0D0]/60">
                  {filteredBookings.length === 0 && (
                    <tr>
                      <td colSpan={9} className="py-4 text-xs text-[#5B4632]">
                        No bookings found. Use &ldquo;+ Add Booking&rdquo; to create one.
                      </td>
                    </tr>
                  )}
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-[#FAF6EE]/60">
                      <td className="py-3 pr-4 font-mono text-xs text-[#5B4632]">{b.id}</td>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#241B13]">{b.guest_name}</p>
                        <p className="text-xs text-[#5B4632]">{b.guest_email}</p>
                      </td>
                      <td className="py-3 pr-4 text-[#5B4632]">{b.property_name}</td>
                      <td className="whitespace-nowrap py-3 pr-4 text-[#5B4632]">
                        {b.check_in} → {b.check_out}
                        <span className="block text-[11px]">
                          {nightsBetween(b.check_in, b.check_out)} night(s)
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-[#5B4632]">{b.guests_count}</td>
                      <td className="py-3 pr-4 text-[#5B4632]">{b.source}</td>
                      <td className="whitespace-nowrap py-3 pr-4 font-medium text-[#241B13]">
                        {formatCurrencyGbp(b.total_gbp)}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                            BOOKING_STATUS_CLASSES[b.status] ??
                            'border-[#EAE0D0] bg-[#FAF6EE] text-[#5B4632]'
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEditBooking(b)}
                            className="whitespace-nowrap rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
                          >
                            Edit
                          </button>
                          {confirmingDeleteBookingId === b.id ? (
                            <>
                              <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-wider text-red-700">
                                Delete booking?
                              </span>
                              <button
                                type="button"
                                onClick={() => handleDeleteBooking(b)}
                                className="whitespace-nowrap rounded-lg bg-red-700 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white hover:bg-red-800"
                              >
                                Yes, Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmingDeleteBookingId(null)}
                                className="whitespace-nowrap rounded-lg border border-[#EAE0D0] bg-[#FAF6EE] px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-[#5B4632] hover:border-[#5B4632]"
                              >
                                Keep
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmingDeleteBookingId(b.id)}
                              aria-label={`Delete booking ${b.id}`}
                              title="Delete booking"
                              className="rounded-lg border border-red-300 bg-[#FAF6EE] p-1.5 text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          )}
                        </div>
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

        {tab === 'alerts' && (() => {
          const villaNames = Array.from(new Set(data.alerts.map((a) => a.property_name)));
          const categories = Array.from(new Set(data.alerts.map((a) => a.category)));
          const filteredAlerts = data.alerts.filter(
            (a) =>
              (alertVillaFilter === 'All' || a.property_name === alertVillaFilter) &&
              (alertCategoryFilter === 'All' || a.category === alertCategoryFilter)
          );
          return (
          <section className="rounded-2xl border border-[#EAE0D0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-8px_rgba(36,27,19,0.08)]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D0] pb-4 sm:flex-row sm:items-center">
              <h2 className="font-editorial text-2xl text-[#241B13]">
                Operational Alerts Across All Villas ({filteredAlerts.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                <select
                  value={alertVillaFilter}
                  onChange={(e) => setAlertVillaFilter(e.target.value)}
                  className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2 text-xs text-[#241B13]"
                >
                  <option value="All">All Villas</option>
                  {villaNames.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
                <select
                  value={alertCategoryFilter}
                  onChange={(e) => setAlertCategoryFilter(e.target.value)}
                  className="rounded-xl border border-[#EAE0D0] bg-[#FAF6EE] px-3 py-2 text-xs text-[#241B13]"
                >
                  <option value="All">All Categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {filteredAlerts.map((a) => (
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
                  <span
                    className={`rounded-xl border px-3 py-1.5 text-xs font-medium uppercase tracking-wider ${
                      a.status === 'Resolved'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : a.status === 'Acknowledged' || a.status === 'In Progress'
                          ? 'border-amber-200 bg-amber-50 text-amber-900'
                          : 'border-red-200 bg-red-50 text-red-900'
                    }`}
                  >
                    {a.status === 'Open' ? 'Action Required' : a.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
          );
        })()}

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
