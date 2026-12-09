export interface MoodBoardSwatch {
  name: string;
  hex: string;
}

export interface CountryMoodBoard {
  id: 'japan' | 'morocco' | 'mexico' | 'greece' | 'sweden' | 'italy' | 'india';
  unit: string;
  country: string;
  style: string;
  title: string;
  subtitle: string;
  keywords: string[];
  palette: MoodBoardSwatch[];
  materials: string[];
  designNotes: {
    artwork: string;
    rugs: string;
    bedroom: string;
    livingSpace: string;
    kitchenBathroom: string;
    guestWelcome: string;
  };
}

export const COUNTRY_MOOD_BOARDS: Record<CountryMoodBoard['id'], CountryMoodBoard> = {
  japan: {
    id: 'japan',
    unit: 'Unit 01',
    country: 'Japan',
    style: 'Wabi-Sabi / Japandi',
    title: 'QUIET WOOD & PAPER',
    subtitle: 'Serene natural timber, tactile paper light, and understated asymmetry.',
    keywords: ['Low', 'Natural', 'Asymmetric', 'Handmade', 'Quiet'],
    palette: [
      { name: 'Rice paper', hex: '#F1EBE0' },
      { name: 'Oatmeal', hex: '#D8CBB6' },
      { name: 'Cedar', hex: '#9C7A58' },
      { name: 'Moss', hex: '#6F7458' },
      { name: 'Sumi ink', hex: '#2E2B28' },
    ],
    materials: ['Cedar & oak timber', 'Washi paper lanterns', 'Stoneware ceramics', 'Raw linen', 'Tatami-weave rush'],
    designNotes: {
      artwork: 'Sumi ink brushstroke studies and understated botanical woodblock prints in slim ash frames.',
      rugs: 'Flat-woven jute and undyed wool runners grounding low-profile seating.',
      bedroom: 'Low-slung timber bedframe, crisp oatmeal linen, and warm paper bedside glow.',
      livingSpace: 'Uncluttered conversation area with a single sculptural branch and ceramic tea vessel.',
      kitchenBathroom: 'Matte stoneware, hinoki-scented bath rituals, and clean-lined brushed timber.',
      guestWelcome: 'Artisanal sencha tea service on a hand-carved cedar tray.',
    },
  },
  morocco: {
    id: 'morocco',
    unit: 'Unit 02',
    country: 'Morocco',
    style: 'Riad',
    title: 'LANTERNS & ZELLIGE',
    subtitle: 'Warm courtyard glow, hand-cut geometric tilework, and rich hospitality.',
    keywords: ['Layered', 'Pattern', 'Glow', 'Arches', 'Hospitality'],
    palette: [
      { name: 'Saffron', hex: '#D9A23A' },
      { name: 'Terracotta', hex: '#B5532F' },
      { name: 'Majorelle blue', hex: '#2F4FA3' },
      { name: 'Mint', hex: '#7FAF9A' },
      { name: 'Brass', hex: '#B08D57' },
    ],
    materials: ['Pierced brass', 'Glazed zellige tile', 'Tadelakt plaster', 'Hand-knotted wool', 'Carved cedar'],
    designNotes: {
      artwork: 'Framed architectural arch studies and woven Berber textile hangings.',
      rugs: 'Plush Beni Ourain and faded kilim rugs layered for warmth and texture.',
      bedroom: 'Draped linen canopy, hammered brass sconces, and saffron-piped cushions.',
      livingSpace: 'Low banquette seating with embroidered bolsters around a hammered brass tray table.',
      kitchenBathroom: 'Tadelakt-inspired plaster finishes, zellige accents, and copper vessels.',
      guestWelcome: 'Fresh mint tea service with orange blossom water and dates.',
    },
  },
  mexico: {
    id: 'mexico',
    unit: 'Unit 03',
    country: 'Mexico',
    style: 'Hacienda / Oaxacan',
    title: 'SUN-BAKED HACIENDA',
    subtitle: 'Earthy plaster, vibrant folk craft, and generous indoor-outdoor living.',
    keywords: ['Earthy', 'Colourful', 'Crafted', 'Sunny', 'Generous'],
    palette: [
      { name: 'Terracotta', hex: '#C0643E' },
      { name: 'Mexican pink', hex: '#D6457A' },
      { name: 'Ochre', hex: '#D99A2B' },
      { name: 'Agave', hex: '#5E8C6A' },
      { name: 'Talavera blue', hex: '#24458F' },
    ],
    materials: ['Terracotta clay', 'Hand-loomed cotton', 'Talavera ceramic', 'Weathered pine', 'Wrought iron'],
    designNotes: {
      artwork: 'Bold Oaxacan folk prints and woven wall tapestries in warm ochre and terracotta.',
      rugs: 'Hand-dyed Zapotec wool rugs featuring geometric diamond motifs.',
      bedroom: 'Whitewashed walls contrasted with embroidered throws and terracotta bedside lamps.',
      livingSpace: 'Generous timber-beamed lounge opening onto sunny courtyard terraces.',
      kitchenBathroom: 'Hand-painted Talavera tile accents and artisanal clay tableware.',
      guestWelcome: 'Freshly brewed single-origin coffee and spiced cacao truffles.',
    },
  },
  greece: {
    id: 'greece',
    unit: 'Unit 04',
    country: 'Greece',
    style: 'Cycladic',
    title: 'WHITEWASH & AEGEAN',
    subtitle: 'Sun-bleached minimalism, sculpted plaster curves, and crisp sea-air blues.',
    keywords: ['Bright', 'Sculptural', 'Breezy', 'Simple', 'Seaside'],
    palette: [
      { name: 'Whitewash', hex: '#FAFAF7' },
      { name: 'Aegean blue', hex: '#1F5FA8' },
      { name: 'Sky', hex: '#9CC3E4' },
      { name: 'Olive', hex: '#7A7B4E' },
      { name: 'Sand', hex: '#D9CBB0' },
    ],
    materials: ['Limewashed plaster', 'Bleached driftwood', 'Gauzy cotton', 'Travertine stone', 'Rattan'],
    designNotes: {
      artwork: 'Minimalist Mediterranean line drawings and sun-drenched coastal photography.',
      rugs: 'Light-toned woven sisal and washed cotton dhurries.',
      bedroom: 'Breezy whitewashed sanctuary with billowing sheer linen and Aegean blue accents.',
      livingSpace: 'Built-in sculptural banquettes softened with olive and sand-toned cushions.',
      kitchenBathroom: 'Honed travertine counters, olive-wood boards, and ceramic amphorae.',
      guestWelcome: 'Wild thyme honey, artisan rusks, and chilled olive-grove sparkling water.',
    },
  },
  sweden: {
    id: 'sweden',
    unit: 'Unit 05',
    country: 'Sweden',
    style: 'Scandinavian Hygge',
    title: 'CANDLELIGHT HYGGE',
    subtitle: 'Pale Nordic timber, cosy tactile wool, and soft winter-light calm.',
    keywords: ['Cosy', 'Light', 'Soft', 'Simple', 'Warm'],
    palette: [
      { name: 'Snow', hex: '#F4F4F1' },
      { name: 'Birch', hex: '#E2D3B8' },
      { name: 'Dusty blue', hex: '#7E9BB0' },
      { name: 'Sage', hex: '#93A38A' },
      { name: 'Forest', hex: '#2F4A3A' },
    ],
    materials: ['Pale birch', 'Bouclé & sheepskin', 'Brushed linen', 'Beeswax candles', 'Matte ceramic'],
    designNotes: {
      artwork: 'Soft Nordic landscape prints and abstract tonal studies in pale birch frames.',
      rugs: 'Thick, cloud-soft wool pile rugs and tactile sheepskin throws.',
      bedroom: 'Layered crisp percale, chunky knit throws, and warm beeswax candlelight.',
      livingSpace: 'Inviting hearthside seating with pale timber joinery and dusty-blue cushions.',
      kitchenBathroom: 'Clean white cabinetry, birch worktops, and forest-botanical bath amenities.',
      guestWelcome: 'Cardamom buns and a pot of freshly brewed Nordic roast coffee.',
    },
  },
  italy: {
    id: 'italy',
    unit: 'Unit 06',
    country: 'Italy',
    style: '1960s Riviera',
    title: 'RIVIERA DOLCE VITA',
    subtitle: 'Sun-kissed citrus stripes, coastal glamour, and effortless conviviality.',
    keywords: ['Sunny', 'Stylish', 'Striped', 'Retro', 'Convivial'],
    palette: [
      { name: 'Lemon', hex: '#F2C94C' },
      { name: 'Riviera blue', hex: '#2E5FA0' },
      { name: 'Coral', hex: '#E07A5F' },
      { name: 'Cream', hex: '#F6EEDD' },
      { name: 'Espresso', hex: '#4A3426' },
    ],
    materials: ['Striped awning canvas', 'Terrazzo', 'Rattan & cane', 'Murano-inspired glass', 'Walnut'],
    designNotes: {
      artwork: 'Vintage 1960s Italian Riviera travel posters and coastal architectural prints.',
      rugs: 'Crisp flatweave stripes in cream and Riviera blue.',
      bedroom: 'Cane headboard, espresso walnut nightstands, and lemon-piped crisp linens.',
      livingSpace: 'Convivial aperitivo lounge with sculptural glass and striped accent armchairs.',
      kitchenBathroom: 'Speckled terrazzo surfaces, espresso bar setup, and coral-toned towels.',
      guestWelcome: 'Chilled artisanal limonata and pistachio biscotti on a silver tray.',
    },
  },
  india: {
    id: 'india',
    unit: 'Unit 07',
    country: 'India',
    style: 'Rajasthani',
    title: 'JEWEL-TONE RAJASTHAN',
    subtitle: 'Regal jewel tones, hand-blocked textiles, and ornate brass craftsmanship.',
    keywords: ['Joyful', 'Jewel-Toned', 'Crafted', 'Ornate', 'Warm'],
    palette: [
      { name: 'Fuchsia', hex: '#C2185B' },
      { name: 'Emerald', hex: '#1E7F5C' },
      { name: 'Marigold', hex: '#F2A33A' },
      { name: 'Indigo', hex: '#2E3A87' },
      { name: 'Brass', hex: '#B8924A' },
    ],
    materials: ['Block-printed cotton', 'Raw silk', 'Inlaid bone & wood', 'Hammered brass', 'Carved sandstone'],
    designNotes: {
      artwork: 'Miniature-inspired botanical paintings and framed antique textile fragments.',
      rugs: 'Richly patterned hand-knotted wool and silk-blend Jaipur rugs.',
      bedroom: 'Indigo block-printed quilt, jewel-toned silk cushions, and warm brass bedside lamps.',
      livingSpace: 'Layered seating with marigold and emerald accents around carved timber tables.',
      kitchenBathroom: 'Hammered brass basins, aromatic sandalwood amenities, and hand-painted ceramics.',
      guestWelcome: 'Spiced Assam masala chai and rosewater-scented cardamom shortbread.',
    },
  },
};
