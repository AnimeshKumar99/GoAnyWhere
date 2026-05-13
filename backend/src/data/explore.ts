export interface Destination {
  id: string;
  slug: string;
  name: string;
  state: string;
  icon: string;
  bgGradient: string;
  desc: string;
  fromCity: string;
  distanceTime: string;
  cheapestFare: number;
  bestMonth: string;
  rating: number;
  reviews: number;
  tags: string[];
  routes: {
    mode: string;
    icon: string;
    name: string;
    meta: string;
    price: number;
    bestPick?: boolean;
  }[];
  tips: string[];
}

export const destinations: Destination[] = [
  {
    id: 'd1',
    slug: 'shimla',
    name: 'Shimla',
    state: 'Himachal Pradesh',
    icon: '🏔️',
    bgGradient: 'linear-gradient(135deg,#1a2a3a,#0a1a2a)',
    desc: 'Queen of the Hills. Famous for colonial architecture, the iconic toy train, and stunning Himalayan views.',
    fromCity: 'Delhi',
    distanceTime: '7h',
    cheapestFare: 680,
    bestMonth: 'Apr',
    rating: 4.8,
    reviews: 2100,
    tags: ['🏔 Mountains', '❄️ Cool weather', '🚂 Toy train'],
    routes: [
      { mode: 'train', icon: '🚂', name: 'Himalayan Queen (Train)', meta: '7h 30m · Departs 06:00 · Daily', price: 680, bestPick: true },
      { mode: 'bus', icon: '🚌', name: 'Volvo Bus (HRTC)', meta: '9h · Overnight · 3 departures', price: 480 },
      { mode: 'cab', icon: '🚗', name: 'Private Cab', meta: '6h 30m · Door-to-door', price: 4800 },
    ],
    tips: [
      'Book train 2 weeks ahead during peak season',
      'Carry warm clothes even in summer',
      "Don't miss the Kalka–Shimla toy train ride",
    ],
  },
  {
    id: 'd2',
    slug: 'coorg',
    name: 'Coorg',
    state: 'Karnataka',
    icon: '🌿',
    bgGradient: 'linear-gradient(135deg,#1a2a1a,#0a1a0a)',
    desc: 'The Scotland of India. Lush coffee plantations, misty hills, and the best filter coffee you will ever taste.',
    fromCity: 'Bangalore',
    distanceTime: '5h',
    cheapestFare: 420,
    bestMonth: 'Oct',
    rating: 4.7,
    reviews: 1800,
    tags: ['🌿 Nature', '☕ Coffee', '🌧 Misty'],
    routes: [
      { mode: 'bus', icon: '🚌', name: 'KSRTC Airavat', meta: '5h · AC Sleeper · 4 departures', price: 420, bestPick: true },
      { mode: 'cab', icon: '🚗', name: 'Private Cab', meta: '4h 30m · Door-to-door', price: 3200 },
    ],
    tips: ['Avoid monsoon season (Jun–Aug) unless you love rain', 'Rent a scooter locally to explore estates', 'Try Pandi curry at a local homestay'],
  },
  {
    id: 'd3',
    slug: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    icon: '🏯',
    bgGradient: 'linear-gradient(135deg,#2a1a1a,#1a0a0a)',
    desc: 'The Pink City. Royal palaces, vibrant bazaars, and the majestic Amer Fort.',
    fromCity: 'Delhi',
    distanceTime: '5h',
    cheapestFare: 380,
    bestMonth: 'Nov',
    rating: 4.9,
    reviews: 4200,
    tags: ['🏯 Heritage', '🎨 Art', '🛍 Shopping'],
    routes: [
      { mode: 'train', icon: '🚂', name: 'Shatabdi Express', meta: '4h 30m · Daily · 2 departures', price: 380, bestPick: true },
      { mode: 'bus', icon: '🚌', name: 'Volvo AC Bus', meta: '5h · Multiple operators', price: 280 },
      { mode: 'cab', icon: '🚗', name: 'Private Cab', meta: '5h · Door-to-door', price: 4200 },
    ],
    tips: ['Visit Amber Fort at sunrise for the best photos', 'Bargain at Johari Bazaar for gems', 'Try dal baati churma at a rooftop restaurant'],
  },
  {
    id: 'd4',
    slug: 'goa',
    name: 'Goa',
    state: 'West India',
    icon: '🌊',
    bgGradient: 'linear-gradient(135deg,#1a2a2a,#0a1a1a)',
    desc: 'Sun, sand, and endless vibes. The perfect blend of beaches, history, and nightlife.',
    fromCity: 'Mumbai',
    distanceTime: '8h',
    cheapestFare: 1200,
    bestMonth: 'Dec',
    rating: 4.8,
    reviews: 8900,
    tags: ['🏖 Beach', '🌅 Sunset', '🎉 Nightlife'],
    routes: [
      { mode: 'train', icon: '🚂', name: 'Konkan Railway', meta: '8h 30m · Scenic route', price: 1200, bestPick: true },
      { mode: 'flight', icon: '✈️', name: 'IndiGo / Air India', meta: '1h 10m · 4 flights daily', price: 3500 },
      { mode: 'bus', icon: '🚌', name: 'Sleeper Bus', meta: '12h overnight · Multiple ops', price: 950 },
    ],
    tips: ['Book accommodation 3 weeks ahead in December', "North Goa for parties, South Goa for peace", 'Rent a bike — it\'s the best way to explore'],
  },
  {
    id: 'd5',
    slug: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    icon: '🕌',
    bgGradient: 'linear-gradient(135deg,#2a2a1a,#1a1a0a)',
    desc: 'Home of the Taj Mahal, one of the seven wonders of the world. A city of love and timeless beauty.',
    fromCity: 'Delhi',
    distanceTime: '2h 15m',
    cheapestFare: 180,
    bestMonth: 'Feb',
    rating: 4.9,
    reviews: 12000,
    tags: ['🕌 Heritage', '📸 Photography', '🌅 Sunrise'],
    routes: [
      { mode: 'train', icon: '🚂', name: 'Gatimaan Express', meta: '2h · Fastest train · Daily', price: 180, bestPick: true },
      { mode: 'cab', icon: '🚗', name: 'Private Cab', meta: '3h · Day trip package', price: 2800 },
      { mode: 'bus', icon: '🚌', name: 'Agra Volvo', meta: '3h 30m · 5 departures', price: 140 },
    ],
    tips: ['Visit Taj Mahal at sunrise for the golden light', 'Book skip-the-line tickets online', 'Combine with Fatehpur Sikri for a full day'],
  },
  {
    id: 'd6',
    slug: 'munnar',
    name: 'Munnar',
    state: 'Kerala',
    icon: '🎋',
    bgGradient: 'linear-gradient(135deg,#1a2a1a,#0a180a)',
    desc: 'Rolling tea gardens, cool mountain air, and breathtaking valley views. Kerala\'s most loved hill station.',
    fromCity: 'Kochi',
    distanceTime: '4h',
    cheapestFare: 560,
    bestMonth: 'Sep',
    rating: 4.7,
    reviews: 3400,
    tags: ['🌿 Tea gardens', '🏔 Hills', '🦋 Wildlife'],
    routes: [
      { mode: 'bus', icon: '🚌', name: 'KSRTC Bus', meta: '4h · From Ernakulam', price: 560, bestPick: true },
      { mode: 'cab', icon: '🚗', name: 'Private Cab', meta: '3h 30m · Scenic route', price: 3500 },
    ],
    tips: ['Visit in September–November for lush greenery', 'Try a tea factory tour at Kannan Devan Hills', 'Watch sunrise from Mattupetty Dam'],
  },
];

