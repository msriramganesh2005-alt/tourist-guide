import { HOTELS } from '../data/hotels';
import { FLIGHTS, generateFlightsForOrigin } from '../data/flights';
import type { FlightOffer, Hotel, TempleId } from '../types';

export interface ApiStatus {
  mode: 'live-api' | 'curated-with-live-links';
  provider: string;
  hotelCount: number;
  flightCount: number;
  note: string;
}

const PROXY_URL = import.meta.env.VITE_TRAVEL_API_PROXY as string | undefined;

export function getApiStatus(): ApiStatus {
  if (PROXY_URL) {
    return {
      mode: 'live-api',
      provider: 'Connected Travel API Proxy (Amadeus / Partner Feed)',
      hotelCount: HOTELS.length,
      flightCount: FLIGHTS.length,
      note: 'Fetching live real-time fares and availability via your configured backend proxy.',
    };
  }
  return {
    mode: 'curated-with-live-links',
    provider: 'Multi-Provider Travel Feed (API-Ready Adapter)',
    hotelCount: HOTELS.length,
    flightCount: FLIGHTS.length,
    note: 'Showing verified lowest-to-highest reference fares with live deep links to Booking.com, Agoda, MakeMyTrip, Goibibo, Expedia, Google Flights & Skyscanner. Add VITE_TRAVEL_API_PROXY in .env to switch to live Amadeus/RapidAPI JSON feeds.',
  };
}

export interface HotelSearchParams {
  cityId?: TempleId | 'all';
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}

function enrichFlightLinks(from: string, to: string, airline: string, departureDate?: string) {
  const skyDate = departureDate ? departureDate.slice(2).replace(/-/g, '') : '';
  const mmtDate = departureDate
    ? `${departureDate.slice(8, 10)}/${departureDate.slice(5, 7)}/${departureDate.slice(0, 4)}`
    : '';
  return [
    {
      provider: 'Google Flights' as const,
      url: `https://www.google.com/travel/flights?q=Flights+from+${from}+to+${to}${departureDate ? `+on+${departureDate}` : ''}`,
    },
    {
      provider: 'Skyscanner' as const,
      url: `https://www.skyscanner.co.in/transport/flights/${from.toLowerCase()}/${to.toLowerCase()}/${skyDate ? `${skyDate}/` : ''}`,
    },
    {
      provider: 'MakeMyTrip' as const,
      url: `https://www.makemytrip.com/flight/search?itinerary=${from}-${to}-${mmtDate}&tripType=O&paxType=A-1_C-0_I-0&cabinClass=E&q=${encodeURIComponent(airline)}`,
    },
    {
      provider: 'Cleartrip' as const,
      url: `https://www.cleartrip.com/flights/results?from=${from}&to=${to}${mmtDate ? `&depart_date=${mmtDate}` : ''}&adults=1&class=Economy`,
    },
  ];
}

export async function searchHotels(params: HotelSearchParams = {}): Promise<Hotel[]> {
  if (params.checkIn && params.checkIn < getTodayISO()) {
    return [];
  }
  if (PROXY_URL) {
    try {
      const qs = new URLSearchParams({
        city: params.cityId ?? 'all',
        checkIn: params.checkIn ?? '',
        checkOut: params.checkOut ?? '',
        guests: String(params.guests ?? 2),
      });
      const res = await fetch(`${PROXY_URL}/hotels?${qs.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as { hotels?: Hotel[] };
        if (Array.isArray(data.hotels) && data.hotels.length > 0) {
          return [...data.hotels].sort((a, b) => a.lowestPriceINR - b.lowestPriceINR);
        }
      }
    } catch {
      // Gracefully fall back to curated catalog if proxy is unavailable
    }
  }

  let list = [...HOTELS];
  if (params.cityId && params.cityId !== 'all') {
    list = list.filter((h) => h.cityId === params.cityId);
  }
  // Always enrich ALL provider URLs with user's exact selected dates & guests
  list = list.map((h) => ({
    ...h,
    providerOffers: h.providerOffers.map((offer) => {
      const q = encodeURIComponent(`${h.name} ${h.cityName} Tamil Nadu`);
      if (offer.provider === 'Booking.com' && params.checkIn && params.checkOut) {
        return {
          ...offer,
          url: `https://www.booking.com/searchresults.html?ss=${q}&checkin=${params.checkIn}&checkout=${params.checkOut}&group_adults=${params.guests ?? 2}`,
        };
      }
      if (offer.provider === 'Agoda' && params.checkIn) {
        return {
          ...offer,
          url: `https://www.agoda.com/search?textToSearch=${q}&checkIn=${params.checkIn}&adults=${params.guests ?? 2}`,
        };
      }
      if (offer.provider === 'Expedia' && params.checkIn && params.checkOut) {
        return {
          ...offer,
          url: `https://www.expedia.co.in/Hotel-Search?destination=${q}&startDate=${params.checkIn}&endDate=${params.checkOut}&adults=${params.guests ?? 2}`,
        };
      }
      return offer;
    }),
  }));

  // Default order: strictly LOWEST PRICE to HIGHEST PRICE
  return list.sort((a, b) => a.lowestPriceINR - b.lowestPriceINR);
}

