# Enabling Real-Time Live Flights & Hotels (Amadeus Free Tier)

This app includes a **zero-dependency Node 22+ backend proxy** (`server/index.mjs`) that connects safely to **Amadeus Self-Service APIs** for live, date-specific flight offers and hotel rates.

## 2-Minute Setup

1. Create a free developer account at [https://developers.amadeus.com](https://developers.amadeus.com)
2. Create an app in your dashboard to get your:
   - `AMADEUS_CLIENT_ID`
   - `AMADEUS_CLIENT_SECRET`
3. Copy `.env.example` to `.env` in `d:\tourist`:
   ```env
   VITE_TRAVEL_API_PROXY=http://localhost:8787/api
   AMADEUS_CLIENT_ID=paste_your_client_id
   AMADEUS_CLIENT_SECRET=paste_your_client_secret
   AMADEUS_BASE_URL=https://test.api.amadeus.com
   ```
   *(Switch `AMADEUS_BASE_URL` to `https://api.amadeus.com` when approved for production.)*
4. Run the proxy server in one terminal:
   ```powershell
   npm run server
   ```
5. Run (or restart) the frontend in another terminal:
   ```powershell
   npm run dev
   ```
6. Open `http://localhost:8787/api/health` to confirm `"configured": true`. Once active, changing departure dates or check-in/check-out dates in the web app fetches **real live airlines, schedules, and prices** sorted lowest → highest!
