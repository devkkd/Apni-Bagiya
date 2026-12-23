export const SITE = {
  brand: 'Apni Bagiya',
  email: 'apnibagiya1@gmail.com',
  phone: '+91 734 738 2102',
  whatsappNumber: '917347382102',
  address: 'Gujarat, India · Pan-India Dispatch',
};

export const PRODUCTS = [
  {
    slug: '2kg',
    weight: '2 kg',
    title: 'Starter Pack',
    category: 'Home Garden',
    idealFor: '4–6 balcony pots & indoor herbs',
    price: '₹99',
    unit: 'per pack',
    packaging: 'Resealable kraft-lined pouch',
    coverage: 'Covers up to 6 medium (8–10 inch) pots',
    image: '/image/2kg.png',
    summary:
      'A clean, easy-to-store pouch crafted for first-time growers, indoor foliage, money plants, succulents, and kitchen window herbs.',
    highlights: [
      'Odour-free, finely screened coffee-ground texture',
      'Safe for indoor plants, herbs, and delicate seedlings',
      'Zero synthetic fertilizers, fillers, or harsh salts',
      'Easy resealable pack that stays fresh for 6–8 months',
    ],
    usage:
      'Add 2–3 handfuls per pot once every 4–6 weeks around the root zone and water gently. When repotting, mix 15–20% vermicompost into your potting soil.',
  },
  {
    slug: '5kg',
    weight: '5 kg',
    title: 'Home Garden Pack',
    category: 'Home Garden',
    featured: true,
    idealFor: '10–15 pots & everyday kitchen greens',
    price: '₹179',
    unit: 'per pack',
    packaging: 'Resealable kraft-lined pouch',
    coverage: 'Covers 12–15 pots or 6 sq. ft. raised bed',
    image: '/image/5kg.png',
    summary:
      'Our most popular everyday size for flowering balconies, tulsi, curry leaf, tomatoes, chillies, and seasonal repotting.',
    highlights: [
      'Slow-release N-P-K and trace micronutrients',
      'Improves soil moisture retention during hot summers',
      'Encourages thicker blooms and richer leafy greens',
      'Balanced size for monthly feeding without waste',
    ],
    usage:
      'Apply 150–200 g per established flowering or vegetable pot once a month. Lightly rake into the top inch of soil before watering.',
  },
  {
    slug: '10kg',
    weight: '10 kg',
    title: 'Value Family Pack',
    category: 'Home Garden',
    idealFor: 'Terrace gardens & raised vegetable beds',
    price: '₹399',
    unit: 'per pack',
    packaging: 'Heavy-duty moisture-locked sack',
    coverage: 'Covers 15–20 sq. ft. garden bed or 30+ pots',
    image: '/image/10kg.png',
    summary:
      'Generous supply for passionate terrace gardeners, small lawns, organic vegetable patches, and thoughtful plant-lover gifts.',
    highlights: [
      'Best per-kilogram value in our home garden range',
      'Restores tired potting mix season after season',
      'Supports strong root branching and steady fruiting',
      'Cleanly sieved and free from stones or raw residue',
    ],
    usage:
      'Spread 250–400 g per sq. ft. before sowing seasonal vegetables or blend 20% into new raised-bed soil.',
  },

];

