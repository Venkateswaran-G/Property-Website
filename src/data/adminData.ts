import { VILLAS_DATA } from '@/data/villas';

export type ReservationStatus = 'Confirmed' | 'Pending' | 'Checked-In' | 'Checked-Out' | 'Cancelled';
export type BookingSource = 'Direct' | 'OTA';
export type PropertyOpStatus = 'Available' | 'Occupied' | 'Maintenance';

export interface AdminReservation {
  id: string;
  villaId: string;
  villaName: string;
  guestName: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  nights: number;
  guests: number;
  totalGbp: number;
  paidGbp: number;
  source: BookingSource;
  status: ReservationStatus;
}

export interface MaintenanceTicket {
  id: string;
  villaId: string;
  villaName: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Resolved';
  reportedAt: string;
}

export interface HousekeepingTask {
  id: string;
  villaId: string;
  villaName: string;
  task: string;
  assignee: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  dueDate: string;
}

export interface ManagedProperty {
  id: string;
  slug: string;
  name: string;
  location: string;
  region: string;
  thumbnail: string;
  bedrooms: number;
  maxGuests: number;
  nightlyRateGbp: number;
  status: PropertyOpStatus;
  available: boolean;
  lastUpdated: string;
}

export const INITIAL_MANAGED_PROPERTIES: ManagedProperty[] = VILLAS_DATA.map((v, idx) => ({
  id: v.id.toUpperCase(),
  slug: v.slug,
  name: v.name,
  location: v.location,
  region: v.region,
  thumbnail: v.heroImage,
  bedrooms: v.bedrooms,
  maxGuests: v.maxGuests,
  nightlyRateGbp: v.nightlyRateGbp,
  status: idx % 5 === 1 ? 'Occupied' : idx === 6 ? 'Maintenance' : 'Available',
  available: idx % 5 !== 1 && idx !== 6,
  lastUpdated: '2026-12-08',
}));

export const INITIAL_RESERVATIONS: AdminReservation[] = [
  {
    id: 'RES-2601',
    villaId: 'VILLA-01',
    villaName: 'Ashbourne Manor',
    guestName: 'Eleanor Vance',
    checkIn: '2026-12-09',
    checkOut: '2026-12-14',
    nights: 5,
    guests: 8,
    totalGbp: 14250,
    paidGbp: 14250,
    source: 'Direct',
    status: 'Checked-In',
  },
  {
    id: 'RES-2602',
    villaId: 'VILLA-02',
    villaName: 'Penryn Cliff House',
    guestName: 'Julian Sterling',
    checkIn: '2026-12-10',
    checkOut: '2026-12-15',
    nights: 5,
    guests: 6,
    totalGbp: 12000,
    paidGbp: 6000,
    source: 'Direct',
    status: 'Confirmed',
  },
  {
    id: 'RES-2603',
    villaId: 'VILLA-03',
    villaName: 'Loch Tay Boathouse',
    guestName: 'Camille Laurent',
    checkIn: '2026-12-11',
    checkOut: '2026-12-16',
    nights: 5,
    guests: 4,
    totalGbp: 9750,
    paidGbp: 0,
    source: 'OTA',
    status: 'Pending',
  },
  {
    id: 'RES-2604',
    villaId: 'VILLA-04',
    villaName: 'Windermere Glass Pavilion',
    guestName: 'Marcus Thorne',
    checkIn: '2026-12-04',
    checkOut: '2026-12-09',
    nights: 5,
    guests: 6,
    totalGbp: 11000,
    paidGbp: 11000,
    source: 'Direct',
    status: 'Checked-Out',
  },
  {
    id: 'RES-2605',
    villaId: 'VILLA-05',
    villaName: 'Aldeburgh Salt Marsh House',
    guestName: 'Sophia Chen',
    checkIn: '2026-12-12',
    checkOut: '2026-12-18',
    nights: 6,
    guests: 8,
    totalGbp: 13800,
    paidGbp: 13800,
    source: 'OTA',
    status: 'Confirmed',
  },
  {
    id: 'RES-2606',
    villaId: 'VILLA-08',
    villaName: 'Dartmoor Granite Hall',
    guestName: 'Oliver Bennett',
    checkIn: '2026-11-28',
    checkOut: '2026-12-03',
    nights: 5,
    guests: 10,
    totalGbp: 12500,
    paidGbp: 12500,
    source: 'Direct',
    status: 'Checked-Out',
  },
  {
    id: 'RES-2607',
    villaId: 'VILLA-10',
    villaName: 'St Ives Horizon Villa',
    guestName: 'Claire Dubois',
    checkIn: '2026-12-15',
    checkOut: '2026-12-19',
    nights: 4,
    guests: 4,
    totalGbp: 8400,
    paidGbp: 0,
    source: 'OTA',
    status: 'Cancelled',
  },
  {
    id: 'RES-2608',
    villaId: 'VILLA-12',
    villaName: 'Kensington Mews Residence',
    guestName: 'Henrik Lindqvist',
    checkIn: '2026-12-09',
    checkOut: '2026-12-13',
    nights: 4,
    guests: 4,
    totalGbp: 9600,
    paidGbp: 4800,
    source: 'Direct',
    status: 'Checked-In',
  },
];

export const INITIAL_MAINTENANCE: MaintenanceTicket[] = [
  {
    id: 'MNT-401',
    villaId: 'VILLA-07',
    villaName: 'Holker Limestone Grange',
    title: 'Pool heat-pump pressure calibration',
    priority: 'High',
    status: 'In Progress',
    reportedAt: '2026-12-08',
  },
  {
    id: 'MNT-402',
    villaId: 'VILLA-01',
    villaName: 'Ashbourne Manor',
    title: 'Orangery automated blind sensor check',
    priority: 'Low',
    status: 'Open',
    reportedAt: '2026-12-09',
  },
];

export const INITIAL_HOUSEKEEPING: HousekeepingTask[] = [
  {
    id: 'HK-801',
    villaId: 'VILLA-04',
    villaName: 'Windermere Glass Pavilion',
    task: 'Full turnover & linen refresh',
    assignee: 'Hannah M.',
    status: 'Pending',
    dueDate: '2026-12-09',
  },
  {
    id: 'HK-802',
    villaId: 'VILLA-02',
    villaName: 'Penryn Cliff House',
    task: 'Pre-arrival welcome hamper & floral staging',
    assignee: 'David R.',
    status: 'Pending',
    dueDate: '2026-12-10',
  },
  {
    id: 'HK-803',
    villaId: 'VILLA-12',
    villaName: 'Kensington Mews Residence',
    task: 'Mid-stay evening turndown service',
    assignee: 'Priya S.',
    status: 'Completed',
    dueDate: '2026-12-09',
  },
];
