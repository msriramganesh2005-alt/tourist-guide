// ============================================================================
// Discover Tamil Nadu — Travel API Backend Proxy (Zero Dependencies, Node 22+)
// Connects securely to Amadeus Self-Service Flight Offers API
// keeping AMADEUS_CLIENT_ID / AMADEUS_CLIENT_SECRET off the browser frontend.
//
// Run:
//   1. Copy .env.example to .env and fill in AMADEUS_CLIENT_ID & AMADEUS_CLIENT_SECRET
//   2. Start server: npm run server
//   3. Point frontend .env: VITE_TRAVEL_API_PROXY=http://localhost:8787/api
// ============================================================================

import http from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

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

const TO_INR = {
  INR: 1,
  USD: 84,
  EUR: 92,
  GBP: 106,
  SGD: 63,
  AED: 22.9,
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
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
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
      error: 'Amadeus credentials not configured in .env yet.',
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

// Lightweight validated travel enquiry endpoint (saves to in-memory log; connect email/CRM webhook in production)
const enquiries = [];

async function handleEnquiry(req, res) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  try {
    const body = JSON.parse(raw || '{}');
    const required = ['fullName', 'email', 'country', 'phone', 'destination', 'experienceType'];
    const missing = required.filter((k) => !body[k] || String(body[k]).trim() === '');
    if (missing.length > 0) {
      return sendJson(res, 400, { error: `Missing required fields: ${missing.join(', ')}` });
    }
    const ref = `DTN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = { ref, receivedAt: new Date().toISOString(), ...body };
    enquiries.push(record);
    console.log(`[ENQUIRY] ${ref} from ${body.fullName} (${body.country}) — ${body.email}`);
    return sendJson(res, 201, {
      ok: true,
      ref,
      message: 'Your travel enquiry has been received by our team.',
    });
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON request body.' });
  }
}

const server = http.createServer(async (req, res) => {
  if (!req.url) return sendJson(res, 400, { error: 'Invalid URL' });
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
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
          ? 'Live Amadeus Flight API proxy ready.'
          : 'Proxy running, waiting for AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET in .env.',
      });
    }
    if (url.pathname === '/api/flights' && req.method === 'GET') return await handleFlights(url, res);
    if (url.pathname === '/api/enquiries' && req.method === 'POST') return await handleEnquiry(req, res);
    return sendJson(res, 404, { error: 'Route not found. Try /api/health, /api/flights, or POST /api/enquiries.' });
  } catch (err) {
    return sendJson(res, 502, {
      error: err instanceof Error ? err.message : 'Upstream travel API error',
    });
  }
});

server.listen(PORT, () => {
  console.log(`Discover Tamil Nadu API Proxy listening on http://localhost:${PORT}`);
  console.log(`Amadeus flights configured: ${hasCredentials() ? 'YES' : 'NO (Add keys to .env)'}`);
});
