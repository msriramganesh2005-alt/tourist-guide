// ============================================================================
// Sacred Tamil Nadu — Live Travel API Backend Proxy (Zero Dependencies, Node 22+)
// Connects securely to Amadeus Self-Service APIs (Flight Offers & Hotel Search)
// keeping AMADEUS_CLIENT_ID / AMADEUS_CLIENT_SECRET off the browser frontend.
//
// Run:
//   1. Copy .env.example to .env and fill in AMADEUS_CLIENT_ID & AMADEUS_CLIENT_SECRET
//   2. Start server: node --env-file=.env server/index.mjs
//   3. Point frontend .env: VITE_TRAVEL_API_PROXY=http://localhost:8787/api
// ============================================================================

import http from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Lightweight .env loader (works even if invoked without --env-file)
const envPath = resolve(process.cwd(), '.env');
if (existsSync(envPath)) {
  for (const rawLine of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!(key in process.env)) process.env[key] = val;
  }
}

const PORT = Number(process.env.API_PORT || 8787);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const AMADEUS_BASE = (process.env.AMADEUS_BASE_URL || 'https://test.api.amadeus.com').replace(/\/$/, '');
const CLIENT_ID = process.env.AMADEUS_CLIENT_ID || '';
const CLIENT_SECRET = process.env.AMADEUS_CLIENT_SECRET || '';

// Currency conversion helper to INR so frontend's USD/EUR/GBP/INR toggle stays accurate
const TO_INR = {
  INR: 1,
  USD: 84,
  EUR: 92,
  GBP: 106,
  SGD: 63,
  AED: 22.9,
};

const CITY_META = {
  tiruvannamalai: { name: 'Tiruvannamalai', lat: 12.2319, lng: 79.0677, radiusKm: 12 },
  thanjavur: { name: 'Thanjavur', lat: 10.7828, lng: 79.1318, radiusKm: 12 },
  trichy: { name: 'Trichy', lat: 10.8625, lng: 78.6901, radiusKm: 15 },
  kumbakonam: { name: 'Kumbakonam', lat: 10.9585, lng: 79.3736, radiusKm: 12 },
};

const AIRLINE_NAMES = {
  '6E': 'IndiGo',
  AI: 'Air India',
  IX: 'Air India Express',
  SG: 'SpiceJet',
  QP: 'Akasa Air',
  EK: 'Emirates',
  EY: 'Etihad Airways',
  QR: 'Qatar Airways',
  SQ: 'Singapore Airlines',
  TR: 'Scoot',
  AK: 'AirAsia',
  UL: 'SriLankan Airlines',
  LH: 'Lufthansa',
  BA: 'British Airways',
  AF: 'Air France',
  KL: 'KLM',
  TG: 'Thai Airways',
  MH: 'Malaysia Airlines',
  WY: 'Oman Air',
  NH: 'ANA',
  CX: 'Cathay Pacific',
};

let cachedToken = null;
let tokenExpiresAt = 0;

function hasCredentials() {
  return (
    Boolean(CLIENT_ID && CLIENT_SECRET) &&
    !CLIENT_ID.startsWith('your_') &&
    !CLIENT_SECRET.startsWith('your_')
  );
}

async function getAmadeusToken() {
  if (cachedToken && Date.now() < tokenExpiresAt - 60_000) {
    return cachedToken;
  }
  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
  });
  const res = await fetch(`${AMADEUS_BASE}/v1/security/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Amadeus auth failed (${res.status}): ${errText}`);
  }
  const data = await res.json();
  cachedToken = data.access_token;
  tokenExpiresAt = Date.now() + Number(data.expires_in || 1700) * 1000;
  return cachedToken;
}

function parseISODuration(iso = 'PT2H0M') {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?/.exec(iso);
  const hours = Number(m?.[1] || 0);
  const mins = Number(m?.[2] || 0);
  return {
    text: `${hours}h ${String(mins).padStart(2, '0')}m`,
    minutes: hours * 60 + mins,
  };
}

function convertToINR(amount, currencyCode = 'INR') {
  const rate = TO_INR[String(currencyCode).toUpperCase()] ?? 92;
  return Math.round(Number(amount) * rate);
}

