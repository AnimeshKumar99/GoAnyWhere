import axios from 'axios';
import { CITIES } from '../data/cities';
import { DynamicSearchResult } from '../data/cities';

const AMADEUS_AUTH_URL  = 'https://test.api.amadeus.com/v1/security/oauth2/token';
const AMADEUS_OFFER_URL = 'https://test.api.amadeus.com/v2/shopping/flight-offers';

let cachedToken: string | null = null;
let tokenExpiry = 0;

async function getToken(): Promise<string | null> {
  const key    = process.env.AMADEUS_API_KEY;
  const secret = process.env.AMADEUS_API_SECRET;
  if (!key || !secret) return null;

  if (cachedToken && Date.now() < tokenExpiry) return cachedToken;

  try {
    const res = await axios.post(
      AMADEUS_AUTH_URL,
      new URLSearchParams({ grant_type: 'client_credentials', client_id: key, client_secret: secret }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 5000 },
    );
    cachedToken  = res.data.access_token;
    tokenExpiry  = Date.now() + (res.data.expires_in - 60) * 1000;
    return cachedToken;
  } catch {
    return null;
  }
}

export async function enrichFlightsWithAmadeus(
  fromRaw: string,
  toRaw: string,
  date: string,
  passengers: number,
  existing: DynamicSearchResult[],
): Promise<DynamicSearchResult[]> {

  const token = await getToken();
  if (!token) return existing; // no API key — return dynamic mock flights

  const fromCity = CITIES[fromRaw.toLowerCase().trim()];
  const toCity   = CITIES[toRaw.toLowerCase().trim()];
  if (!fromCity?.code || !toCity?.code) return existing;

  const travelDate = date || new Date().toISOString().slice(0, 10);

  try {
    const res = await axios.get(AMADEUS_OFFER_URL, {
      headers: { Authorization: `Bearer ${token}` },
      params: {
        originLocationCode:      fromCity.code,
        destinationLocationCode: toCity.code,
        departureDate:           travelDate,
        adults:                  passengers || 1,
        max:                     5,
        currencyCode:            'INR',
      },
      timeout: 8000,
    });

    const offers: DynamicSearchResult[] = (res.data.data || []).map((offer: any, i: number) => {
      const seg     = offer.itineraries[0].segments[0];
      const depart  = seg.departure.at.slice(11, 16);
      const arrive  = seg.arrival.at.slice(11, 16);
      const price   = Math.round(parseFloat(offer.price.grandTotal));
      const carrier = offer.validatingAirlineCodes?.[0] ?? seg.carrierCode;
      const stops   = offer.itineraries[0].segments.length - 1;

      // Parse ISO duration like PT1H30M
      const durStr  = offer.itineraries[0].duration || 'PT2H';
      const hMatch  = durStr.match(/(\d+)H/);
      const mMatch  = durStr.match(/(\d+)M/);
      const dMins   = (hMatch ? parseInt(hMatch[1]) : 0) * 60 + (mMatch ? parseInt(mMatch[1]) : 0);

      return {
        id: `flight-live-${i + 1}`,
        mode: 'flight' as const,
        provider: carrier,
        providerType: 'Airline (Live)',
        icon: '✈️',
        price,
        priceUnit: '/person',
        duration: `${Math.floor(dMins / 60)}h ${dMins % 60}m`,
        durationMins: dMins,
        seats: parseInt(offer.numberOfBookableSeats || '9'),
        rating: 4.2,
        departTime: depart,
        arrivalTime: arrive,
        tags: [stops === 0 ? 'Nonstop' : `${stops} stop`, 'Live price'],
        isBestValue: false,
      };
    });

    // Replace the mock flights with live ones
    const nonFlights = existing.filter((r) => r.mode !== 'flight');
    return [...nonFlights, ...offers];
  } catch {
    return existing; // Amadeus failed — fall back to mock
  }
}