export const deals = [
  {
    id: 'deal-1',
    icon: '🚂',
    iconBg: '#6c63ff22',
    title: 'Train Tuesday — 25% off',
    meta: 'Every Tuesday · All routes · Code: TRAINTF',
    tag: 'hot',
    tagLabel: '🔥 Hot',
    code: 'TRAINTF',
    discount: '25%',
  },
  {
    id: 'deal-2',
    icon: '✈️',
    iconBg: '#43e97b22',
    title: 'Early Bird Flight Deal',
    meta: 'Book 30 days ahead · Save up to ₹1,200',
    tag: 'new',
    tagLabel: '✨ New',
    code: 'EARLYBIRD',
    discount: '₹1,200',
  },
  {
    id: 'deal-3',
    icon: '🚌',
    iconBg: '#f7971e22',
    title: 'Weekend Bus Pass',
    meta: 'Sat–Sun unlimited · ₹99 flat · 12 cities',
    tag: 'end',
    tagLabel: '⏳ 2d left',
    code: 'BUSWEEKEND',
    discount: '₹99 flat',
  },
  {
    id: 'deal-4',
    icon: '🚗',
    iconBg: '#ff658422',
    title: 'Cab Cashback — ₹150 back',
    meta: 'First intercity cab · GoWallet credit',
    tag: 'new',
    tagLabel: '✨ New',
    code: 'CABBACK150',
    discount: '₹150',
  },
  {
    id: 'deal-5',
    icon: '👜',
    iconBg: '#a855f722',
    title: 'Wallet Top-up Bonus',
    meta: 'Add ₹500 get ₹50 free · Up to 3 times',
    tag: 'hot',
    tagLabel: '🔥 Hot',
    code: 'WALLET50',
    discount: '₹50',
  },
];
