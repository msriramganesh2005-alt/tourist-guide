import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Check,
  Plus,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Temple } from '../types';
import { useTrip } from '../context/TripContext';
import { getLowestPriceHotelForCity } from '../data/hotels';

export const TempleCard: React.FC<{ temple: Temple }> = ({ temple }) => {
  const { plan, toggleTemple, formatPrice } = useTrip();
  const isAdded = plan.templeIds.includes(temple.id);
  const lowestHotel = getLowestPriceHotelForCity(temple.id);

  return (
    <article
      className="card card-interactive"
      style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
    >
      <Link to={`/temples/${temple.id}`} style={{ position: 'relative', display: 'block', aspectRatio: '16/10', overflow: 'hidden' }}>
        <img
          src={temple.heroImage}
          alt={`${temple.name}, ${temple.city}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 450ms ease',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(40,37,36,0.08) 0%, rgba(40,37,36,0.55) 100%)',
          }}
        />
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span className="badge badge-gold">
            <Sparkles size={11} />
            {temple.unescoStatus ? 'UNESCO Heritage' : temple.city}
          </span>
        </div>
        <span
          className="badge badge-license"
          style={{ position: 'absolute', top: 12, right: 12 }}
          title={temple.imageLicense}
        >
          <ShieldCheck size={11} />
          Licensed
        </span>
        <div style={{ position: 'absolute', bottom: 12, left: 14, right: 14, color: '#FFFFFF' }}>
          <div style={{ fontSize: 12, fontWeight: 500, opacity: 0.92, display: 'flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={12} /> {temple.city}, Tamil Nadu
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600, lineHeight: 1.2 }}>
            {temple.name}
          </h3>
        </div>
      </Link>

      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          {temple.tagline}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, fontSize: 12, color: 'var(--text-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#F6F2EE', padding: '4px 10px', borderRadius: 999 }}>
            <Clock size={12} color="#811994" />
            ~{temple.recommendedDays} Days
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#F6F2EE', padding: '4px 10px', borderRadius: 999 }}>
            {temple.nearbySpots.length} spots within 40 km
          </span>
        </div>

        {lowestHotel && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#F9F5ED',
              border: '1px solid #EDDAB0',
              borderRadius: 10,
              padding: '8px 12px',
              fontSize: 12.5,
            }}
          >
            <span style={{ color: '#6E5729', fontWeight: 500 }}>Stays from (lowest)</span>
            <strong style={{ color: '#282524', fontSize: 14 }}>
              {formatPrice(lowestHotel.lowestPriceINR)}<span style={{ fontWeight: 400, color: '#736C67', fontSize: 11 }}>/night</span>
            </strong>
          </div>
        )}

        <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 4 }}>
          <button
            type="button"
            className={`btn btn-sm ${isAdded ? 'btn-soft' : 'btn-outline'}`}
            onClick={() => toggleTemple(temple.id)}
            style={{ flex: 1 }}
          >
            {isAdded ? <Check size={14} /> : <Plus size={14} />}
            {isAdded ? 'In Plan' : 'Add to Plan'}
          </button>
          <Link to={`/temples/${temple.id}`} className="btn btn-primary btn-sm" style={{ flex: 1.15 }}>
            History &amp; 40 km
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
};