export const APPLICATIONS = {
  greenhouse: {
    slug: 'greenhouse',
    eyebrow: 'Commercial Growing',
    title: 'Greenhouse &',
    italic: 'Polyhouse',
    subtitle:
      'Clean, pathogen-free organic humus that keeps cocopeat blends airy, balanced, and alive under protected cultivation.',
    heroImage: '/image/nursery-scene.jpg',
    introTitle: 'Balanced biology for controlled environments',
    introBody:
      'Inside greenhouses and polyhouses, soil fatigue and salt buildup from synthetic fertigation quickly reduce crop quality. Blending matured Apni Bagiya vermicompost into planting beds or media bags stabilizes root-zone moisture, buffers pH naturally, and keeps beneficial microbes active through repeated harvest cycles.',
    dosage: [
      { label: 'Bed preparation', value: '300–500 g / sq. m.', note: 'Mix into top 15 cm before transplanting' },
      { label: 'Cocopeat / grow bags', value: '20–25% by volume', note: 'Gives gentle starter nutrition & structure' },
      { label: 'Mid-cycle top dress', value: '100 g / plant', note: 'Repeat every 30–40 days for fruiting crops' },
    ],
    benefits: [
      'Odour-free and properly matured — clean for enclosed spaces',
      'Reduces root-zone compaction and improves drainage',
      'Slow nutrient release complements drip fertigation schedules',
      'Supports uniform germination and vigorous flowering',
    ],
    crops: ['Capsicum', 'Cherry Tomatoes', 'English Cucumber', 'Gerbera & Roses', 'Exotic Greens'],
    packTip: 'Recommended: 25 kg Nursery Bags or 50 kg Farm Supply Sacks',
  },
  landscaping: {
    slug: 'landscaping',
    eyebrow: 'Home & Urban Spaces',
    title: 'Garden',
    italic: 'Landscaping',
    subtitle:
      'For lush balcony pots, villa lawns, courtyard borders, and terrace gardens that stay vibrant through every Indian season.',
    heroImage: '/image/balcony-garden.jpg',
    introTitle: 'Soft soil, deeper greens, calmer upkeep',
    introBody:
      'Urban landscaping often struggles with hard clay soil, rapid summer drying, and patchy lawn growth. Our finely screened vermicompost blends effortlessly into existing beds and terracotta pots without leaving clumps, foul smells, or burnt roots — making regular care simple for homeowners and landscape teams alike.',
    dosage: [
      { label: 'Balcony & clay pots', value: '2–3 handfuls / pot', note: 'Every 4–6 weeks around the rim' },
      { label: 'Lawn top-dressing', value: '200–250 g / sq. m.', note: 'Before monsoon and early spring' },
      { label: 'Ornamental borders', value: '300 g / sq. ft.', note: 'Fork gently into surface soil' },
    ],
    benefits: [
      'Safe around children, pets, and bare gardening hands',
      'Helps potted soil stay moist longer in hot afternoons',
      'Produces fuller foliage and longer-lasting seasonal blooms',
      'Clean enough for indoor planters and office lobbies',
    ],
    crops: ['Roses & Bougainvillea', 'Tulsi & Herbs', 'Areca & Indoor Palms', 'Lawn Turf', 'Kitchen Greens'],
    packTip: 'Recommended: 1 kg, 2 kg & 5 kg Home Packs (or 25 kg for societies)',
  },
  nursery: {
    slug: 'nursery',
    eyebrow: 'Propagation & Saplings',
    title: 'Plant',
    italic: 'Nurseries',
    subtitle:
      'Stronger root plugs, faster germination, and healthier retail-ready saplings with zero risk of chemical root burn.',
    heroImage: '/image/nursery-scene.jpg',
    introTitle: 'Built for consistent sapling quality',
    introBody:
      'In a plant nursery, every tray and grow bag represents your reputation. Apni Bagiya supplies uniformly sieved vermicompost that mixes cleanly with red soil, sand, and cocopeat. Young cuttings root faster, foliage develops a deeper natural sheen, and plants transition smoothly into customers’ homes and fields.',
    dosage: [
      { label: 'Seedling trays', value: '15–20% mix ratio', note: 'Sieved fine texture avoids clogging cells' },
      { label: 'Polybag saplings', value: '20–30% potting mix', note: 'Pairs seamlessly with cocopeat & soil' },
      { label: 'Mother plants', value: '250 g / pot', note: 'Apply monthly for healthier cuttings' },
    ],
    benefits: [
      'Fine, stone-free screening saves labour during potting',
      'Gentle nutrition prevents scorching tender new roots',
      'Improves transplant survival rates for buyers',
      'Reliable bulk supply on 25 kg & 50 kg orders',
    ],
    crops: ['Fruit Saplings', 'Ornamental Foliage', 'Flowering Annuals', 'Avenue Trees', 'Vegetable Plugs'],
    packTip: 'Recommended: 25 kg & 50 kg Wholesale Bags',
  },
  farmhouse: {
    slug: 'farmhouse',
    eyebrow: 'Acreage & Hospitality',
    title: 'Farmhouses,',
    italic: 'Resorts & Orchards',
    subtitle:
      'Chemical-free organic nutrition that restores soil life across fruit orchards, kitchen farms, pathways, and resort lawns.',
    heroImage: '/image/k-1.jpg',
    introTitle: 'Healthy earth for places built around nature',
    introBody:
      'Farmhouses, eco-resorts, and organic orchards thrive when their soil stays genuinely alive. Replacing harsh synthetic inputs with regular vermicompost builds richer organic carbon, boosts orchard fruit sweetness, and keeps open lawns inviting and chemical-free for guests and families.',
    dosage: [
      { label: 'Young fruit trees', value: '2–3 kg / tree', note: 'In a ring around the drip line' },
      { label: 'Mature orchard trees', value: '5–8 kg / tree', note: 'Split pre-monsoon and post-harvest' },
      { label: 'Field & kitchen plots', value: '1.5–2 tonnes / acre', note: 'Incorporate before sowing season' },
    ],
    benefits: [
      '100% organic — ideal for chemical-free guest farms & resorts',
      'Improves earthworm activity and long-term soil porosity',
      'Reduces irrigation stress across sandy or dry plots',
      'Direct bulk dispatch available pan-India',
    ],
    crops: ['Mango & Guava', 'Citrus & Pomegranate', 'Banana & Papaya', 'Organic Vegetables', 'Resort Lawns'],
    packTip: 'Recommended: 50 kg Farm & Bulk Supply Bags',
  },
};

