const API_BASE = 'http://localhost:4000/api';
const TOKEN_KEY = 'aureva_admin_token';

export function getAdminToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAdminToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  department: string;
  roles: Array<{ id: string; name: string; scope: 'operations' | 'super' }>;
}

export const adminApi = {
  login: (email: string, password: string) =>
    request<{ token: string; user: AdminUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<{ user: AdminUser }>('/auth/me'),

  // Operations Admin
  getOpsDashboard: () =>
    request<{
      kpis: Record<string, number>;
      shortages: Array<{
        room_id: string;
        room_name: string;
        property_name: string;
        item_id: string;
        item_name: string;
        required_quantity: number;
        available_clean: number;
        shortage: number;
      }>;
    }>('/ops/dashboard'),
  getOpsInventory: () =>
    request<{
      stock: Array<{
        id: string;
        item_id: string;
        location_id: string;
        sku: string;
        item_name: string;
        unit: string;
        category_name: string;
        location_name: string;
        location_type: string;
        quantity_available: number;
        quantity_dirty: number;
        quantity_damaged: number;
      }>;
    }>('/ops/inventory'),
  transferStock: (payload: {
    itemId: string;
    fromLocationId: string;
    toLocationId: string;
    quantity: number;
  }) =>
    request<{ ok: true; txId: string }>('/ops/inventory/transfer', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getOpsAlerts: () =>
    request<{
      alerts: Array<{
        id: string;
        property_name: string;
        room_name: string | null;
        category: string;
        description: string;
        expected_value: string | null;
        actual_value: string | null;
        shortage_or_fault: string | null;
        priority: 'CRITICAL' | 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW';
        assigned_name: string | null;
        status: 'Open' | 'Acknowledged' | 'In Progress' | 'Resolved';
      }>;
    }>('/ops/alerts'),
  updateAlertStatus: (id: string, status: string) =>
    request<{ ok: true }>(`/ops/alerts/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  getOpsAssets: () =>
    request<{
      assets: Array<{
        id: string;
        property_name: string;
        room_name: string | null;
        name: string;
        brand: string;
        model: string;
        status: string;
      }>;
    }>('/ops/assets'),
  updateAssetStatus: (id: string, status: string) =>
    request<{ ok: true }>(`/ops/assets/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  getOpsProperties: () =>
    request<{
      properties: Array<{
        id: string;
        name: string;
        address: string;
        region: string;
        bedrooms: number;
        max_guests: number;
        status: string;
      }>;
      rooms: Array<{
        id: string;
        property_id: string;
        name: string;
        room_type: string;
        cleaning_status: string;
        inventory_status: string;
        maintenance_status: string;
        next_guest_arrival: string | null;
      }>;
    }>('/ops/properties'),
  getOpsHousekeeping: () =>
    request<{
      tasks: Array<{
        id: string;
        property_name: string;
        room_name: string;
        task_type: string;
        status: string;
        assignee_name: string | null;
        checklist_completed: number;
      }>;
    }>('/ops/housekeeping'),
  updateHousekeeping: (id: string, payload: { status?: string; checklist_completed?: boolean }) =>
    request<{ ok: true }>(`/ops/housekeeping/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  getOpsLaundry: () =>
    request<{
      records: Array<{
        id: string;
        property_name: string;
        item_name: string;
        quantity: number;
        stage: string;
      }>;
    }>('/ops/laundry'),
  updateLaundry: (id: string, stage: string) =>
    request<{ ok: true }>(`/ops/laundry/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ stage }),
    }),
  getOpsMaintenance: () =>
    request<{
      requests: Array<{
        id: string;
        property_name: string;
        room_name: string | null;
        category: string;
        title: string;
        priority: string;
        status: string;
      }>;
    }>('/ops/maintenance'),
  updateMaintenance: (id: string, status: string) =>
    request<{ ok: true }>(`/ops/maintenance/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  getOpsTasks: () =>
    request<{
      tasks: Array<{
        id: string;
        property_name: string;
        room_name: string | null;
        category: string;
        description: string;
        priority: string;
        status: string;
        assignee_name: string | null;
      }>;
    }>('/ops/tasks'),
  updateTask: (id: string, status: string) =>
    request<{ ok: true }>(`/ops/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  getMessages: () =>
    request<{
      messages: Array<{
        id: string;
        sender_name: string;
        department: string;
        body: string;
        created_at: string;
      }>;
    }>('/ops/conversations/CONV-VILLA01/messages'),
  sendMessage: (body: string) =>
    request<{ ok: true; id: string }>('/ops/conversations/CONV-VILLA01/messages', {
      method: 'POST',
      body: JSON.stringify({ body }),
    }),

  // Super Admin
  getSuperDashboard: () =>
    request<{
      kpis: { totalProperties: number; unresolvedAlerts: number; staffCount: number };
      properties: Array<{
        id: string;
        name: string;
        region: string;
        nightly_rate_gbp: number;
        status: string;
        is_published: number;
        manager_name: string | null;
        manager_email: string | null;
      }>;
      alerts: Array<{
        id: string;
        property_name: string;
        room_name: string | null;
        category: string;
        description: string;
        shortage_or_fault: string | null;
        assigned_name: string | null;
        priority: string;
        status: string;
      }>;
      staff: Array<{
        id: string;
        email: string;
        full_name: string;
        department: string;
        role_name: string;
        scope: string;
      }>;
      auditLogs: Array<{
        id: string;
        full_name: string | null;
        action: string;
        entity_type: string;
        details: string;
        created_at: string;
      }>;
    }>('/super/dashboard'),
  updateSuperProperty: (id: string, payload: { nightly_rate_gbp?: number; status?: string }) =>
    request<{ ok: true }>(`/super/properties/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  // Super Admin — Users maintenance
  getSuperUsers: () =>
    request<{ users: SuperUser[] }>('/super/users'),
  createSuperUser: (payload: {
    full_name: string;
    email: string;
    password: string;
    department?: string;
    role_id?: string;
  }) =>
    request<{ ok: true; id: string }>('/super/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateSuperUser: (
    id: string,
    payload: {
      full_name?: string;
      email?: string;
      department?: string;
      is_active?: boolean;
      password?: string;
      role_id?: string | null;
    }
  ) =>
    request<{ ok: true }>(`/super/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  getSuperRoles: () => request<{ roles: SuperRole[] }>('/super/roles'),

  // Super Admin — Bookings maintenance
  getSuperReservations: () => request<{ reservations: SuperReservation[] }>('/super/reservations'),
  createSuperReservation: (payload: {
    property_id: string;
    guest_name: string;
    guest_email: string;
    check_in: string;
    check_out: string;
    guests_count: number;
    total_gbp: number;
    source: string;
  }) =>
    request<{ ok: true; id: string }>('/super/reservations', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateSuperReservation: (
    id: string,
    payload: {
      property_id?: string;
      guest_name?: string;
      guest_email?: string;
      check_in?: string;
      check_out?: string;
      guests_count?: number;
      total_gbp?: number;
      source?: string;
      status?: string;
    }
  ) =>
    request<{ ok: true }>(`/super/reservations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteSuperReservation: (id: string) =>
    request<{ ok: true }>(`/super/reservations/${id}`, { method: 'DELETE' }),
};

export interface SuperUser {
  id: string;
  email: string;
  full_name: string;
  department: string | null;
  is_active: number;
  created_at: string;
  role_ids: string[];
  role_names: string[];
  role_scopes: string[];
}

export interface SuperRole {
  id: string;
  name: string;
  scope: string;
  description: string | null;
}

export interface SuperReservation {
  id: string;
  property_id: string;
  guest_id: string;
  check_in: string;
  check_out: string;
  guests_count: number;
  total_gbp: number;
  paid_gbp?: number;
  source: string;
  status: string;
  created_at?: string;
  property_name: string;
  guest_name: string;
  guest_email: string;
}
