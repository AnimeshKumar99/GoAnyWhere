// ─── Indian Cities Database ───────────────────────────────────────────────────
export interface CityInfo {
  lat: number;
  lng: number;
  code: string;       // IATA / station code
  state: string;
  displayName: string; // properly capitalised
}

export const CITIES: Record<string, CityInfo> = {
  mumbai:           { lat: 19.0760, lng: 72.8777, code: 'BOM', state: 'Maharashtra',       displayName: 'Mumbai' },
  delhi:            { lat: 28.7041, lng: 77.1025, code: 'DEL', state: 'Delhi',              displayName: 'Delhi' },
  'new delhi':      { lat: 28.6139, lng: 77.2090, code: 'NDLS',state: 'Delhi',              displayName: 'New Delhi' },
  bangalore:        { lat: 12.9716, lng: 77.5946, code: 'BLR', state: 'Karnataka',         displayName: 'Bangalore' },
  bengaluru:        { lat: 12.9716, lng: 77.5946, code: 'BLR', state: 'Karnataka',         displayName: 'Bengaluru' },
  chennai:          { lat: 13.0827, lng: 80.2707, code: 'MAA', state: 'Tamil Nadu',         displayName: 'Chennai' },
  hyderabad:        { lat: 17.3850, lng: 78.4867, code: 'HYD', state: 'Telangana',          displayName: 'Hyderabad' },
  kolkata:          { lat: 22.5726, lng: 88.3639, code: 'CCU', state: 'West Bengal',        displayName: 'Kolkata' },
  pune:             { lat: 18.5204, lng: 73.8567, code: 'PNQ', state: 'Maharashtra',        displayName: 'Pune' },
  agra:             { lat: 27.1767, lng: 78.0081, code: 'AGR', state: 'Uttar Pradesh',      displayName: 'Agra' },
  jaipur:           { lat: 26.9124, lng: 75.7873, code: 'JAI', state: 'Rajasthan',          displayName: 'Jaipur' },
  goa:              { lat: 15.2993, lng: 74.1240, code: 'GOI', state: 'Goa',                displayName: 'Goa' },
  'panaji':         { lat: 15.4909, lng: 73.8278, code: 'GOI', state: 'Goa',                displayName: 'Panaji' },
  shimla:           { lat: 31.1048, lng: 77.1734, code: 'SLV', state: 'Himachal Pradesh',   displayName: 'Shimla' },
  lucknow:          { lat: 26.8467, lng: 80.9462, code: 'LKO', state: 'Uttar Pradesh',      displayName: 'Lucknow' },
  ahmedabad:        { lat: 23.0225, lng: 72.5714, code: 'AMD', state: 'Gujarat',            displayName: 'Ahmedabad' },
  surat:            { lat: 21.1702, lng: 72.8311, code: 'STV', state: 'Gujarat',            displayName: 'Surat' },
  amritsar:         { lat: 31.6340, lng: 74.8723, code: 'ATQ', state: 'Punjab',             displayName: 'Amritsar' },
  chandigarh:       { lat: 30.7333, lng: 76.7794, code: 'IXC', state: 'Punjab',             displayName: 'Chandigarh' },
  kochi:            { lat:  9.9312, lng: 76.2673, code: 'COK', state: 'Kerala',             displayName: 'Kochi' },
  cochin:           { lat:  9.9312, lng: 76.2673, code: 'COK', state: 'Kerala',             displayName: 'Kochi' },
  visakhapatnam:    { lat: 17.6868, lng: 83.2185, code: 'VTZ', state: 'Andhra Pradesh',     displayName: 'Visakhapatnam' },
  vizag:            { lat: 17.6868, lng: 83.2185, code: 'VTZ', state: 'Andhra Pradesh',     displayName: 'Vizag' },
  coimbatore:       { lat: 11.0168, lng: 76.9558, code: 'CJB', state: 'Tamil Nadu',         displayName: 'Coimbatore' },
  indore:           { lat: 22.7196, lng: 75.8577, code: 'IDR', state: 'Madhya Pradesh',     displayName: 'Indore' },
  bhopal:           { lat: 23.2599, lng: 77.4126, code: 'BHO', state: 'Madhya Pradesh',     displayName: 'Bhopal' },
  nagpur:           { lat: 21.1458, lng: 79.0882, code: 'NAG', state: 'Maharashtra',        displayName: 'Nagpur' },
  patna:            { lat: 25.5941, lng: 85.1376, code: 'PAT', state: 'Bihar',              displayName: 'Patna' },
  varanasi:         { lat: 25.3176, lng: 82.9739, code: 'VNS', state: 'Uttar Pradesh',      displayName: 'Varanasi' },
  mysore:           { lat: 12.2958, lng: 76.6394, code: 'MYQ', state: 'Karnataka',          displayName: 'Mysore' },
  mysuru:           { lat: 12.2958, lng: 76.6394, code: 'MYQ', state: 'Karnataka',          displayName: 'Mysuru' },
  mangalore:        { lat: 12.9141, lng: 74.8560, code: 'IXE', state: 'Karnataka',          displayName: 'Mangalore' },
  thiruvananthapuram: { lat: 8.5241, lng: 76.9366, code: 'TRV', state: 'Kerala',           displayName: 'Thiruvananthapuram' },
  trivandrum:       { lat:  8.5241, lng: 76.9366, code: 'TRV', state: 'Kerala',             displayName: 'Trivandrum' },
  bhubaneswar:      { lat: 20.2961, lng: 85.8245, code: 'BBI', state: 'Odisha',             displayName: 'Bhubaneswar' },
  guwahati:         { lat: 26.1445, lng: 91.7362, code: 'GAU', state: 'Assam',              displayName: 'Guwahati' },
  raipur:           { lat: 21.2514, lng: 81.6296, code: 'RPR', state: 'Chhattisgarh',       displayName: 'Raipur' },
  ranchi:           { lat: 23.3441, lng: 85.3096, code: 'IXR', state: 'Jharkhand',          displayName: 'Ranchi' },
  coorg:            { lat: 12.3375, lng: 75.8069, code: 'CRG', state: 'Karnataka',          displayName: 'Coorg' },
  munnar:           { lat: 10.0889, lng: 77.0595, code: 'MNR', state: 'Kerala',             displayName: 'Munnar' },
  manali:           { lat: 32.2396, lng: 77.1887, code: 'KUU', state: 'Himachal Pradesh',   displayName: 'Manali' },
  rishikesh:        { lat: 30.0869, lng: 78.2676, code: 'RSK', state: 'Uttarakhand',        displayName: 'Rishikesh' },
  haridwar:         { lat: 29.9457, lng: 78.1642, code: 'HDW', state: 'Uttarakhand',        displayName: 'Haridwar' },
  dehradun:         { lat: 30.3165, lng: 78.0322, code: 'DED', state: 'Uttarakhand',        displayName: 'Dehradun' },
  nainital:         { lat: 29.3803, lng: 79.4636, code: 'NNT', state: 'Uttarakhand',        displayName: 'Nainital' },
  ooty:             { lat: 11.4102, lng: 76.6950, code: 'OOT', state: 'Tamil Nadu',         displayName: 'Ooty' },
  pondicherry:      { lat: 11.9416, lng: 79.8083, code: 'PNY', state: 'Puducherry',         displayName: 'Pondicherry' },
  puducherry:       { lat: 11.9416, lng: 79.8083, code: 'PNY', state: 'Puducherry',         displayName: 'Puducherry' },
  madurai:          { lat:  9.9252, lng: 78.1198, code: 'IXM', state: 'Tamil Nadu',         displayName: 'Madurai' },
  lonavala:         { lat: 18.7481, lng: 73.4072, code: 'LNV', state: 'Maharashtra',        displayName: 'Lonavala' },
  mahabaleshwar:    { lat: 17.9307, lng: 73.6477, code: 'MBL', state: 'Maharashtra',        displayName: 'Mahabaleshwar' },
  aurangabad:       { lat: 19.8762, lng: 75.3433, code: 'IXU', state: 'Maharashtra',        displayName: 'Aurangabad' },
  nashik:           { lat: 19.9975, lng: 73.7898, code: 'ISK', state: 'Maharashtra',        displayName: 'Nashik' },
  kolhapur:         { lat: 16.7050, lng: 74.2433, code: 'KLH', state: 'Maharashtra',        displayName: 'Kolhapur' },
};