export const CROP_GUIDE = [
  {
    category: 'Pots & Indoor',
    name: 'Indoor Foliage & Palms',
    examples: 'Money plant, snake plant, monstera, areca palm',
    dose: '2 handfuls / pot',
    frequency: 'Every 6 weeks',
    tip: 'Spread lightly over the topsoil away from the stem and water gently so nutrients travel slowly to roots.',
  },
  {
    category: 'Pots & Indoor',
    name: 'Culinary Herbs',
    examples: 'Tulsi, mint, coriander, curry leaf, lemongrass',
    dose: '100–150 g / pot',
    frequency: 'Monthly',
    tip: 'Boosts fragrant leaf production naturally without chemical residue on edible greens.',
  },
  {
    category: 'Pots & Indoor',
    name: 'Succulents & Cacti',
    examples: 'Jade, aloe vera, echeveria',
    dose: '10% in potting mix',
    frequency: 'Twice a year',
    tip: 'Keep ratios light and pair with gritty sand or perlite to preserve sharp drainage.',
  },
  {
    category: 'Vegetables',
    name: 'Fruiting Vegetables',
    examples: 'Tomato, chilli, brinjal, capsicum, bhindi',
    dose: '200 g / plant',
    frequency: 'Every 3–4 weeks',
    tip: 'Apply extra nutrition at flowering stage to improve fruit set and flavour.',
  },
  {
    category: 'Vegetables',
    name: 'Leafy Greens',
    examples: 'Spinach (palak), methi, lettuce, amaranth',
    dose: '250 g / sq. ft.',
    frequency: 'Before each sowing',
    tip: 'Soft vermicompost beds help tiny seeds germinate evenly with tender, crisp leaves.',
  },
  {
    category: 'Vegetables',
    name: 'Root Crops',
    examples: 'Carrot, radish, beetroot, onion, potato',
    dose: '300 g / sq. ft.',
    frequency: 'Base soil prep',
    tip: 'Loosens tight soil so roots expand smoothly without splitting or curving.',
  },
  {
    category: 'Flowers',
    name: 'Roses & Hibiscus',
    examples: 'Desi rose, button rose, hibiscus, mogra',
    dose: '200–250 g / pot',
    frequency: 'Every 4 weeks',
    tip: 'After pruning, a fresh layer encourages stronger buds and deeper petal colours.',
  },
  {
    category: 'Flowers',
    name: 'Seasonal Annuals',
    examples: 'Marigold, petunia, chrysanthemum, vinca',
    dose: '150 g / pot',
    frequency: 'At potting & mid-season',
    tip: 'Delivers gentle continuous feeding for fuller, longer flowering windows.',
  },
  {
    category: 'Trees & Crops',
    name: 'Fruit Trees',
    examples: 'Mango, lemon, guava, papaya, pomegranate',
    dose: '3–6 kg / tree',
    frequency: 'Twice a year',
    tip: 'Spread in a ring under the outer canopy drip line before monsoon and early spring.',
  },
  {
    category: 'Trees & Crops',
    name: 'Row Crops & Acreage',
    examples: 'Wheat, pulses, cotton, vegetables, sugarcane',
    dose: '1.5–2 tonnes / acre',
    frequency: 'Pre-sowing basal',
    tip: 'Improves organic carbon, microbial vitality, and water-holding capacity season after season.',
  },
];
