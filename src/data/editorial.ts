import type {
  CuratedExperience,
  DestinationGuide,
  GuestTestimonial,
  JournalArticle,
} from '@/types/editorial';

export const CURATED_EXPERIENCES: CuratedExperience[] = [
  {
    id: 'exp-1',
    title: 'Private Michelin-Trained Chef Table',
    category: 'Gastronomy',
    region: 'All UK Estates',
    duration: 'Evening',
    description:
      'Seasonal tasting menus sourced from local estate gardens, Cotswold farms, and Cornish day-boats, prepared in your villa kitchen.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'exp-2',
    title: 'Roseland Peninsula Skippered Charter',
    category: 'Coastal',
    region: 'Cornwall',
    duration: 'Full Day',
    description:
      'Board a private classic motor yacht from St Mawes for secluded cove swimming, oyster tastings, and sunset coastal cruising.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'exp-3',
    title: 'Highland Stalking & Whisky Archive Tasting',
    category: 'Heritage',
    region: 'Scottish Highlands',
    duration: 'Half Day',
    description:
      'Guided Munro walks with our resident estate ghillie followed by a rare cask tasting beside the Glenmore peat hearth.',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'exp-4',
    title: 'In-Villa Holistic Wellness & Contrast Therapy',
    category: 'Wellness',
    region: 'Cotswolds & Lake District',
    duration: '2 – 4 Hours',
    description:
      'Bespoke botanical massage, breathwork, and guided wood-fired sauna sessions tailored to your household’s rhythm.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
  },
];

export const DESTINATIONS_DATA: DestinationGuide[] = [
  {
    id: 'dest-1',
    region: 'Cotswolds',
    subtitle: 'Honey-Stone Valleys & Walled Estates',
    villaCount: 5,
    description:
      'Rolling limestone pastures, private parkland, and farm-to-table gastronomy within two hours of Mayfair.',
    highlights: ['Burford & Windrush Valley', 'Private polo & equestrian access', 'Artisan estates'],
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'dest-2',
    region: 'Cornwall',
    subtitle: 'Atlantic Headlands & Sheltered Coves',
    villaCount: 4,
    description:
      'Architectural coastal sanctuaries perched above turquoise tidal inlets on the Roseland and North Cornwall coasts.',
    highlights: ['Private cove access', 'Skippered yacht charters', 'Coastal cliff walks'],
    image:
      'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'dest-3',
    region: 'Scottish Highlands',
    subtitle: 'Glens, Lochs & Sporting Lodges',
    villaCount: 4,
    description:
      'Vast, cinematic wilderness paired with warm architectural lodges, private jetties, and helipad arrivals.',
    highlights: ['Loch Tay & Perthshire', 'Private ghillie & foraging', 'Whisky library evenings'],
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'dest-4',
    region: 'Lake District',
    subtitle: 'Fellside Light & Private Lakeshores',
    villaCount: 3,
    description:
      'Quiet modernist pavilions and historic stone houses set beside Cumbria’s most tranquil waters.',
    highlights: ['Lake Windermere', 'RIBA-awarded architecture', 'Michelin-starred dining'],
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'j-1',
    slug: 'architecture-of-quiet-privacy',
    title: 'The Architecture of Quiet Privacy in Rural Britain',
    category: 'Architecture',
    publishedAt: '2026-11-18',
    readTime: '5 min read',
    excerpt:
      'Why true luxury is no longer measured by ornament, but by acoustic calm, natural light, and unhurried space.',
    content: [
      'Across our eighteen British residences, we look for proportions that settle the eye before a single word is spoken.',
      'From seventeenth-century Cotswold limestone to cantilevered Cornish slate, each AUREVA property is selected for how it holds morning light and shields its guests from the pace of the outside world.',
    ],
    coverImage:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85',
    author: 'Eleanor Vance, Editorial Director',
  },
  {
    id: 'j-2',
    slug: 'autumn-table-in-oxfordshire',
    title: 'The Autumn Table: Foraging & Fire in Oxfordshire',
    category: 'Gastronomy',
    publishedAt: '2026-10-29',
    readTime: '4 min read',
    excerpt:
      'Inside a late-harvest private dinner at Ashbourne Manor, where estate orchards meet open-hearth cooking.',
    content: [
      'October in the Windrush Valley begins with mist over the kitchen garden and ends around a long oak table lit by beeswax tapers.',
      'Our resident chefs work directly with Oxfordshire growers so every stay reflects the exact week and weather of the season.',
    ],
    coverImage:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85',
    author: 'Marcus Sterling, Culinary Curator',
  },
  {
    id: 'j-3',
    slug: 'first-person-walkthrough-design',
    title: 'Designing the First-Person Villa Walkthrough',
    category: 'Craft & Innovation',
    publishedAt: '2026-10-04',
    readTime: '3 min read',
    excerpt:
      'How connected cinematic clips allow prospective guests to step from the orangery to the terrace before arriving.',
    content: [
      'Choosing a private residence for a milestone gathering requires more than static wide-angle photography.',
      'Our node-based video walkthrough lets guests move naturally from room to room and floor to floor at their own pace.',
    ],
    coverImage:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
    author: 'Julian Mercer, Head of Experience',
  },
];

export const TESTIMONIALS_DATA: GuestTestimonial[] = [
  {
    id: 't-1',
    quote:
      'AUREVA feels less like booking a house and more like being handed the keys to a family estate that has been quietly prepared just for you.',
    guestName: 'Victoria & Edward H.',
    origin: 'Chelsea, London',
    villaName: 'Ashbourne Manor',
    stayPeriod: 'Autumn 2026',
  },
  {
    id: 't-2',
    quote:
      'The interactive walkthrough meant our entire family knew every suite before we boarded the helicopter. On arrival, every detail exceeded expectation.',
    guestName: 'Dr. Sebastian K.',
    origin: 'Zurich',
    villaName: 'Glenmore Lodge',
    stayPeriod: 'Summer 2026',
  },
  {
    id: 't-3',
    quote:
      'Discreet, responsive, and deeply thoughtful. Our private chef dinner above the Cornish cove was the highlight of our year.',
    guestName: 'Amélie Laurent',
    origin: 'Paris',
    villaName: 'Penryn Cliff House',
    stayPeriod: 'September 2026',
  },
];