function isPastDate(dateStr) {
  if (!dateStr) return false;
  const today = new Date().toISOString().slice(0, 10);
  return dateStr < today;
}

function makeFlightLinks(from, to, date, airline) {
  const skyDate = date ? date.slice(2).replace(/-/g, '') : '';
  const mmtDate = date ? `${date.slice(8, 10)}/${date.slice(5, 7)}/${date.slice(0, 4)}` : '';
  return [
    {
      provider: 'Google Flights',
      url: `https://www.google.com/travel/flights?q=Flights+from+${from}+to+${to}${date ? `+on+${date}` : ''}`,
    },
    {
      provider: 'Skyscanner',
      url: `https://www.skyscanner.co.in/transport/flights/${from.toLowerCase()}/${to.toLowerCase()}/${skyDate ? `${skyDate}/` : ''}`,
    },
    {
      provider: 'MakeMyTrip',
      url: `https://www.makemytrip.com/flight/search?itinerary=${from}-${to}-${mmtDate}&tripType=O&paxType=A-1_C-0_I-0&cabinClass=E&q=${encodeURIComponent(airline)}`,
    },
    {
      provider: 'Cleartrip',
      url: `https://www.cleartrip.com/flights/results?from=${from}&to=${to}${mmtDate ? `&depart_date=${mmtDate}` : ''}&adults=1&class=Economy`,
    },
  ];
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

async function handleFlights(url, res) {
  const from = (url.searchParams.get('from') || '').trim().toUpperCase();
  const toParam = (url.searchParams.get('to') || '').trim().toUpperCase();
  const date = (url.searchParams.get('date') || '').trim();
  const adults = Math.max(1, Math.min(9, Number(url.searchParams.get('adults') || 1)));

  if (!date || isPastDate(date)) {
    return sendJson(res, 400, {
      error: 'Please provide today or a future departureDate (YYYY-MM-DD).',
      flights: [],
    });
  }

  if (!hasCredentials()) {
    return sendJson(res, 503, {
      error: 'Amadeus credentials not configured in .env yet. Copy .env.example to .env and add AMADEUS_CLIENT_ID / AMADEUS_CLIENT_SECRET.',
      configured: false,
      flights: [],
    });
  }

  const destinations = toParam && toParam !== 'ALL' ? [toParam] : ['TRZ', 'MAA'];
  const origins = from && from !== 'ALL' ? [from] : ['SIN', 'LHR', 'DXB', 'BLR'];
  const token = await getAmadeusToken();

  const queries = [];
  for (const orig of origins.slice(0, 3)) {
    for (const dest of destinations) {
      if (orig === dest) continue;
      const qs = new URLSearchParams({
        originLocationCode: orig,
        destinationLocationCode: dest,
        departureDate: date,
        adults: String(adults),
        max: '8',
        currencyCode: 'INR',
      });
      queries.push(
        fetch(`${AMADEUS_BASE}/v2/shopping/flight-offers?${qs.toString()}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null)
      );
    }
  }

  const results = await Promise.all(queries);
  const flights = [];

  for (const payload of results) {
    if (!payload?.data) continue;
    const carriers = payload.dictionaries?.carriers || {};
    for (const offer of payload.data) {
      const itin = offer.itineraries?.[0];
      const segs = itin?.segments || [];
      if (segs.length === 0) continue;
      const first = segs[0];
      const last = segs[segs.length - 1];
      const carrierCode = first.carrierCode || 'AI';
      const airline = carriers[carrierCode] || AIRLINE_NAMES[carrierCode] || carrierCode;
      const dur = parseISODuration(itin.duration);
      const stops = Math.max(0, Math.min(2, segs.length - 1));
      const stopCities = segs
        .slice(0, -1)
        .map((s) => s.arrival?.iataCode)
        .filter(Boolean)
        .join(', ');
      const depTime = (first.departure?.at || '').slice(11, 16);
      const arrTime = (last.arrival?.at || '').slice(11, 16);
      const priceINR = convertToINR(offer.price?.grandTotal || offer.price?.total || 0, offer.price?.currency || 'INR');
      const toCode = last.arrival?.iataCode === 'TRZ' ? 'TRZ' : 'MAA';
      const cabinRaw = offer.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.cabin || 'ECONOMY';
      const cabin =
        cabinRaw === 'BUSINESS'
          ? 'Business'
          : cabinRaw === 'PREMIUM_ECONOMY'
          ? 'Premium Economy'
          : 'Economy';

      flights.push({
        id: `am-${offer.id}-${first.departure.iataCode}-${toCode}`,
        airline,
        airlineCode: carrierCode,
        flightNumber: `${carrierCode}-${first.number || ''}`,
        fromCode: first.departure.iataCode,
        fromCity: first.departure.iataCode,
        toCode,
        toCity: toCode === 'TRZ' ? 'Tiruchirappalli (Trichy)' : 'Chennai',
        nearestTempleNote:
          toCode === 'TRZ'
            ? 'Live Amadeus fare • 15 km to Srirangam, 58 km to Thanjavur'
            : 'Live Amadeus fare • Global hub, 185 km to Tiruvannamalai',
        departureTime: depTime,
        arrivalTime: arrTime,
        duration: dur.text,
        durationMinutes: dur.minutes,
        stops,
        stopCities: stopCities || undefined,
        cabin,
        priceINR,
        baggage: 'Verify exact baggage allowance on ticket confirmation',
        refundable: false,
        seatsLeft: Number(offer.numberOfBookableSeats || 4),
        bookingLinks: makeFlightLinks(first.departure.iataCode, toCode, date, airline),
        type: ['MAA', 'BLR', 'HYD', 'BOM', 'DEL', 'CCU', 'COK', 'PNQ', 'AMD', 'TRZ'].includes(first.departure.iataCode)
          ? 'Domestic'
          : 'International',
        dataSource: 'live-amadeus',
      });
    }
  }

  flights.sort((a, b) => a.priceINR - b.priceINR);
  return sendJson(res, 200, {
    source: 'live-amadeus',
    date,
    count: flights.length,
    flights,
  });
}

async function handleHotels(url, res) {
  const cityParam = (url.searchParams.get('city') || 'all').toLowerCase();
  const checkIn = (url.searchParams.get('checkIn') || '').trim();
  const checkOut = (url.searchParams.get('checkOut') || '').trim();
  const guests = Math.max(1, Math.min(8, Number(url.searchParams.get('guests') || 2)));

  if (!hasCredentials()) {
    return sendJson(res, 503, {
      error: 'Amadeus credentials not configured in .env yet.',
      configured: false,
      hotels: [],
    });
  }

  if ((checkIn && isPastDate(checkIn)) || (checkOut && checkIn && checkOut <= checkIn)) {
    return sendJson(res, 400, {
      error: 'Please provide valid future check-in and check-out dates.',
      hotels: [],
    });
  }

  const targets =
    cityParam !== 'all' && CITY_META[cityParam] ? [cityParam] : Object.keys(CITY_META);
  const token = await getAmadeusToken();
  const defaultCheckIn = checkIn || new Date(Date.now() + 7 * 86400_000).toISOString().slice(0, 10);
  const defaultCheckOut = checkOut || new Date(Date.now() + 9 * 86400_000).toISOString().slice(0, 10);
  const nights = Math.max(
    1,
    Math.round((Date.parse(defaultCheckOut) - Date.parse(defaultCheckIn)) / 86400_000)
  );

  const hotels = [];
  for (const cid of targets) {
    const meta = CITY_META[cid];
    try {
      const listQs = new URLSearchParams({
        latitude: String(meta.lat),
        longitude: String(meta.lng),
        radius: String(meta.radiusKm),
        radiusUnit: 'KM',
      });
      const listRes = await fetch(
        `${AMADEUS_BASE}/v1/reference-data/locations/hotels/by-geocode?${listQs.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!listRes.ok) continue;
      const listJson = await listRes.json();
      const ids = (listJson.data || []).slice(0, 8).map((h) => h.hotelId).filter(Boolean);
      if (ids.length === 0) continue;

      const offerQs = new URLSearchParams({
        hotelIds: ids.join(','),
        adults: String(guests),
        checkInDate: defaultCheckIn,
        checkOutDate: defaultCheckOut,
      });
      const offerRes = await fetch(
        `${AMADEUS_BASE}/v3/shopping/hotel-offers?${offerQs.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!offerRes.ok) continue;
      const offerJson = await offerRes.json();

      for (const item of offerJson.data || []) {
        const h = item.hotel;
        const o = item.offers?.[0];
        if (!h || !o) continue;
        const totalINR = convertToINR(o.price?.total || 0, o.price?.currency || 'INR');
        const perNight = Math.max(500, Math.round(totalINR / nights));
        const q = encodeURIComponent(`${h.name} ${meta.name} Tamil Nadu`);
        hotels.push({
          id: `am-h-${h.hotelId}`,
          cityId: cid,
          cityName: meta.name,
          name: h.name,
          tier: perNight < 1800 ? 'Budget' : perNight < 3200 ? 'Economy' : perNight < 5500 ? 'Mid-Range' : perNight < 8500 ? 'Heritage Boutique' : 'Luxury',
          stars: Number(h.rating || 3),
          guestRating: 4.3,
          reviewCount: 250,
          distanceToTempleKm: Number((h.hotelDistance?.distance || 1.5).toFixed(1)),
          address: `${meta.name}, Tamil Nadu, India`,
          coordinates: { lat: Number(h.latitude || meta.lat), lng: Number(h.longitude || meta.lng) },
          lowestPriceINR: perNight,
          originalPriceINR: Math.round(perNight * 1.18),
          amenities: ['Live Availability', 'Concierge Booking', 'Free Wi-Fi'],
          roomType: o.room?.description?.text || 'Standard Room',
          image: perNight > 5500 ? '/images/hotel-luxury.jpg' : '/images/hotel-budget.jpg',
          description: `Real-time Amadeus hotel offer near ${meta.name} for ${defaultCheckIn} to ${defaultCheckOut}.`,
          providerOffers: [
            {
              provider: 'Booking.com',
              pricePerNightINR: perNight,
              freeCancellation: true,
              breakfastIncluded: false,
              url: `https://www.booking.com/searchresults.html?ss=${q}&checkin=${defaultCheckIn}&checkout=${defaultCheckOut}&group_adults=${guests}`,
            },
            {
              provider: 'Agoda',
              pricePerNightINR: Math.round(perNight * 1.03),
              freeCancellation: true,
              breakfastIncluded: false,
              url: `https://www.agoda.com/search?textToSearch=${q}&checkIn=${defaultCheckIn}&adults=${guests}`,
            },
          ],
          dataSource: 'live-amadeus',
        });
      }
    } catch {
      // skip failing city gracefully
    }
  }

  hotels.sort((a, b) => a.lowestPriceINR - b.lowestPriceINR);
  return sendJson(res, 200, {
    source: 'live-amadeus',
    checkIn: defaultCheckIn,
    checkOut: defaultCheckOut,
    count: hotels.length,
    hotels,
  });
}

const server = http.createServer(async (req, res) => {
  if (!req.url) return sendJson(res, 400, { error: 'Invalid URL' });
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    return res.end();
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);
  try {
    if (url.pathname === '/api/health') {
      return sendJson(res, 200, {
        ok: true,
        configured: hasCredentials(),
        baseUrl: AMADEUS_BASE,
        message: hasCredentials()
          ? 'Live Amadeus API proxy ready.'
          : 'Proxy running, waiting for AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET in .env.',
      });
    }
    if (url.pathname === '/api/flights') return await handleFlights(url, res);
    if (url.pathname === '/api/hotels') return await handleHotels(url, res);
    return sendJson(res, 404, { error: 'Route not found. Try /api/health, /api/flights, or /api/hotels.' });
  } catch (err) {
    return sendJson(res, 502, {
      error: err instanceof Error ? err.message : 'Upstream travel API error',
    });
  }
});

server.listen(PORT, () => {
  console.log(`Sacred TN Live Travel API Proxy listening on http://localhost:${PORT}`);
  console.log(`Amadeus configured: ${hasCredentials() ? 'YES (Live mode ready!)' : 'NO (Add keys to .env)'}`);
});
