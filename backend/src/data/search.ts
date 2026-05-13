export interface SearchResult {
  id: string;
  mode: 'train' | 'cab' | 'bus' | 'flight' | 'bike';
  provider: string;
  providerType: string;
  icon: string;
  price: number;
  priceUnit: string;
  duration: string;
  durationMins: number;
  seats: number;
  rating: number;
  departTime: string;
  arrivalTime: string;
  tags: string[];
  isBestValue: boolean;
}

export const searchResults: Record<string, SearchResult[]> = {
  default: [
    {
      id: 'r1',
      mode: 'train',
      provider: 'Shatabdi Express',
      providerType: 'Indian Railways',
      icon: '🚂',
      price: 350,
      priceUnit: '/person',
      duration: '3h 15m',
      durationMins: 195,
      seats: 6,
      rating: 4.8,
      departTime: '06:00',
      arrivalTime: '09:15',
      tags: ['AC Chair Car', 'Meals included'],
      isBestValue: true,
    },
    {
      id: 'r2',
      mode: 'cab',
      provider: 'Uber Intercity',
      providerType: 'Cab Service',
      icon: '🚗',
      price: 1200,
      priceUnit: '/trip',
      duration: '2h 45m',
      durationMins: 165,
      seats: 4,
      rating: 4.5,
      departTime: 'Anytime',
      arrivalTime: 'Door-to-door',
      tags: ['Door-to-door', 'AC'],
      isBestValue: false,
    },
    {
      id: 'r3',
      mode: 'bus',
      provider: 'Volvo AC Sleeper',
      providerType: 'RedBus',
      icon: '🚌',
      price: 450,
      priceUnit: '/person',
      duration: '4h 00m',
      durationMins: 240,
      seats: 12,
      rating: 4.5,
      departTime: '22:00',
      arrivalTime: '02:00',
      tags: ['Overnight', 'Sleeper'],
      isBestValue: false,
    },
    {
      id: 'r4',
      mode: 'flight',
      provider: 'IndiGo',
      providerType: 'Airline',
      icon: '✈️',
      price: 2800,
      priceUnit: '/person',
      duration: '1h 10m',
      durationMins: 70,
      seats: 24,
      rating: 4.3,
      departTime: '07:30',
      arrivalTime: '08:40',
      tags: ['Direct', 'Cabin baggage'],
      isBestValue: false,
    },
    {
      id: 'r5',
      mode: 'bike',
      provider: 'Rapido Intercity',
      providerType: 'Bike Taxi',
      icon: '🛵',
      price: 180,
      priceUnit: '/person',
      duration: '3h 30m',
      durationMins: 210,
      seats: 1,
      rating: 4.2,
      departTime: 'Anytime',
      arrivalTime: 'Door-to-door',
      tags: ['Budget', 'Solo travel'],
      isBestValue: false,
    },
  ],
};

export const popularRoutes = [
  { from: 'Delhi', to: 'Agra', fromCode: 'DEL', toCode: 'AGRA', price: 180, time: '2h 15m' },
  { from: 'Mumbai', to: 'Pune', fromCode: 'MUM', toCode: 'PUNE', price: 350, time: '3h 15m' },
  { from: 'Bangalore', to: 'Mysore', fromCode: 'BLR', toCode: 'MYS', price: 220, time: '3h 00m' },
  { from: 'Chennai', to: 'Pondicherry', fromCode: 'MAS', toCode: 'PY', price: 150, time: '2h 30m' },
  { from: 'Hyderabad', to: 'Vijayawada', fromCode: 'HYD', toCode: 'BZA', price: 280, time: '3h 45m' },
  { from: 'Kolkata', to: 'Bhubaneswar', fromCode: 'CCU', toCode: 'BBI', price: 420, time: '5h 00m' },
];
