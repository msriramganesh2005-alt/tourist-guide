import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, PlugZap, Plane, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { WORLD_ORIGINS } from '../data/flights';
import { FlightCard } from '../components/FlightCard';
import { getApiStatus, searchFlights } from '../services/travelApi';
import type { FlightOffer } from '../types';
import { useTrip } from '../context/TripContext';

type FlightSort = 'price-asc' | 'price-desc' | 'duration-asc';

export const FlightsPage: React.FC = () => {
  const { plan, toggleConciergeService, formatPrice } = useTrip();
  const flightServiceEnabled = plan.conciergeServices.flightBookingManaged;
  const [flights, setFlights] = useState<FlightOffer[]>([]);
  const [loading, setLoading] = useState(true);

  const [tripType, setTripType] = useState<'All' | 'Domestic' | 'International'>('All');
  const [fromCode, setFromCode] = useState('ALL');
  const [customAirportCode, setCustomAirportCode] = useState('');
  const [customAirportCity, setCustomAirportCity] = useState('');
  const [toCode, setToCode] = useState('ALL');
  const [stopsFilter, setStopsFilter] = useState<'all' | '0' | '1'>('all');
  const [cabinFilter, setCabinFilter] = useState<string>('All');
  const [sortMode, setSortMode] = useState<FlightSort>('price-asc');
  const [travelDate, setTravelDate] = useState('');

  const todayISO = new Date().toISOString().slice(0, 10);
  const isPastSelectedDate = Boolean(travelDate && travelDate < todayISO);
  const apiStatus = getApiStatus();

  const regions = useMemo(
    () => Array.from(new Set(WORLD_ORIGINS.map((o) => o.region))),
    []
  );

  const effectiveFromCode =
    fromCode === 'CUSTOM'
      ? (customAirportCode.trim().toUpperCase().slice(0, 3) || 'XXX')
      : fromCode;

  useEffect(() => {
    let active = true;
    if (fromCode === 'CUSTOM' && customAirportCode.trim().length < 2) {
      setFlights([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    searchFlights({
      type: tripType,
      fromCode: effectiveFromCode,
      customOriginLabel: customAirportCity.trim() || effectiveFromCode,
      toCode,
      departureDate: travelDate,
    }).then((list) => {
      if (active) {
        setFlights(list);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [tripType, fromCode, effectiveFromCode, customAirportCity, customAirportCode, toCode, travelDate]);

  const filtered = useMemo(() => {
    const list = flights.filter((f) => {
      if (stopsFilter === '0' && f.stops !== 0) return false;
      if (stopsFilter === '1' && f.stops !== 1) return false;
      if (cabinFilter !== 'All' && f.cabin !== cabinFilter) return false;
      return true;
    });
    return list.sort((a, b) => {
      if (sortMode === 'price-asc') return a.priceINR - b.priceINR;
      if (sortMode === 'price-desc') return b.priceINR - a.priceINR;
      return a.durationMinutes - b.durationMinutes;
    });
  }, [flights, stopsFilter, cabinFilter, sortMode]);

  const clearAll = () => {
    setTripType('All');
    setFromCode('ALL');
    setCustomAirportCode('');
    setCustomAirportCity('');
    setToCode('ALL');
    setStopsFilter('all');
    setCabinFilter('All');
    setSortMode('price-asc');
  };

  const lowestFare = filtered.length > 0 ? Math.min(...filtered.map((f) => f.priceINR)) : null;

  return (
    <div className="container animate-fade-up" style={{ paddingTop: 26, paddingBottom: 32 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>Flight Tickets (Lowest Fare → Highest)</span>
      </div>

      <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14 }}>
        <div>
          <span className="eyebrow eyebrow-gold">International &amp; Domestic • Lowest Fare First</span>
          <h1 className="section-title" style={{ marginTop: 10 }}>
            Browse Flight Options — We Handle Ticketing &amp; Arrival Care
          </h1>
          <p className="section-subtitle" style={{ marginTop: 6 }}>
            Explore direct &amp; 1-stop flights from <strong>USA, UK, Europe, Canada, Australia, Singapore, Malaysia, Dubai &amp; India</strong> into e-Visa airports <strong>TRZ</strong> and <strong>MAA</strong>. Select your preferred flight and our concierge team handles booking, confirmations, and airport meet-and-greet.
          </p>
        </div>
        <Link to="/contact" className="btn btn-primary">
          Have Team Book My Flight →
        </Link>
      </div>

      {/* Airport helper cards */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card" style={{ padding: '16px 20px', display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#FDF0FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#50065E', fontWeight: 700, flexShrink: 0 }}>
            TRZ
          </div>
          <div>
            <strong style={{ fontSize: 15 }}>Tiruchirappalli International Airport (Closest to 3 Temples)</strong>
            <p style={{ fontSize: 12.5, color: '#736C67' }}>
              15 km to Srirangam (Trichy) • 58 km to Thanjavur • 95 km to Kumbakonam • e-Visa Authorized
            </p>
          </div>
        </div>
        <div className="card" style={{ padding: '16px 20px', display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#F9F5ED', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6E5729', fontWeight: 700, flexShrink: 0 }}>
            MAA
          </div>
          <div>
            <strong style={{ fontSize: 15 }}>Chennai International Airport (Global Hub)</strong>
            <p style={{ fontSize: 12.5, color: '#736C67' }}>
              185 km to Tiruvannamalai (4h drive) • Best for international long-haul arrivals • e-Visa Authorized
            </p>
          </div>
        </div>
      </div>

      {/* View-Only Lock Notice when Flight Concierge Service is Disabled */}
      {!flightServiceEnabled && (
        <div
          className="card"
          style={{
            padding: '14px 18px',
            marginBottom: 18,
            background: '#FFF8E9',
            borderColor: '#E4C887',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 13.5,
            color: '#523D16',
          }}
        >
          <span>
            <strong>View Only Mode:</strong> You disabled “Book My Chosen Flight Tickets”. You can browse all fares, or enable the service to select a flight for our team to book.
          </span>
          <button
            type="button"
            className="btn btn-gold btn-sm"
            onClick={() => toggleConciergeService('flightBookingManaged')}
          >
            Enable Flight Concierge Service
          </button>
        </div>
      )}

      {/* API Status Banner */}
      <div
        className="card"
        style={{
          padding: '12px 16px',
          marginBottom: 20,
          background: '#F9F5ED',
          borderColor: '#EDDAB0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          fontSize: 12.5,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, color: '#523D16' }}>
          <PlugZap size={16} color="#8B713B" />
          <span>
            <strong>Flight API Adapter:</strong> {apiStatus.note}
          </span>
        </div>
        <Link to="/visa" className="badge badge-plum">Need India e-Visa? View 6 Steps →</Link>
      </div>

      {/* Search bar */}
      <div
        className="card"
        style={{
          padding: 18,
          marginBottom: 22,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 12,
          alignItems: 'end',
        }}
      >
        <div>
          <label className="label">Travel Type</label>
          <select className="select" value={tripType} onChange={(e) => setTripType(e.target.value as typeof tripType)}>
            <option value="All">All Flights (Domestic &amp; Intl)</option>
            <option value="Domestic">Domestic (India)</option>
            <option value="International">International</option>
          </select>
        </div>

        <div>
          <label className="label">From Country / Airport (50+ Worldwide Hubs)</label>
          <select className="select" value={fromCode} onChange={(e) => setFromCode(e.target.value)}>
            <option value="ALL">All Departure Countries &amp; Cities</option>
            {regions.map((region) => (
              <optgroup key={region} label={region}>
                {WORLD_ORIGINS.filter((o) => o.region === region).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.country} — {c.city} ({c.code})
                  </option>
                ))}
              </optgroup>
            ))}
            <option value="CUSTOM">✈ Other Airport / City (Type Your Own)</option>
          </select>
        </div>

        {fromCode === 'CUSTOM' && (
          <>
            <div>
              <label className="label">Your Airport Code (IATA)</label>
              <input
                type="text"
                className="input"
                maxLength={3}
                placeholder="e.g. MAN, MUC, DFW"
                value={customAirportCode}
                onChange={(e) => setCustomAirportCode(e.target.value.toUpperCase())}
              />
            </div>
            <div>
              <label className="label">City &amp; Country Name</label>
              <input
                type="text"
                className="input"
                placeholder="e.g. Manchester, UK"
                value={customAirportCity}
                onChange={(e) => setCustomAirportCity(e.target.value)}
              />
            </div>
          </>
        )}

        <div>
          <label className="label">To Temple Hub</label>
          <select className="select" value={toCode} onChange={(e) => setToCode(e.target.value)}>
            <option value="ALL">Any Hub (TRZ / MAA)</option>
            <option value="TRZ">Trichy Airport (TRZ)</option>
            <option value="MAA">Chennai Airport (MAA)</option>
          </select>
        </div>

        <div>
          <label className="label">Preferred Departure Date</label>
          <input
            type="date"
            className="input"
            min={todayISO}
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
          />
        </div>
      </div>

      {isPastSelectedDate && (
        <div
          className="card"
          style={{
            padding: '12px 16px',
            marginBottom: 18,
            background: '#FCF2F2',
            borderColor: '#E69494',
            color: '#9C0000',
            fontSize: 13.5,
          }}
        >
          <strong>Past date selected:</strong> Flights are not available on past dates. Please choose today ({todayISO}) or a future date.
        </div>
      )}

      <div className="listing-layout">
        <aside className="listing-sidebar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ fontSize: 16, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <SlidersHorizontal size={16} color="#811994" /> Filters
            </h2>
            <button
              type="button"
              onClick={clearAll}
              style={{ fontSize: 12.5, fontWeight: 600, color: '#A226B8', display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>

          <div>
            <div className="label">Stops</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { val: 'all', label: 'Any stops' },
                { val: '0', label: 'Non-stop only' },
                { val: '1', label: '1 Stop' },
              ].map((opt) => (
                <label key={opt.val} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="stops"
                    checked={stopsFilter === opt.val}
                    onChange={() => setStopsFilter(opt.val as typeof stopsFilter)}
                    style={{ accentColor: '#A226B8' }}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <hr className="divider" />

          <div>
            <div className="label">Cabin Class</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['All', 'Economy', 'Premium Economy', 'Business'].map((cab) => (
                <button
                  key={cab}
                  type="button"
                  className={`chip chip-plum ${cabinFilter === cab ? 'active' : ''}`}
                  style={{ height: 32, fontSize: 12 }}
                  onClick={() => setCabinFilter(cab)}
                >
                  {cab}
                </button>
              ))}
            </div>
          </div>

          <hr className="divider" />
          <div style={{ background: '#FBF8F5', padding: 12, borderRadius: 12, border: '1px solid #EDE9E5', fontSize: 12.5, color: '#55504C' }}>
            <strong style={{ color: '#50065E', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
              <Plane size={13} /> Pro Circuit Tip
            </strong>
            International visitors often save time by flying <strong>into Chennai (MAA)</strong>, visiting Tiruvannamalai first, then Kumbakonam → Thanjavur → Trichy, and flying <strong>out of TRZ</strong>!
          </div>
        </aside>

        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div style={{ fontSize: 14, color: '#55504C' }}>
              Showing <strong>{filtered.length} flights</strong>
              {lowestFare !== null && (
                <> • Lowest fare: <strong style={{ color: '#2D6640' }}>{formatPrice(lowestFare)}</strong></>
              )}
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <ArrowUpDown size={14} color="#50065E" />
              <select
                aria-label="Sort flights"
                className="select"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as FlightSort)}
                style={{ width: 'auto', padding: '8px 12px', fontSize: 13, fontWeight: 600 }}
              >
                <option value="price-asc">Price: Lowest to Highest</option>
                <option value="price-desc">Price: Highest to Lowest</option>
                <option value="duration-asc">Fastest Duration</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="card" style={{ padding: 48, textAlign: 'center', color: '#736C67' }}>
              Searching lowest airline fares...
            </div>
          ) : filtered.length === 0 ? (
            <div className="card" style={{ padding: 48, textAlign: 'center' }}>
              <p style={{ color: '#55504C', marginBottom: 14 }}>
                {isPastSelectedDate
                  ? 'No flights available for a past date. Pick today or a future date to view options.'
                  : 'No flights match your selected route or filters.'}
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (isPastSelectedDate) setTravelDate(todayISO);
                  else clearAll();
                }}
              >
                {isPastSelectedDate ? 'Switch to Today' : 'Show All Flights'}
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {filtered.map((flight, idx) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  isLowestInView={sortMode === 'price-asc' && idx === 0}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
