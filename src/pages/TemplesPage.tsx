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
    <div className="container animate-fade-up" style={{ paddingTop: 28, paddingBottom: 32 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>Sacred Temples &amp; 40 km Discovery</span>
      </div>

      <div style={{ marginBottom: 30 }}>
        <span className="eyebrow">Four Iconic Sacred Cities</span>
        <h1 className="section-title" style={{ marginTop: 10 }}>
          Temples, History &amp; Attractions Within 40 km
        </h1>
        <p className="section-subtitle" style={{ marginTop: 6 }}>
          Click any of the four primary temples for its complete historical timeline, architectural highlights, festival calendar, Google Map, and curated nearby stays.
        </p>
      </div>

      <div className="grid-4" style={{ marginBottom: 56 }}>
        {TEMPLES.map((temple) => (
          <TempleCard key={temple.id} temple={temple} />
        ))}
      </div>

      {/* 40 km Nearby Explorer */}
      <section>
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
            <span className="eyebrow eyebrow-gold">Strict 40 km Radius Guide</span>
            <h2 className="section-title" style={{ marginTop: 10, fontSize: 32 }}>
              24 Hand-Picked Tourist Spots Near the Temples
            </h2>
            <p className="section-subtitle" style={{ marginTop: 6 }}>
              Every attraction below sits strictly within 40 km of its main temple — sorted nearest first.
              Add any spot to automatically update your trip-day estimate.
            </p>
          </div>
          <Link to="/planner" className="btn btn-soft">
            Review My Trip Plan ({plan.spotIds.length} spots)
          </Link>
        </div>

        {/* Filters */}
        <div
          className="card"
          style={{
            padding: 16,
            marginBottom: 22,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 360 }}>
              <Search size={16} color="#736C67" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                className="input"
                placeholder="Search nearby spots, dams, UNESCO sites..."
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
                All 4 Cities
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
                className={`chip chip-plum ${categoryFilter === cat ? 'active' : ''}`}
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
              <article key={spot.id} className="card card-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
                  <img src={spot.image} alt={spot.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span className="badge badge-gold" style={{ position: 'absolute', top: 10, left: 10 }}>
                    {spot.distanceKm} km away
                  </span>
                  <span className="badge badge-license" style={{ position: 'absolute', top: 10, right: 10 }}>
                    <ShieldCheck size={10} /> Licensed
                  </span>
                </div>
                <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 600, color: '#811994' }}>
                    <span>{spot.category}</span>
                    <span style={{ color: '#736C67' }}>{spot.city.split(' ')[0]}</span>
                  </div>
                  <h3 style={{ fontSize: 16.5, fontWeight: 600, color: '#282524', lineHeight: 1.3 }}>
                    {spot.name}
                  </h3>
                  <p style={{ fontSize: 13, color: '#55504C', lineHeight: 1.5 }}>{spot.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, fontSize: 11.5, color: '#736C67' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} color="#811994" /> ~{spot.recommendedHours} hrs ({spot.driveMinutes} min drive)
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={12} color="#A78B4D" /> {spot.entryFeeINR === 0 ? 'Free entry' : formatPrice(spot.entryFeeINR)}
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
          <div className="card" style={{ padding: 40, textAlign: 'center', color: '#736C67' }}>
            No attractions match your current filter. Try resetting search or city selection.
          </div>
        )}
      </section>
    </div>
  );
};
