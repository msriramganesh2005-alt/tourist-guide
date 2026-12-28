# Travel API Proxy (Flights & Enquiries)

This project includes a zero-dependency Node 22+ backend proxy (`server/index.mjs`) providing:

- `GET /api/health` — checks server and Amadeus flight API status
- `GET /api/flights?from=...&to=...&date=...&adults=...` — fetches live Amadeus flight offers sorted lowest to highest
- `POST /api/enquiries` — validates and logs travel enquiries from the Contact Us page

## Setup for Live Flight Data

1. Create a free developer account at [https://developers.amadeus.com](https://developers.amadeus.com).
2. Copy `.env.example` to `.env` and add `AMADEUS_CLIENT_ID`, `AMADEUS_CLIENT_SECRET`, and `VITE_TRAVEL_API_PROXY=http://localhost:8787/api`.
3. Run `npm run server` alongside `npm run dev`.

*(All hotel and accommodation booking endpoints have been permanently removed — this is strictly a tourism and travel discovery platform.)*
