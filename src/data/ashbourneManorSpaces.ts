export type ManorFloor = 'exterior' | 'ground' | 'first';

export interface ManorSpace {
  id: string;
  order: number;
  floor: ManorFloor;
  floorLabel: string;
  name: string;
  shortDescription: string;
  features: string[];
  dimensions?: string;
  /** Eye-level camera position [x, y, z] inside this space */
  cameraPosition: [number, number, number];
  /** Target point [x, y, z] the camera looks toward upon entering */
  lookAt: [number, number, number];
  /** Axis-aligned bounding box [minX, maxX, minZ, maxZ, floorY] to detect current space */
  zoneBounds: {
    minX: number;
    maxX: number;
    minZ: number;
    maxZ: number;
    minY: number;
    maxY: number;
  };
  photoUrl: string;
}

export interface ManorHotspot {
  id: string;
  spaceId: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  dimensions?: string;
  position: [number, number, number];
  photoUrl?: string;
}

export interface DoorwayTrigger {
  id: string;
  label: string;
  targetSpaceId: string;
  position: [number, number, number];
  radius: number;
}

/**
 * Spatial coordinate system for Ashbourne Manor (1 unit = 1 metre):
 * - Exterior Front Approach: Z = +14 to +28, Y = 0
 * - Front Entrance Porch & Main Door: X = 0, Z = +10.2, Y = 0
 * - Ground Floor Interior (Y = 0, ceiling = 3.6m):
 *   - Entrance Hall: X [-4, 4], Z [2, 10]
 *   - Main Staircase: X [-2.5, 2.5], Z [-2, 2] (rises from Y=0 at Z=+2 to Y=3.8 at Z=-4)
 *   - Great Drawing Room (West Wing): X [-14, -4], Z [0, 10]
 *   - Orangery & Chef Kitchen (East Wing): X [4, 15], Z [0, 10]
 *   - Ground-Floor Guest Suite (West Rear): X [-14, -4], Z [-10, 0]
 *   - Heated Indoor Pool & Sauna Pavilion (East Rear): X [4, 16], Z [-12, 0]
 * - First Floor Interior (Y = 3.8, ceiling = 7.2m):
 *   - First-Floor Oak Gallery Landing: X [-4, 4], Z [-4, 4]
 *   - Principal Valley Suite & Copper Bath (West Wing): X [-14, -4], Z [-6, 10]
 *   - South Garden Suites — Bedrooms 2, 3 & 4 (East Wing): X [4, 15], Z [-6, 10]
 * - Rear Outdoor Experience (Y = 0):
 *   - South Parterre Terrace & Outdoor Dining: X [-14, 14], Z [-18, -10]
 *   - Rear Walled Garden & Wide-Angle View: X [-22, 22], Z [-32, -18]
 */
