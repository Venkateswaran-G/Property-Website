import type { CountryMoodBoard } from '@/data/moodBoards';

export type PropertyType =
  | 'Country Estate'
  | 'Coastal Sanctuary'
  | 'Highland Lodge'
  | 'Architectural Manor'
  | 'Townhouse Residence';

export type UKRegion =
  | 'Cotswolds'
  | 'Cornwall'
  | 'Scottish Highlands'
  | 'Lake District'
  | 'Surrey Hills'
  | 'Northumberland'
  | 'Leicestershire'
  | 'London';

export interface VillaRoom {
  id: string;
  floor: string;
  name: string;
  description: string;
  bedConfiguration?: string;
}

export interface VillaReview {
  id: string;
  guestName: string;
  stayDate: string;
  rating: number;
  title: string;
  comment: string;
  location: string;
}

export interface Villa {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  location: string;
  region: UKRegion;
  propertyType: PropertyType;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  nightlyRateGbp: number;
  minimumNights: number;
  cleaningFeeGbp: number;
  featured: boolean;
  hasWalkthrough: boolean;
  heroImage: string;
  gallery: string[];
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  amenities: string[];
  rooms: VillaRoom[];
  houseRules: string[];
  checkInTime: string;
  checkOutTime: string;
  accessibilityNotes: string;
  cancellationPolicy: string;
  nearbyAttractions: string[];
  unavailableDates: string[];
  rating: number;
  reviewCount: number;
  reviews: VillaReview[];
  moodBoard?: CountryMoodBoard;
}

export interface VillaFilterParams {
  search?: string;
  region?: UKRegion | 'All';
  propertyType?: PropertyType | 'All';
  minGuests?: number;
  amenities?: string[];
  checkIn?: string;
  checkOut?: string;
  sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'guests-desc';
}
