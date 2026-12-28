import { FLIGHTS, generateFlightsForOrigin } from '../data/flights';
import type { FlightOffer } from '../types';

export interface ApiStatus {
  mode: 'live-api' | 'curated-with-live-links';
  provider: string;
  flightCount: number;
  note: string;
}

const PROXY_URL = import.meta.env.VITE_TRAVEL_API_PROXY as string | undefined;

export function getApiStatus(): ApiStatus {
  if (PROXY_URL) {
    return {
      mode: 'live-api',
      provider: 'Connected Flight API Proxy (Amadeus)',
      flightCount: FLIGHTS.length,
      note: 'Fetching live real-time flight schedules and reference fares via your configured backend proxy.',
    };
  }
  return {
    mode: 'curated-with-live-links',
    provider: 'International Flight Discovery Guide',
    flightCount: FLIGHTS.length,
    note: 'Showing estimated planning fares (lowest to highest) with direct date-aware links to Google Flights, Skyscanner, MakeMyTrip, and Cleartrip.',
  };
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

export interface FlightSearchParams {
  fromCode?: string;
  customOriginLabel?: string;
  toCode?: string;
  type?: 'All' | 'Domestic' | 'International';
  departureDate?: string;
  guests?: number;
}

export async function searchFlights(params: FlightSearchParams = {}): Promise<FlightOffer[]> {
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
      // Fall back gracefully to estimated planning catalog
    }
  }

  let list = [...FLIGHTS];
  if (params.fromCode && params.fromCode !== 'ALL') {
    const curatedMatches = list.filter((f) => f.fromCode === params.fromCode);
    list =
      curatedMatches.length > 0
        ? curatedMatches
        : generateFlightsForOrigin(params.fromCode, params.customOriginLabel);
  } else if (params.type && params.type !== 'All') {
    list = list.filter((f) => f.type === params.type);
  }
  if (params.toCode && params.toCode !== 'ALL') {
    list = list.filter((f) => f.toCode === params.toCode);
  }

  list = list.map((f) => ({
    ...f,
    bookingLinks: enrichFlightLinks(f.fromCode, f.toCode, f.airline, params.departureDate),
  }));

  return list.sort((a, b) => a.priceINR - b.priceINR);
}

export interface TravelEnquiryPayload {
  fullName: string;
  email: string;
  country: string;
  phone: string;
  destination: string;
  experienceType: string;
  travelers: number;
  travelPeriod: string;
  message: string;
  itinerarySummary?: string;
}

export interface EnquiryResult {
  mode: 'backend-api' | 'prepared-mailto';
  ok: boolean;
  ref?: string;
  message: string;
}

export async function submitTravelEnquiry(payload: TravelEnquiryPayload): Promise<EnquiryResult> {
  if (PROXY_URL) {
    const res = await fetch(`${PROXY_URL}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'Unable to submit your enquiry right now. Please try again.');
    }
    return {
      mode: 'backend-api',
      ok: true,
      ref: data.ref,
      message: data.message || 'Your travel enquiry has been received by our team.',
    };
  }

  // No fake submission — clearly indicate static preview mode so user can copy or send directly via email
  return {
    mode: 'prepared-mailto',
    ok: true,
    message:
      'Your enquiry summary is ready below. No backend server is connected in this static preview — use "Copy Enquiry Summary" or "Open in Email App" to send it directly to our travel desk.',
  };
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
  return `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
}
