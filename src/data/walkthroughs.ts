import type { WalkthroughGraph } from '@/types/walkthrough';

export const ASHBOURNE_MANOR_WALKTHROUGH: WalkthroughGraph = {
  propertyId: 'villa-01',
  propertyName: 'Ashbourne Manor',
  initialNodeId: 'node-entrance',
  nodes: [
    {
      nodeId: 'node-entrance',
      propertyId: 'villa-01',
      floorId: 'ground',
      floorLabel: 'Ground Floor',
      roomId: 'entrance',
      displayName: 'Limestone Entrance Hall',
      description:
        'Flagstone flooring, seventeenth-century oak panelling, and sightlines through to the south gardens.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'dolly-in',
    },
    {
      nodeId: 'node-drawing-room',
      propertyId: 'villa-01',
      floorId: 'ground',
      floorLabel: 'Ground Floor',
      roomId: 'drawing-room',
      displayName: 'The Great Drawing Room',
      description:
        'Mullioned windows overlooking the Windrush Valley, open limestone hearth, and curated British art.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'pan-right',
    },
    {
      nodeId: 'node-orangery',
      propertyId: 'villa-01',
      floorId: 'ground',
      floorLabel: 'Ground Floor',
      roomId: 'orangery',
      displayName: 'Orangery & Chef Kitchen',
      description:
        'Vaulted glass dining hall seating fourteen, paired with a bespoke oak island and Gaggenau suite.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'pan-left',
    },
    {
      nodeId: 'node-library',
      propertyId: 'villa-01',
      floorId: 'ground',
      floorLabel: 'Ground Floor',
      roomId: 'library',
      displayName: 'The Oak Library',
      description:
        'Quiet reading sanctuary lined with first-edition botanicals and acoustic woollen drapery.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'dolly-in',
    },
    {
      nodeId: 'node-terrace',
      propertyId: 'villa-01',
      floorId: 'ground',
      floorLabel: 'Ground Floor',
      roomId: 'terrace',
      displayName: 'South Parterre Terrace',
      description:
        'Sunlit Cotswold stone terrace opening onto 42 acres of private parkland and walled kitchen gardens.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'dolly-out',
    },
    {
      nodeId: 'node-pool',
      propertyId: 'villa-01',
      floorId: 'ground',
      floorLabel: 'Ground Floor',
      roomId: 'pool',
      displayName: 'Heated Limestone Pool Pavilion',
      description:
        'Twenty-metre heated indoor pool with cedar wood-fired sauna and folding terrace doors.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'pan-right',
    },
    {
      nodeId: 'node-landing',
      propertyId: 'villa-01',
      floorId: 'first',
      floorLabel: 'First Floor',
      roomId: 'landing',
      displayName: 'Upper Oak Gallery',
      description:
        'Wide-plank English oak landing connecting the Principal Valley Suite and South Garden wings.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'dolly-in',
    },
    {
      nodeId: 'node-principal-suite',
      propertyId: 'villa-01',
      floorId: 'first',
      floorLabel: 'First Floor',
      roomId: 'principal-suite',
      displayName: 'Principal Valley Suite',
      description:
        'Super-king four-poster bedroom with dual-aspect valley views and private dressing room.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'pan-left',
    },
    {
      nodeId: 'node-copper-bath',
      propertyId: 'villa-01',
      floorId: 'first',
      floorLabel: 'First Floor',
      roomId: 'copper-bath',
      displayName: 'Copper Bath Sanctuary',
      description:
        'Freestanding hand-hammered copper soaking tub overlooking ancient parkland oaks.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'dolly-in',
    },
    {
      nodeId: 'node-garden-suite',
      propertyId: 'villa-01',
      floorId: 'first',
      floorLabel: 'First Floor',
      roomId: 'garden-suite',
      displayName: 'South Garden Suite',
      description:
        'Tranquil king suite in muted sage linen tones with limestone en-suite wet room.',
      videoUrl: '',
      posterUrl:
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85',
      cameraPan: 'pan-right',
    },
  ],
  edges: [
    // Entrance Hall
    {
      sourceNodeId: 'node-entrance',
      destinationNodeId: 'node-drawing-room',
      direction: 'straight',
      buttonLabel: 'Great Drawing Room',
    },
    {
      sourceNodeId: 'node-entrance',
      destinationNodeId: 'node-orangery',
      direction: 'right',
      buttonLabel: 'Orangery & Kitchen',
    },
    {
      sourceNodeId: 'node-entrance',
      destinationNodeId: 'node-landing',
      direction: 'left',
      buttonLabel: 'Upstairs Gallery',
    },

    // Great Drawing Room
    {
      sourceNodeId: 'node-drawing-room',
      destinationNodeId: 'node-library',
      direction: 'left',
      buttonLabel: 'Oak Library',
    },
    {
      sourceNodeId: 'node-drawing-room',
      destinationNodeId: 'node-terrace',
      direction: 'straight',
      buttonLabel: 'South Terrace',
    },
    {
      sourceNodeId: 'node-drawing-room',
      destinationNodeId: 'node-orangery',
      direction: 'right',
      buttonLabel: 'Orangery',
    },

    // Orangery & Kitchen
    {
      sourceNodeId: 'node-orangery',
      destinationNodeId: 'node-terrace',
      direction: 'straight',
      buttonLabel: 'South Terrace',
    },
    {
      sourceNodeId: 'node-orangery',
      destinationNodeId: 'node-pool',
      direction: 'left',
      buttonLabel: 'Pool Pavilion',
    },
    {
      sourceNodeId: 'node-orangery',
      destinationNodeId: 'node-entrance',
      direction: 'right',
      buttonLabel: 'Entrance Hall',
    },

    // Library
    {
      sourceNodeId: 'node-library',
      destinationNodeId: 'node-drawing-room',
      direction: 'right',
      buttonLabel: 'Drawing Room',
    },

    // South Terrace
    {
      sourceNodeId: 'node-terrace',
      destinationNodeId: 'node-pool',
      direction: 'left',
      buttonLabel: 'Pool Pavilion',
    },
    {
      sourceNodeId: 'node-terrace',
      destinationNodeId: 'node-orangery',
      direction: 'right',
      buttonLabel: 'Orangery',
    },

    // Pool Pavilion
    {
      sourceNodeId: 'node-pool',
      destinationNodeId: 'node-terrace',
      direction: 'right',
      buttonLabel: 'South Terrace',
    },
    {
      sourceNodeId: 'node-pool',
      destinationNodeId: 'node-orangery',
      direction: 'straight',
      buttonLabel: 'Orangery',
    },

    // First Floor Landing
    {
      sourceNodeId: 'node-landing',
      destinationNodeId: 'node-principal-suite',
      direction: 'straight',
      buttonLabel: 'Principal Suite',
    },
    {
      sourceNodeId: 'node-landing',
      destinationNodeId: 'node-garden-suite',
      direction: 'right',
      buttonLabel: 'Garden Suite',
    },
    {
      sourceNodeId: 'node-landing',
      destinationNodeId: 'node-entrance',
      direction: 'left',
      buttonLabel: 'Ground Floor',
    },

    // Principal Suite
    {
      sourceNodeId: 'node-principal-suite',
      destinationNodeId: 'node-copper-bath',
      direction: 'right',
      buttonLabel: 'Copper Bath Sanctuary',
    },
    {
      sourceNodeId: 'node-principal-suite',
      destinationNodeId: 'node-landing',
      direction: 'left',
      buttonLabel: 'Upper Gallery',
    },

    // Copper Bath
    {
      sourceNodeId: 'node-copper-bath',
      destinationNodeId: 'node-principal-suite',
      direction: 'left',
      buttonLabel: 'Principal Suite',
    },

    // Garden Suite
    {
      sourceNodeId: 'node-garden-suite',
      destinationNodeId: 'node-landing',
      direction: 'left',
      buttonLabel: 'Upper Gallery',
    },
  ],
};
