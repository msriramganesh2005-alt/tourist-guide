import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Check, Plus, Navigation, Search, ShieldCheck } from 'lucide-react';
import { ALL_NEARBY_SPOTS, TEMPLES } from '../data/temples';
import { TempleCard } from '../components/TempleCard';
import { useTrip } from '../context/TripContext';
import { buildGoogleMapsSearchUrl } from '../services/travelApi';
import type { TempleId } from '../types';

const CATEGORIES = ['All', 'Temple', 'Heritage', 'River & Dam', 'Nature', 'Spiritual Ashram', 'Museum & Art'] as const;

export const TemplesPage: React.FC = () => {
  const { plan, toggleSpot, formatPrice } = useTrip();
  const [cityFilter, setCityFilter] = useState<'all' | TempleId>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filteredSpots = useMemo(() => {
    return ALL_NEARBY_SPOTS.filter((spot) => {
      if (cityFilter !== 'all' && spot.templeId !== cityFilter) return false;
      if (categoryFilter !== 'All' && spot.category !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          spot.name.toLowerCase().includes(q) ||
          spot.city.toLowerCase().includes(q) ||
          spot.description.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => a.distanceKm - b.distanceKm);
  }, [cityFilter, categoryFilter, search]);

  return (
    <div className="animate-fade-up">
      <section
        style={{
          background: 'linear-gradient(180deg, #F1EAE0 0%, #FAF7F2 100%)',
          borderBottom: '1px solid #E5DDD0',
          padding: '56px 0 44px',
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Destinations</span>
          </div>
          <span className="eyebrow">Signature Heritage Destinations</span>
          <h1 className="section-title" style={{ marginTop: 12 }}>
            Destinations &amp; Regional Sights Within 40 km
          </h1>
          <p className="section-subtitle" style={{ marginTop: 10 }}>
            Explore four extraordinary southern Indian cities celebrated for thousand-year-old architecture, living traditions, and lush surrounding landscapes.
          </p>
        </div>
      </section>

      <div className="container section">
        <div className="grid-4" style={{ marginBottom: 68 }}>
          {TEMPLES.map((temple) => (
            <TempleCard key={temple.id} temple={temple} />
          ))}
        </div>

        {/* Regional Attractions Explorer */}
        <section>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 24,
            }}
          >
            <div>
              <span className="eyebrow eyebrow-gold">40 km Discovery Radius</span>
              <h2 className="section-title" style={{ marginTop: 12, fontSize: 34 }}>
                24 Curated Nearby Attractions
              </h2>
              <p className="section-subtitle" style={{ marginTop: 6 }}>
                Every highlight below lies strictly within 40 km of its anchor city — shortlist your favourites to calculate your ideal trip duration.
              </p>
            </div>
            <Link to="/planner" className="btn btn-soft">
              View My Trip ({plan.spotIds.length} sights)
            </Link>
          </div>

          <div
            className="card"
            style={{
              padding: 20,
              marginBottom: 26,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 360 }}>
                <Search size={16} color="#6C675F" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  className="input"
                  placeholder="Search monuments, rivers, UNESCO sites..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ paddingLeft: 38 }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <button
                  type="button"
                  className={`chip ${cityFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setCityFilter('all')}
                >
                  All Cities
                </button>
                {TEMPLES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`chip ${cityFilter === t.id ? 'active' : ''}`}
                    onClick={() => setCityFilter(t.id)}
                  >
                    {t.city.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${categoryFilter === cat ? 'active' : ''}`}
                  style={{ height: 32, fontSize: 12 }}
                  onClick={() => setCategoryFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filteredSpots.map((spot) => {
              const added = plan.spotIds.includes(spot.id);
              return (
                <article
                  key={spot.id}
                  className="card card-interactive"
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  <div className="img-zoom-wrap" style={{ aspectRatio: '16/10' }}>
                    <img src={spot.image} alt={spot.name} loading="lazy" />
                    <span className="badge badge-gold" style={{ position: 'absolute', top: 12, left: 12 }}>
                      {spot.distanceKm} km away
                    </span>
                    <span className="badge badge-license" style={{ position: 'absolute', top: 12, right: 12 }}>
                      <ShieldCheck size={10} /> Licensed
                    </span>
                  </div>
                  <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 9, flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 600, color: '#7B5F35' }}>
                      <span>{spot.category}</span>
                      <span style={{ color: '#6C675F' }}>{spot.city.split(' ')[0]}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 500, color: '#1E1D1B', lineHeight: 1.28 }}>
                      {spot.name}
                    </h3>
                    <p style={{ fontSize: 13.5, color: '#43403B', lineHeight: 1.58 }}>{spot.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12, color: '#6C675F' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={12} color="#1D3E33" /> ~{spot.recommendedHours} hrs ({spot.driveMinutes} min)
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={12} color="#997743" /> {spot.entryFeeINR === 0 ? 'Free entry' : formatPrice(spot.entryFeeINR)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${added ? 'btn-soft' : 'btn-primary'}`}
                        onClick={() => toggleSpot(spot.id, spot.templeId)}
                        style={{ flex: 1 }}
                      >
                        {added ? <Check size={14} /> : <Plus size={14} />}
                        {added ? 'Added to Plan' : 'Add to Plan'}
                      </button>
                      <a
                        href={buildGoogleMapsSearchUrl(spot.coordinates.lat, spot.coordinates.lng, spot.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline"
                        title="Open in Google Maps"
                      >
                        <Navigation size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredSpots.length === 0 && (
            <div className="card" style={{ padding: 48, textAlign: 'center', color: '#6C675F' }}>
              No attractions match your current filter. Try resetting your search or city selection.
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