export const MANOR_SPACES: ManorSpace[] = [
  {
    id: 'exterior-approach',
    order: 1,
    floor: 'exterior',
    floorLabel: 'Arrival',
    name: 'Exterior Approach',
    shortDescription:
      'Seventeenth-century Cotswold limestone facade set behind wrought-iron gates in the Windrush Valley.',
    features: ['Grade II listed honey limestone', '42 acres of private parkland', 'Gravel carriage sweep'],
    cameraPosition: [0, 1.75, 22],
    lookAt: [0, 3.2, 8],
    zoneBounds: { minX: -25, maxX: 25, minZ: 11.5, maxZ: 35, minY: -1, maxY: 12 },
    photoUrl: '/Ashbourne%20Manor%20villa/Arrival.jpg',
  },
  {
    id: 'front-porch',
    order: 2,
    floor: 'exterior',
    floorLabel: 'Arrival',
    name: 'Entrance Porch & Main Door',
    shortDescription:
      'Carved stone portico framing twin English oak doors that open into the flagstone hall.',
    features: ['Hand-carved Cotswold stone arch', 'Double English oak entrance doors', 'Bronze lantern lighting'],
    cameraPosition: [0, 1.7, 11.2],
    lookAt: [0, 1.7, 6],
    zoneBounds: { minX: -3.5, maxX: 3.5, minZ: 10.0, maxZ: 11.5, minY: -0.5, maxY: 4 },
    photoUrl: '/Ashbourne%20Manor%20villa/Arrival.jpg',
  },
  {
    id: 'entrance-hall',
    order: 3,
    floor: 'ground',
    floorLabel: 'Ground Floor',
    name: 'Entrance Hall',
    shortDescription:
      'Double-height reception hall with honed limestone flagstones, oak panelling, and sightlines to the main staircase.',
    features: ['Honed Cotswold flagstones', 'Seventeenth-century oak panelling', 'Direct gallery sightlines'],
    dimensions: '8.0m × 8.0m',
    cameraPosition: [0, 1.7, 7.6],
    lookAt: [0, 1.7, 0],
    zoneBounds: { minX: -4, maxX: 4, minZ: 2.2, maxZ: 10.0, minY: -0.5, maxY: 3.6 },
    photoUrl: '/Ashbourne%20Manor%20villa/Enterance.jpg',
  },
  {
    id: 'drawing-room',
    order: 4,
    floor: 'ground',
    floorLabel: 'Ground Floor',
    name: 'The Great Drawing Room',
    shortDescription:
      'Formal living room featuring mullioned garden windows, an open limestone hearth, and bespoke linen seating.',
    features: ['Open limestone fireplace', 'Mullioned south-facing windows', 'Curated British art'],
    dimensions: '10.0m × 9.0m',
    cameraPosition: [-8.5, 1.7, 5.2],
    lookAt: [-13.5, 1.5, 5.2],
    zoneBounds: { minX: -14, maxX: -4, minZ: 0.2, maxZ: 10.0, minY: -0.5, maxY: 3.6 },
    photoUrl: '/Ashbourne%20Manor%20villa/Living%20spaces.jpg',
  },
  {
    id: 'orangery-kitchen',
    order: 5,
    floor: 'ground',
    floorLabel: 'Ground Floor',
    name: 'Orangery & Chef Kitchen',
    shortDescription:
      'Sunlit vaulted glass dining hall seating fourteen guests alongside a bespoke oak island and chef’s kitchen.',
    features: ['14-seat oak dining table', 'Bespoke limestone & oak island', 'Vaulted glass roof'],
    dimensions: '11.0m × 9.5m',
    cameraPosition: [9.0, 1.7, 5.5],
    lookAt: [11.5, 1.4, 2.5],
    zoneBounds: { minX: 4, maxX: 15, minZ: 0.2, maxZ: 10.0, minY: -0.5, maxY: 3.6 },
    photoUrl: '/Ashbourne%20Manor%20villa/Living%20spaces.jpg',
  },
  {
    id: 'ground-guest-suite',
    order: 6,
    floor: 'ground',
    floorLabel: 'Ground Floor',
    name: 'Ground-Floor Guest Suite',
    shortDescription:
      'Step-free garden-level bedroom suite with king bed, quiet linen palette, and private terrace access.',
    features: ['Step-free terrace access', 'King four-poster bed', 'Private limestone en-suite'],
    dimensions: '9.0m × 8.5m',
    cameraPosition: [-8.5, 1.7, -4.5],
    lookAt: [-12.0, 1.4, -5.5],
    zoneBounds: { minX: -14, maxX: -4, minZ: -10.0, maxZ: 0.2, minY: -0.5, maxY: 3.6 },
    photoUrl: '/Ashbourne%20Manor%20villa/Upper%20floor.jpg',
  },
  {
    id: 'pool-pavilion',
    order: 7,
    floor: 'ground',
    floorLabel: 'Ground Floor',
    name: 'Heated Indoor Pool Pavilion',
    shortDescription:
      'Twenty-metre heated indoor limestone pool with cedar sauna and folding doors to the south terrace.',
    features: ['20m heated indoor pool', 'Cedar wood-fired sauna', 'Limestone poolside loungers'],
    dimensions: '12.0m × 11.5m',
    cameraPosition: [9.5, 1.7, -3.5],
    lookAt: [10.0, 1.0, -8.5],
    zoneBounds: { minX: 4, maxX: 16, minZ: -11.5, maxZ: 0.2, minY: -0.5, maxY: 3.6 },
    photoUrl: '/Ashbourne%20Manor%20villa/Outdoor%20spaces.jpg',
  },
  {
    id: 'staircase-ascent',
    order: 8,
    floor: 'first',
    floorLabel: 'First Floor',
    name: 'Main Staircase & Upper Landing',
    shortDescription:
      'Hand-turned English oak staircase ascending to the gallery landing above the entrance hall.',
    features: ['Wide-plank English oak treads', 'Hand-carved balustrade', 'Gallery overlook'],
    cameraPosition: [0, 5.5, -1.5],
    lookAt: [0, 5.2, 4.0],
    zoneBounds: { minX: -4, maxX: 4, minZ: -5.0, maxZ: 4.5, minY: 3.0, maxY: 8.0 },
    photoUrl: '/Ashbourne%20Manor%20villa/Enterance.jpg',
  },
  {
    id: 'principal-suite',
    order: 9,
    floor: 'first',
    floorLabel: 'First Floor',
    name: 'Principal Valley Suite',
    shortDescription:
      'Super-king four-poster sanctuary with bespoke oak dressing area and Windrush Valley views.',
    features: ['Super-king four-poster bed', 'Walk-in oak dressing room', 'Dual-aspect valley views'],
    dimensions: '10.0m × 8.5m',
    cameraPosition: [-8.5, 5.5, 4.5],
    lookAt: [-12.5, 5.0, 4.5],
    zoneBounds: { minX: -14, maxX: -4, minZ: 0.5, maxZ: 10.0, minY: 3.4, maxY: 8.0 },
    photoUrl: '/Ashbourne%20Manor%20villa/Upper%20floor.jpg',
  },
  {
    id: 'principal-ensuite',
    order: 10,
    floor: 'first',
    floorLabel: 'First Floor',
    name: 'Principal Copper Bath Ensuite',
    shortDescription:
      'Freestanding hand-hammered copper soaking tub, twin limestone vanities, and walk-in rain shower.',
    features: ['Freestanding copper bathtub', 'Honed marble twin vanities', 'Heated limestone floor'],
    dimensions: '6.5m × 5.5m',
    cameraPosition: [-8.5, 5.5, -2.8],
    lookAt: [-11.5, 4.9, -4.0],
    zoneBounds: { minX: -14, maxX: -4, minZ: -6.5, maxZ: 0.5, minY: 3.4, maxY: 8.0 },
    photoUrl: '/Ashbourne%20Manor%20villa/Upper%20floor.jpg',
  },
  {
    id: 'south-garden-suites',
    order: 11,
    floor: 'first',
    floorLabel: 'First Floor',
    name: 'South Garden Suites (Bedrooms 2–4)',
    shortDescription:
      'Three quiet upper-floor guest suites overlooking the south parterre gardens, each with limestone en-suite.',
    features: ['Three king-size guest suites', 'Limestone en-suite wet rooms', 'Parterre garden aspect'],
    dimensions: '11.0m × 15.0m',
    cameraPosition: [9.0, 5.5, 3.5],
    lookAt: [12.5, 5.0, 3.5],
    zoneBounds: { minX: 4, maxX: 15, minZ: -6.5, maxZ: 10.0, minY: 3.4, maxY: 8.0 },
    photoUrl: '/Ashbourne%20Manor%20villa/Upper%20floor.jpg',
  },
  {
    id: 'south-terrace',
    order: 12,
    floor: 'exterior',
    floorLabel: 'Outdoor Experience',
    name: 'South Parterre Terrace & Outdoor Dining',
    shortDescription:
      'Sunlit Cotswold stone terrace with al-fresco dining table, lounge seating, and views across 42 private acres.',
    features: ['Al-fresco dining for 14', 'Boxwood parterre borders', 'Direct access from Orangery & Pool'],
    cameraPosition: [2.0, 1.7, -14.5],
    lookAt: [0, 1.5, -22.0],
    zoneBounds: { minX: -16, maxX: 16, minZ: -19.0, maxZ: -10.5, minY: -0.5, maxY: 6.0 },
    photoUrl: '/Ashbourne%20Manor%20villa/Outdoor%20spaces.jpg',
  },
  {
    id: 'rear-garden-finale',
    order: 13,
    floor: 'exterior',
    floorLabel: 'Outdoor Experience',
    name: 'Rear Walled Garden & Estate Panorama',
    shortDescription:
      'Wide-angle view of Ashbourne Manor’s south elevation framed by ancient parkland oaks and walled gardens.',
    features: ['42 acres of private parkland', 'Walled kitchen garden', 'Full south elevation view'],
    cameraPosition: [0, 2.1, -25.5],
    lookAt: [0, 3.2, -6.0],
    zoneBounds: { minX: -30, maxX: 30, minZ: -38.0, maxZ: -19.0, minY: -0.5, maxY: 12.0 },
    photoUrl: '/Ashbourne%20Manor%20villa/Outdoor%20spaces.jpg',
  },
];