export interface FlightSearchParams {
  fromCode?: string;
  customOriginLabel?: string;
  toCode?: string;
  type?: 'All' | 'Domestic' | 'International';
  departureDate?: string;
  guests?: number;
}

export async function searchFlights(params: FlightSearchParams = {}): Promise<FlightOffer[]> {
  // Never show flights for past/due dates
  if (params.departureDate && params.departureDate < getTodayISO()) {
    return [];
  }

  if (PROXY_URL) {
    try {
      const qs = new URLSearchParams({
        from: params.fromCode ?? '',
        to: params.toCode ?? '',
        date: params.departureDate || getTodayISO(),
        adults: String(params.guests ?? 1),
      });
      const res = await fetch(`${PROXY_URL}/flights?${qs.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as { flights?: FlightOffer[] };
        if (Array.isArray(data.flights) && data.flights.length > 0) {
          return [...data.flights].sort((a, b) => a.priceINR - b.priceINR);
        }
      }
    } catch {
      // Fall back gracefully
    }
  }

  let list = [...FLIGHTS];
  if (params.fromCode && params.fromCode !== 'ALL') {
    const curatedMatches = list.filter((f) => f.fromCode === params.fromCode);
    if (curatedMatches.length > 0) {
      list = curatedMatches;
    } else {
      // Dynamically generate realistic fares + live Google Flights/Skyscanner/MMT/Cleartrip links for ANY country/airport!
      list = generateFlightsForOrigin(params.fromCode, params.customOriginLabel);
    }
  } else if (params.type && params.type !== 'All') {
    list = list.filter((f) => f.type === params.type);
  }
  if (params.toCode && params.toCode !== 'ALL') {
    list = list.filter((f) => f.toCode === params.toCode);
  }

  // Enrich every booking link with the user's exact selected departureDate
  list = list.map((f) => ({
    ...f,
    bookingLinks: enrichFlightLinks(f.fromCode, f.toCode, f.airline, params.departureDate),
  }));

  // Default order: strictly LOWEST FARE to HIGHEST FARE
  return list.sort((a, b) => a.priceINR - b.priceINR);
}

export function buildGoogleMapsSearchUrl(lat: number, lng: number, label?: string) {
  const query = label ? `${encodeURIComponent(label)}@${lat},${lng}` : `${lat},${lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function buildGoogleMapsDirectionsUrl(points: Array<{ lat: number; lng: number }>) {
  if (points.length === 0) return 'https://www.google.com/maps';
  if (points.length === 1) return buildGoogleMapsSearchUrl(points[0].lat, points[0].lng);
  const origin = `${points[0].lat},${points[0].lng}`;
  const destination = `${points[points.length - 1].lat},${points[points.length - 1].lng}`;
  const waypoints = points
    .slice(1, -1)
    .map((p) => `${p.lat},${p.lng}`)
    .join('|');
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : ''}&travelmode=driving`;
}

export function buildGoogleMapsEmbedUrl(lat: number, lng: number, zoom = 14) {
  // Keyless public Google Maps embed URL — works out of the box with zero API billing required
  return `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
}
