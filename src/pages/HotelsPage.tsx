import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw,
  PlugZap,
  Sparkles,
} from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { HotelCard } from '../components/HotelCard';
import { getApiStatus, searchHotels } from '../services/travelApi';
import type { Hotel, TempleId } from '../types';
import { useTrip } from '../context/TripContext';

type SortMode = 'price-asc' | 'price-desc' | 'rating-desc' | 'distance-asc';

const TIERS: Hotel['tier'][] = ['Budget', 'Economy', 'Mid-Range', 'Heritage Boutique', 'Luxury'];

export const HotelsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCity = (searchParams.get('city') as TempleId | 'all' | null) ?? 'all';
  const { plan, toggleConciergeService, applyLowestBudgetHotels, formatPrice } = useTrip();
  const hotelServiceEnabled = plan.conciergeServices.hotelBookingManaged;

  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [cityId, setCityId] = useState<TempleId | 'all'>(initialCity);
  const [selectedTiers, setSelectedTiers] = useState<Hotel['tier'][]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(15000);
  const [maxDistance, setMaxDistance] = useState<number>(10);
  const [minRating, setMinRating] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('price-asc');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  const todayISO = new Date().toISOString().slice(0, 10);
  const isPastCheckIn = Boolean(checkIn && checkIn < todayISO);
  const apiStatus = getApiStatus();

  useEffect(() => {
    let active = true;
    setLoading(true);
    searchHotels({ cityId, checkIn, checkOut, guests }).then((list) => {
      if (active) {
        setHotels(list);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [cityId, checkIn, checkOut, guests]);

  const handleCityChange = (next: TempleId | 'all') => {
    setCityId(next);
    if (next === 'all') searchParams.delete('city');
    else searchParams.set('city', next);
    setSearchParams(searchParams, { replace: true });
  };

  const toggleTier = (tier: Hotel['tier']) => {
    setSelectedTiers((prev) =>
      prev.includes(tier) ? prev.filter((t) => t !== tier) : [...prev, tier]
    );
  };

  const clearFilters = () => {
    handleCityChange('all');
    setSelectedTiers([]);
    setMaxPrice(15000);
    setMaxDistance(10);
    setMinRating(0);
    setSearchQuery('');
    setSortMode('price-asc');
  };

  const filtered = useMemo(() => {
    const list = hotels.filter((h) => {
      if (selectedTiers.length > 0 && !selectedTiers.includes(h.tier)) return false;
      if (h.lowestPriceINR > maxPrice) return false;
      if (h.distanceToTempleKm > maxDistance) return false;
      if (h.guestRating < minRating) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          h.name.toLowerCase().includes(q) ||
          h.cityName.toLowerCase().includes(q) ||
          h.address.toLowerCase().includes(q) ||
          h.amenities.some((a) => a.toLowerCase().includes(q))
        );
      }
      return true;
    });

    return list.sort((a, b) => {
      switch (sortMode) {
        case 'price-asc':
          return a.lowestPriceINR - b.lowestPriceINR;
        case 'price-desc':
          return b.lowestPriceINR - a.lowestPriceINR;
        case 'rating-desc':
          return b.guestRating - a.guestRating;
        case 'distance-asc':
          return a.distanceToTempleKm - b.distanceToTempleKm;
      }
    });
  }, [hotels, selectedTiers, maxPrice, maxDistance, minRating, searchQuery, sortMode]);

  const lowestGlobal = filtered.length > 0 ? Math.min(...filtered.map((h) => h.lowestPriceINR)) : null;

  return (
    <div className="container animate-fade-up" style={{ paddingTop: 26, paddingBottom: 32 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>Hotels (Lowest Price → Highest)</span>
      </div>

      {/* Page Heading */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div>
          <span className="eyebrow eyebrow-gold">Sorted Lowest Price → Highest Price • Concierge Booking</span>
          <h1 className="section-title" style={{ marginTop: 10 }}>
            Explore All Stay Options — We Book Your Choice For You
          </h1>
          <p className="section-subtitle" style={{ marginTop: 6 }}>
            Foreign &amp; domestic guests can transparently browse all <strong>28 stays</strong> (Budget → Luxury) and verify market rates on Booking.com, Agoda, MakeMyTrip, Goibibo &amp; Expedia. Click <strong>“Book With Us”</strong> on any stay and our team handles the reservation, check-in, and airport pickup.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-gold" onClick={applyLowestBudgetHotels}>
            <Sparkles size={15} />
            Pick Lowest in Every City
          </button>
          <Link to="/contact" className="btn btn-primary">
            Send Booking Request →
          </Link>
        </div>
      </div>

      {/* View-Only Lock Notice when Hotel Concierge Service is Disabled */}
      {!hotelServiceEnabled && (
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
            <strong>View Only Mode:</strong> You disabled “Book My Chosen Hotels in Every City”. You can browse all 28 stays &amp; prices, or enable the service to select hotels for booking.
          </span>
          <button
            type="button"
            className="btn btn-gold btn-sm"
            onClick={() => toggleConciergeService('hotelBookingManaged')}
          >
            Enable Hotel Concierge Service
          </button>
        </div>
      )}

      {/* API Connection Banner */}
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
            <strong>{apiStatus.provider}:</strong> {apiStatus.note}
          </span>
        </div>
        <span className="badge badge-lowest">Live Booking Deep Links Active</span>
      </div>

      {/* Search & Dates Bar */}
      <div
        className="card"
        style={{
          padding: 16,
          marginBottom: 22,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 12,
          alignItems: 'end',
        }}
      >
        <div style={{ gridColumn: 'span 1' }}>
          <label className="label">Search Hotel / Area</label>
          <div style={{ position: 'relative' }}>
            <Search size={15} color="#736C67" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="input"
              placeholder="e.g. Ramana, Pool, Lodge..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: 34 }}
            />
          </div>
        </div>
        <div>
          <label className="label">Check-in Date</label>
          <input
            type="date"
            className="input"
            min={todayISO}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Check-out Date</label>
          <input
            type="date"
            className="input"
            min={checkIn && checkIn >= todayISO ? checkIn : todayISO}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Guests</label>
          <select className="select" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
            {[1, 2, 3, 4, 5, 6].map((g) => (
              <option key={g} value={g}>{g} {g === 1 ? 'Guest' : 'Guests'}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Sticky Left Filter Sidebar + Listing Grid (matching CaratLane aesthetic!) */}
      <div className="listing-layout">
        <aside className="listing-sidebar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ fontSize: 16, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <SlidersHorizontal size={16} color="#811994" /> Filters
            </h2>
            <button
              type="button"
              onClick={clearFilters}
              style={{ fontSize: 12.5, fontWeight: 600, color: '#A226B8', display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <RotateCcw size={12} /> Clear All
            </button>
          </div>

          {/* City filter */}
          <div>
            <div className="label">Temple City</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <button
                type="button"
                className={`chip chip-plum ${cityId === 'all' ? 'active' : ''}`}
                style={{ height: 32, fontSize: 12 }}
                onClick={() => handleCityChange('all')}
              >
                All Cities
              </button>
              {TEMPLES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`chip chip-plum ${cityId === t.id ? 'active' : ''}`}
                  style={{ height: 32, fontSize: 12 }}
                  onClick={() => handleCityChange(t.id)}
                >
                  {t.city.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <hr className="divider" />

          {/* Price slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span className="label" style={{ marginBottom: 0 }}>Max Price / Night</span>
              <strong style={{ fontSize: 13, color: '#50065E' }}>{formatPrice(maxPrice)}</strong>
            </div>
            <input
              type="range"
              min={1000}
              max={15000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#A226B8' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#736C67' }}>
              <span>{formatPrice(800)}</span>
              <span>{formatPrice(15000)}+</span>
            </div>
          </div>

          <hr className="divider" />

          {/* Category Tier */}
          <div>
            <div className="label">Stay Category</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {TIERS.map((tier) => (
                <label
                  key={tier}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                    fontSize: 13.5,
                    color: '#55504C',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedTiers.includes(tier)}
                    onChange={() => toggleTier(tier)}
                    style={{ accentColor: '#A226B8', width: 16, height: 16 }}
                  />
                  <span>{tier}</span>
                </label>
              ))}
            </div>
          </div>

          <hr className="divider" />

          {/* Distance to Temple */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span className="label" style={{ marginBottom: 0 }}>Max Distance to Temple</span>
              <strong style={{ fontSize: 13, color: '#50065E' }}>{maxDistance} km</strong>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#A226B8' }}
            />
          </div>

          <hr className="divider" />

          {/* Rating */}
          <div>
            <div className="label">Guest Rating</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {[0, 4.0, 4.4, 4.7].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`chip ${minRating === r ? 'active' : ''}`}
                  style={{ height: 30, fontSize: 12, padding: '0 10px' }}
                  onClick={() => setMinRating(r)}
                >
                  {r === 0 ? 'Any' : `${r}+ ★`}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right: Sort Bar + Hotel Cards Grid */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 18,
            }}
          >
            <div style={{ fontSize: 14, color: '#55504C' }}>
              Showing <strong style={{ color: '#282524' }}>{filtered.length} hotels</strong>
              {lowestGlobal !== null && (
                <> • Starting from <strong style={{ color: '#2D6640' }}>{formatPrice(lowestGlobal)}/night</strong></>
              )}
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <ArrowUpDown size={14} color="#50065E" />
              <select
                aria-label="Sort hotels"
                className="select"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                style={{ width: 'auto', padding: '8px 12px', fontSize: 13, fontWeight: 600 }}
              >
                <option value="price-asc">Price: Lowest to Highest</option>
                <option value="price-desc">Price: Highest to Lowest</option>
                <option value="distance-asc">Nearest to Temple</option>
                <option value="rating-desc">Highest Guest Rating</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="card" style={{ padding: 48, textAlign: 'center', color: '#736C67' }}>
              Loading lowest verified hotel rates across partner booking APIs...
            </div>
          ) : filtered.length === 0 ? (
            <div className="card" style={{ padding: 48, textAlign: 'center' }}>
              <p style={{ color: '#55504C', marginBottom: 14 }}>
                {isPastCheckIn
                  ? 'No stays available for a past check-in date. Please pick today or a future date.'
                  : 'No stays match your selected filters.'}
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (isPastCheckIn) setCheckIn(todayISO);
                  else clearFilters();
                }}
              >
                {isPastCheckIn ? 'Switch to Today' : 'Reset All Filters'}
              </button>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                gap: 20,
              }}
            >
              {filtered.map((hotel, idx) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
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