export const MANOR_HOTSPOTS: ManorHotspot[] = [
  {
    id: 'hs-hearth',
    spaceId: 'drawing-room',
    title: 'Seventeenth-Century Limestone Hearth',
    subtitle: 'Architectural Focal Point',
    description:
      'Hand-dressed Oxfordshire limestone fireplace restored to original manor proportions, anchoring the formal drawing room.',
    features: ['Original 1680s stone surround', 'Seasoned estate oak logs', 'Paired with bouclé sofas'],
    dimensions: '2.6m width',
    position: [-13.1, 1.5, 5.2],
  },
  {
    id: 'hs-orangery-table',
    spaceId: 'orangery-kitchen',
    title: 'Vaulted Orangery & 14-Seat Dining Hall',
    subtitle: 'Culinary & Entertaining',
    description:
      'Full-height timber-framed glazing floods the bespoke English oak dining table with natural Cotswold daylight.',
    features: ['Seats 14 guests', 'Gaggenau chef kitchen island', 'Direct doors to south terrace'],
    dimensions: '11.0m × 9.5m',
    position: [9.5, 1.35, 6.2],
  },
  {
    id: 'hs-pool',
    spaceId: 'pool-pavilion',
    title: '20m Heated Indoor Limestone Pool',
    subtitle: 'Wellness Sanctuary',
    description:
      'Heated year-round to 29°C with an adjoining cedar wood-fired sauna and retractable terrace doors.',
    features: ['20m lap length', 'Cedar wood-fired sauna', 'Honed non-slip limestone surround'],
    dimensions: '20.0m × 4.5m basin',
    position: [10.0, 1.0, -6.0],
  },
  {
    id: 'hs-copper-bath',
    spaceId: 'principal-ensuite',
    title: 'Hand-Hammered Copper Bath',
    subtitle: 'Principal Ensuite',
    description:
      'Positioned beneath tall sash windows overlooking the Windrush Valley parkland.',
    features: ['Artisan hammered copper', 'Thermostatic brass floor filler', 'Underfloor heated stone'],
    position: [-11.5, 4.85, -3.5],
  },
];

