import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Check, Plus, ArrowRight, ShieldCheck } from 'lucide-react';
import type { Temple } from '../types';
import { useTrip } from '../context/TripContext';

export const TempleCard: React.FC<{ temple: Temple }> = ({ temple }) => {
  const { plan, toggleTemple } = useTrip();
  const isAdded = plan.templeIds.includes(temple.id);

  return (
    <article
      className="card card-interactive"
      style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
    >
      <Link
        to={`/destinations/${temple.id}`}
        className="img-zoom-wrap"
        style={{ display: 'block', aspectRatio: '4/3' }}
      >
        <img
          src={temple.heroImage}
          alt={`${temple.name}, ${temple.city}`}
          loading="lazy"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(13,30,24,0.06) 0%, rgba(13,30,24,0.72) 100%)',
          }}
        />
        <div style={{ position: 'absolute', top: 14, left: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {temple.unescoStatus && <span className="badge badge-gold">UNESCO Heritage</span>}
        </div>
        <span
          className="badge badge-license"
          style={{ position: 'absolute', top: 14, right: 14 }}
          title={temple.imageLicense}
        >
          <ShieldCheck size={11} /> Licensed
        </span>
        <div style={{ position: 'absolute', bottom: 16, left: 18, right: 18, color: '#FFFFFF' }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#DFCCA8', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
            <MapPin size={12} /> {temple.city}
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, lineHeight: 1.2 }}>
            {temple.name}
          </h3>
        </div>
      </Link>

      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {temple.tagline}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, fontSize: 12, color: 'var(--text-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--bg-sand-soft)', padding: '4px 10px', borderRadius: 4 }}>
            <Clock size={12} color="#1D3E33" />
            Ideal: {temple.recommendedDays} Days
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--bg-sand-soft)', padding: '4px 10px', borderRadius: 4 }}>
            {temple.nearbySpots.length} nearby sights
          </span>
        </div>

        <div style={{ fontSize: 12, color: 'var(--gold-800)', fontWeight: 600 }}>
          Best Season: {temple.bestSeason.split('(')[0].trim()}
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 6 }}>
          <button
            type="button"
            className={`btn btn-sm ${isAdded ? 'btn-soft' : 'btn-outline'}`}
            onClick={() => toggleTemple(temple.id)}
            style={{ flex: 1 }}
          >
            {isAdded ? <Check size={14} /> : <Plus size={14} />}
            {isAdded ? 'Shortlisted' : 'Add to Plan'}
          </button>
          <Link to={`/destinations/${temple.id}`} className="btn btn-primary btn-sm" style={{ flex: 1.15 }}>
            Explore
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
};
