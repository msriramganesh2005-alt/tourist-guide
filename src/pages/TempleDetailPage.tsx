import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Plane,
  Plus,
  ShieldCheck,
  Sparkles,
  TrainFront,
  Shirt,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { getTempleById, TEMPLES } from '../data/temples';
import { HOTELS } from '../data/hotels';
import { HotelCard } from '../components/HotelCard';
import { useTrip } from '../context/TripContext';
import { buildGoogleMapsEmbedUrl, buildGoogleMapsSearchUrl } from '../services/travelApi';

export const TempleDetailPage: React.FC = () => {
  const { templeId } = useParams<{ templeId: string }>();
  const temple = getTempleById(templeId ?? 'tiruvannamalai') ?? TEMPLES[0];
  const { plan, toggleTemple, toggleSpot, formatPrice } = useTrip();

  const isAdded = plan.templeIds.includes(temple.id);
  const cityHotels = HOTELS.filter((h) => h.cityId === temple.id)
    .sort((a, b) => a.lowestPriceINR - b.lowestPriceINR)
    .slice(0, 3);

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section style={{ position: 'relative', minHeight: 420, display: 'flex', alignItems: 'flex-end', overflow: 'hidden', background: '#231535' }}>
        <img
          src={temple.heroImage}
          alt={temple.name}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(35,21,53,0.3) 0%, rgba(35,21,53,0.88) 100%)',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '44px 24px 36px', color: '#FFFFFF' }}>
          <Link
            to="/temples"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              color: '#F5ECD8',
              marginBottom: 14,
              opacity: 0.9,
            }}
          >
            <ArrowLeft size={15} /> Back to All 4 Sacred Temples
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className="badge badge-gold">
              <Sparkles size={11} /> {temple.city}, {temple.state}
            </span>
            {temple.unescoStatus && (
              <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#FFFFFF' }}>
                {temple.unescoStatus}
              </span>
            )}
            <span className="badge badge-license" title={temple.imageAttribution}>
              <ShieldCheck size={11} /> {temple.imageLicense}
            </span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 700, lineHeight: 1.15 }}>
            {temple.name}
          </h1>
          <p style={{ fontSize: 16, color: '#F5ECD8', marginTop: 6, maxWidth: 740 }}>
            {temple.alternateName} — {temple.tagline}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
            <button
              type="button"
              className={`btn ${isAdded ? 'btn-soft' : 'btn-gold'}`}
              onClick={() => toggleTemple(temple.id)}
            >
              {isAdded ? <Check size={16} /> : <Plus size={16} />}
              {isAdded ? 'Added to My Trip Plan' : 'Add Temple to Trip Plan'}
            </button>
            <a
              href={buildGoogleMapsSearchUrl(temple.coordinates.lat, temple.coordinates.lng, temple.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.35)' }}
            >
              <Navigation size={15} /> Open in Google Maps
              <ExternalLink size={13} />
            </a>
            <Link
              to={`/hotels?city=${temple.id}`}
              className="btn"
              style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.35)' }}
            >
              Lowest Stays in {temple.city.split(' ')[0]}
            </Link>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 32, paddingBottom: 32 }}>
        {/* Quick Facts Bar */}
        <div className="grid-4" style={{ marginBottom: 36 }}>
          {temple.quickFacts.map((fact) => (
            <div key={fact.label} className="card" style={{ padding: '16px 18px' }}>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: '#811994', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {fact.label}
              </div>
              <div style={{ fontSize: 16.5, fontWeight: 700, color: '#282524', marginTop: 4 }}>
                {fact.value}
              </div>
            </div>
          ))}
        </div>

        {/* Main 2-column layout: History + Practical Sidebar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.8fr) minmax(290px, 1fr)',
            gap: 28,
            alignItems: 'start',
          }}
          className="detail-grid"
        >
          {/* Left: Complete History */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <section className="card" style={{ padding: '28px 30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <BookOpen size={18} color="#811994" />
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#811994' }}>
                  Complete Temple History
                </span>
              </div>
              <h2 className="section-title" style={{ fontSize: 28, marginBottom: 12 }}>
                History &amp; Heritage of {temple.name}
              </h2>
              <p style={{ fontSize: 15, color: '#282524', lineHeight: 1.75, marginBottom: 22, fontWeight: 500 }}>
                {temple.historySummary}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {temple.historySections.map((sec, idx) => (
                  <div
                    key={sec.heading}
                    style={{
                      paddingLeft: 18,
                      borderLeft: '3px solid #E4C887',
                    }}
                  >
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: '#8B713B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Chapter {idx + 1} • {sec.period}
                    </div>
                    <h3 style={{ fontSize: 18, fontWeight: 600, color: '#50065E', marginTop: 2, marginBottom: 6 }}>
                      {sec.heading}
                    </h3>
                    <p style={{ fontSize: 14.5, color: '#55504C', lineHeight: 1.72 }}>
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Architectural Highlights */}
            <section className="card" style={{ padding: '24px 28px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, marginBottom: 14 }}>
                Architectural Highlights
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {temple.architecturalHighlights.map((h) => (
                  <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14.5, color: '#55504C' }}>
                    <Check size={16} color="#2D6640" style={{ flexShrink: 0, marginTop: 4 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Festivals */}
            <section className="card" style={{ padding: '24px 28px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, marginBottom: 14 }}>
                Major Annual Festivals
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {temple.majorFestivals.map((fest) => (
                  <div
                    key={fest.name}
                    style={{
                      background: '#FBF8F5',
                      border: '1px solid #EDE9E5',
                      borderRadius: 12,
                      padding: '14px 16px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
                      <strong style={{ color: '#50065E', fontSize: 15 }}>{fest.name}</strong>
                      <span className="badge badge-gold">{fest.month}</span>
                    </div>
                    <p style={{ fontSize: 13.5, color: '#55504C', lineHeight: 1.55 }}>{fest.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Practical Visitor Info & Embedded Google Map */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 96 }}>
            <div className="card" style={{ padding: 22 }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 600, marginBottom: 14 }}>
                Visitor Essentials
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13.5 }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Clock size={16} color="#811994" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Daily Darshan Timings</strong>
                    <div style={{ color: '#55504C' }}>Morning: {temple.timings.morning}</div>
                    <div style={{ color: '#55504C' }}>Evening: {temple.timings.evening}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Shirt size={16} color="#811994" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Dress Code</strong>
                    <div style={{ color: '#55504C' }}>{temple.dressCode}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Calendar size={16} color="#811994" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Best Season &amp; Stay</strong>
                    <div style={{ color: '#55504C' }}>{temple.bestSeason} • Recommended {temple.recommendedDays} days</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Plane size={16} color="#811994" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Nearest Airport</strong>
                    <div style={{ color: '#55504C' }}>{temple.nearestAirport.name} ({temple.nearestAirport.code}) — {temple.nearestAirport.distanceKm} km</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <TrainFront size={16} color="#811994" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Nearest Railway</strong>
                    <div style={{ color: '#55504C' }}>{temple.nearestRailway.name} ({temple.nearestRailway.distanceKm} km)</div>
                  </div>
                </div>
              </div>

              <hr className="divider" />
              <div style={{ fontSize: 12.5, color: '#6E5729', background: '#F9F5ED', padding: '10px 12px', borderRadius: 10, marginBottom: 12 }}>
                <strong>Dedicated Temple Guide:</strong> {formatPrice(temple.guideFeePerDayINR)} / day (English, Tamil, Hindi &amp; Sanskrit)
              </div>
              <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                Book Guide for {temple.city.split(' ')[0]}
              </Link>
            </div>

            {/* Embedded Google Map */}
            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #EDE9E5' }}>
                <strong style={{ fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={15} color="#A226B8" /> Google Map Location
                </strong>
                <a
                  href={buildGoogleMapsSearchUrl(temple.coordinates.lat, temple.coordinates.lng, temple.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 12, color: '#811994', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  Directions <ExternalLink size={11} />
                </a>
              </div>
              <iframe
                title={`Google Map - ${temple.name}`}
                src={buildGoogleMapsEmbedUrl(temple.coordinates.lat, temple.coordinates.lng, 14)}
                style={{ width: '100%', height: 240, border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>

        {/* Nearby Spots strictly within 40 km */}
        <section style={{ marginTop: 56 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
            <div>
              <span className="eyebrow eyebrow-gold">Within 40 km of {temple.city}</span>
              <h2 className="section-title" style={{ marginTop: 10, fontSize: 30 }}>
                Nearby Tourist Spots Around {temple.name}
              </h2>
            </div>
            <Link to="/map" className="btn btn-outline btn-sm">
              View All on Route Map <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-3">
            {temple.nearbySpots.map((spot) => {
              const spotAdded = plan.spotIds.includes(spot.id);
              return (
                <article key={spot.id} className="card card-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative', aspectRatio: '16/10' }}>
                    <img src={spot.image} alt={spot.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span className="badge badge-gold" style={{ position: 'absolute', top: 10, left: 10 }}>
                      {spot.distanceKm} km • {spot.driveMinutes} min
                    </span>
                  </div>
                  <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 600, color: '#811994' }}>{spot.category}</div>
                    <h3 style={{ fontSize: 16.5, fontWeight: 600 }}>{spot.name}</h3>
                    <p style={{ fontSize: 13, color: '#55504C', lineHeight: 1.5 }}>{spot.description}</p>
                    <div style={{ fontSize: 11.5, color: '#736C67' }}>
                      Timings: {spot.timings} • Est. {spot.recommendedHours} hrs
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${spotAdded ? 'btn-soft' : 'btn-primary'}`}
                        onClick={() => toggleSpot(spot.id, temple.id)}
                        style={{ flex: 1 }}
                      >
                        {spotAdded ? <Check size={14} /> : <Plus size={14} />}
                        {spotAdded ? 'In My Plan' : 'Add to Plan'}
                      </button>
                      <a
                        href={buildGoogleMapsSearchUrl(spot.coordinates.lat, spot.coordinates.lng, spot.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline"
                      >
                        <Navigation size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Lowest Price Hotels in this City */}
        <section style={{ marginTop: 56 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
            <div>
              <span className="eyebrow">Lowest Price First</span>
              <h2 className="section-title" style={{ marginTop: 10, fontSize: 30 }}>
                Recommended Stays Near {temple.city}
              </h2>
            </div>
            <Link to={`/hotels?city=${temple.id}`} className="btn btn-primary btn-sm">
              See All 7 Hotels in {temple.city.split(' ')[0]} <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-3">
            {cityHotels.map((h, i) => (
              <HotelCard key={h.id} hotel={h} isLowestInView={i === 0} />
            ))}
          </div>
        </section>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .detail-grid { grid-template-columns: 1fr !important; }
          .detail-grid aside { position: static !important; }
        }
      `}</style>
    </div>
  );
};