export const DOORWAY_TRIGGERS: DoorwayTrigger[] = [
  {
    id: 'door-front',
    label: 'Enter Ashbourne Manor',
    targetSpaceId: 'entrance-hall',
    position: [0, 0, 10.2],
    radius: 2.0,
  },
  {
    id: 'door-drawing',
    label: 'Explore the Great Drawing Room',
    targetSpaceId: 'drawing-room',
    position: [-4.0, 0, 5.2],
    radius: 2.0,
  },
  {
    id: 'door-orangery',
    label: 'Explore the Orangery & Kitchen',
    targetSpaceId: 'orangery-kitchen',
    position: [4.0, 0, 5.2],
    radius: 2.0,
  },
  {
    id: 'door-guest-suite',
    label: 'Explore the Ground-Floor Guest Suite',
    targetSpaceId: 'ground-guest-suite',
    position: [-8.5, 0, 0.2],
    radius: 2.0,
  },
  {
    id: 'door-pool',
    label: 'Explore the Indoor Pool Pavilion',
    targetSpaceId: 'pool-pavilion',
    position: [9.5, 0, 0.2],
    radius: 2.0,
  },
  {
    id: 'door-terrace',
    label: 'Step onto the South Parterre Terrace',
    targetSpaceId: 'south-terrace',
    position: [9.5, 0, -10.5],
    radius: 2.2,
  },
  {
    id: 'door-principal',
    label: 'Explore the Principal Valley Suite',
    targetSpaceId: 'principal-suite',
    position: [-4.0, 3.8, 4.5],
    radius: 2.0,
  },
  {
    id: 'door-ensuite',
    label: 'Explore the Copper Bath Ensuite',
    targetSpaceId: 'principal-ensuite',
    position: [-8.5, 3.8, 0.5],
    radius: 2.0,
  },
  {
    id: 'door-garden-suites',
    label: 'Explore the South Garden Suites',
    targetSpaceId: 'south-garden-suites',
    position: [4.0, 3.8, 3.5],
    radius: 2.0,
  },
];