// ─── Haversine Distance (km) ──────────────────────────────────────────────────
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ─── Deterministic "random" (same from+to always gives same results) ──────────
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}
function seeded(seed: number, min: number, max: number): number {
  const x = Math.sin(seed) * 10000;
  return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
}

// ─── Format helpers ───────────────────────────────────────────────────────────
function fmtDuration(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m.toString().padStart(2, '0')}m`;
}
function addMins(base: string, mins: number): string {
  const [hh, mm] = base.split(':').map(Number);
  const total = hh * 60 + mm + mins;
  const rh = Math.floor(total / 60) % 24;
  const rm = total % 60;
  return `${rh.toString().padStart(2, '0')}:${rm.toString().padStart(2, '0')}`;
}

// ─── Train names by distance ──────────────────────────────────────────────────
const TRAIN_NAMES_SHORT  = ['Deccan Express', 'Jan Shatabdi', 'Intercity SF', 'Pragati Express'];
const TRAIN_NAMES_MEDIUM = ['Shatabdi Express', 'Garib Rath', 'Superfast Express', 'AC Express'];
const TRAIN_NAMES_LONG   = ['Rajdhani Express', 'Duronto Express', 'Sampark Kranti', 'Humsafar Express'];
const AIRLINE_NAMES      = ['IndiGo', 'Air India', 'SpiceJet', 'Vistara (Air India)', 'Akasa Air'];
const BUS_NAMES          = ['Volvo AC Sleeper', 'KSRTC A/C', 'Neeta Tours', 'Orange Travels', 'MSRTC Shivneri'];

// ─── Core generator ──────────────────────────────────────────────────────────
export interface DynamicSearchResult {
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

export function generateSearchResults(
  fromRaw: string,
  toRaw: string,
  date: string,
  modeFilter: string,
): DynamicSearchResult[] {

  const fromKey = fromRaw.toLowerCase().trim();
  const toKey   = toRaw.toLowerCase().trim();

  const fromCity = CITIES[fromKey];
  const toCity   = CITIES[toKey];

  // If both cities are known → use real distance; otherwise generate plausible distance
  const seed = hash(`${fromKey}${toKey}`);
  const distKm: number = (fromCity && toCity)
    ? Math.round(haversineKm(fromCity.lat, fromCity.lng, toCity.lat, toCity.lng) * 1.25) // road factor
    : seeded(seed, 150, 1200);

  const results: DynamicSearchResult[] = [];

  // ── TRAIN (always available for any distance) ──────────────────────────────
  const trainNames = distKm < 350 ? TRAIN_NAMES_SHORT : distKm < 900 ? TRAIN_NAMES_MEDIUM : TRAIN_NAMES_LONG;
  const numTrains = distKm < 300 ? 3 : distKm < 700 ? 3 : 2;
  const TRAIN_DEPARTS = ['05:45', '08:00', '14:30', '17:15', '22:00'];

  for (let i = 0; i < numTrains; i++) {
    const trainSeed = hash(`${fromKey}${toKey}train${i}`);
    const avgSpeedKmh = seeded(trainSeed + 1, 70, 100);
    const durationMins = Math.round((distKm / avgSpeedKmh) * 60);
    const pricePerKm = distKm < 350 ? 1.8 : distKm < 700 ? 1.5 : 1.2;
    const price = Math.round((distKm * pricePerKm + seeded(trainSeed + 2, -50, 100)) / 10) * 10;
    const depart = TRAIN_DEPARTS[i % TRAIN_DEPARTS.length];
    const classes = distKm > 600
      ? ['2A Sleeper', '3A Sleeper', 'Sleeper Class']
      : ['CC Chair Car', '2S Seater', 'EC Executive'];
    results.push({
      id: `train-${i + 1}`,
      mode: 'train',
      provider: trainNames[i % trainNames.length],
      providerType: 'Indian Railways',
      icon: '🚂',
      price: Math.max(120, price),
      priceUnit: '/person',
      duration: fmtDuration(durationMins),
      durationMins,
      seats: seeded(trainSeed + 3, 4, 42),
      rating: parseFloat((4.0 + seeded(trainSeed + 4, 0, 9) / 10).toFixed(1)),
      departTime: depart,
      arrivalTime: addMins(depart, durationMins),
      tags: [classes[i % classes.length], 'Confirmed booking'],
      isBestValue: i === 0,
    });
  }

  // ── CAB (always available) ─────────────────────────────────────────────────
  const CAB_PROVIDERS = [
    { name: 'Ola Outstation', type: 'Cab Service', icon: '🚖' },
    { name: 'Uber Intercity',  type: 'Cab Service', icon: '🚕' },
    { name: 'Savaari',         type: 'Outstation Cab', icon: '🚗' },
  ];
  const numCabs = distKm < 500 ? 3 : 2;
  for (let i = 0; i < numCabs; i++) {
    const cabSeed = hash(`${fromKey}${toKey}cab${i}`);
    const pricePerKm = 13 + seeded(cabSeed, 0, 5);
    const price = Math.round((distKm * pricePerKm) / 50) * 50;
    const durationMins = Math.round((distKm / (seeded(cabSeed + 1, 80, 95))) * 60);
    const cab = CAB_PROVIDERS[i % CAB_PROVIDERS.length];
    results.push({
      id: `cab-${i + 1}`,
      mode: 'cab',
      provider: cab.name,
      providerType: cab.type,
      icon: cab.icon,
      price,
      priceUnit: '/trip',
      duration: fmtDuration(durationMins),
      durationMins,
      seats: 4,
      rating: parseFloat((4.0 + seeded(cabSeed + 2, 0, 8) / 10).toFixed(1)),
      departTime: 'Anytime',
      arrivalTime: 'Door-to-door',
      tags: ['Door-to-door', distKm > 400 ? 'Outstation' : 'AC', 'Driver included'],
      isBestValue: false,
    });
  }

  // ── BUS (< 900 km) ────────────────────────────────────────────────────────
  if (distKm < 900) {
    const numBuses = distKm < 300 ? 3 : 2;
    const BUS_DEPARTS = ['07:00', '21:30', '22:00', '08:30'];
    for (let i = 0; i < numBuses; i++) {
      const busSeed = hash(`${fromKey}${toKey}bus${i}`);
      const pricePerKm = 1.0 + seeded(busSeed, 0, 6) / 10;
      const price = Math.round((distKm * pricePerKm + seeded(busSeed + 1, -30, 50)) / 10) * 10;
      const durationMins = Math.round((distKm / (seeded(busSeed + 2, 55, 70))) * 60);
      const overnight = durationMins > 300;
      results.push({
        id: `bus-${i + 1}`,
        mode: 'bus',
        provider: BUS_NAMES[i % BUS_NAMES.length],
        providerType: 'Bus Service',
        icon: '🚌',
        price: Math.max(80, price),
        priceUnit: '/person',
        duration: fmtDuration(durationMins),
        durationMins,
        seats: seeded(busSeed + 3, 5, 30),
        rating: parseFloat((3.8 + seeded(busSeed + 4, 0, 10) / 10).toFixed(1)),
        departTime: BUS_DEPARTS[i % BUS_DEPARTS.length],
        arrivalTime: addMins(BUS_DEPARTS[i % BUS_DEPARTS.length], durationMins),
        tags: [overnight ? 'Sleeper' : 'Semi-Sleeper', 'AC', overnight ? 'Overnight' : 'Daytime'],
        isBestValue: false,
      });
    }
  }

  // ── FLIGHT (> 350 km) ─────────────────────────────────────────────────────
  if (distKm > 350) {
    const numFlights = distKm > 1000 ? 3 : 2;
    const FLIGHT_DEPARTS = ['06:00', '09:30', '12:45', '16:00', '19:15', '21:30'];
    for (let i = 0; i < numFlights; i++) {
      const flightSeed = hash(`${fromKey}${toKey}flight${i}`);
      const flightMins = 60 + Math.round((distKm / 800) * 60) + seeded(flightSeed, 0, 20);
      const basePrice = 1800 + Math.round((distKm / 1000) * 3500) + seeded(flightSeed + 1, -300, 800);
      const depart = FLIGHT_DEPARTS[i % FLIGHT_DEPARTS.length];
      results.push({
        id: `flight-${i + 1}`,
        mode: 'flight',
        provider: AIRLINE_NAMES[i % AIRLINE_NAMES.length],
        providerType: 'Airline',
        icon: '✈️',
        price: Math.round(basePrice / 100) * 100,
        priceUnit: '/person',
        duration: fmtDuration(flightMins),
        durationMins: flightMins,
        seats: seeded(flightSeed + 2, 3, 24),
        rating: parseFloat((4.1 + seeded(flightSeed + 3, 0, 8) / 10).toFixed(1)),
        departTime: depart,
        arrivalTime: addMins(depart, flightMins),
        tags: ['Nonstop', seeded(flightSeed + 4, 0, 1) ? 'Baggage incl.' : 'Hand baggage only'],
        isBestValue: false,
      });
    }
  }

  // ── BIKE / SCOOTER (< 180 km) ─────────────────────────────────────────────
  if (distKm < 180) {
    const bikeSeed = hash(`${fromKey}${toKey}bike`);
    const bikeMin = Math.round((distKm / 45) * 60);
    results.push({
      id: 'bike-1',
      mode: 'bike',
      provider: 'Rapido Outstation',
      providerType: 'Bike Taxi',
      icon: '🛵',
      price: Math.round((distKm * 6 + seeded(bikeSeed, -20, 30)) / 10) * 10,
      priceUnit: '/person',
      duration: fmtDuration(bikeMin),
      durationMins: bikeMin,
      seats: 1,
      rating: 4.2,
      departTime: 'Anytime',
      arrivalTime: 'Drop-off',
      tags: ['Budget', 'No-frills'],
      isBestValue: false,
    });
  }

  // ── Filter by mode ────────────────────────────────────────────────────────
  let filtered = modeFilter && modeFilter !== 'all'
    ? results.filter((r) => r.mode === modeFilter)
    : results;

  // ── Sort: trains first (best value), then by price ────────────────────────
  filtered.sort((a, b) => {
    if (a.isBestValue && !b.isBestValue) return -1;
    if (!a.isBestValue && b.isBestValue) return 1;
    return a.price - b.price;
  });

  return filtered;
}

// ─── City name lookup (for display) ──────────────────────────────────────────
export function resolveDisplayName(raw: string): string {
  return CITIES[raw.toLowerCase().trim()]?.displayName ?? raw;
}

// ─── City suggestions ─────────────────────────────────────────────────────────
export const CITY_SUGGESTIONS = [
  'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata',
  'Pune', 'Agra', 'Jaipur', 'Goa', 'Shimla', 'Lucknow', 'Ahmedabad',
  'Surat', 'Amritsar', 'Chandigarh', 'Kochi', 'Visakhapatnam', 'Coimbatore',
  'Indore', 'Bhopal', 'Nagpur', 'Patna', 'Varanasi', 'Mysore', 'Mangalore',
  'Thiruvananthapuram', 'Bhubaneswar', 'Guwahati', 'Raipur', 'Ranchi',
  'Coorg', 'Munnar', 'Manali', 'Rishikesh', 'Haridwar', 'Dehradun',
  'Nainital', 'Ooty', 'Pondicherry', 'Madurai', 'Lonavala', 'Nashik',
  'Aurangabad', 'Kolhapur', 'New Delhi',
];
