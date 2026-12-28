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
  TrainFront,
  Shirt,
  ArrowRight,
  BookOpen,
  MessageCircle,
  Download,
} from 'lucide-react';
import { getTempleById, TEMPLES } from '../data/temples';
import { EXPERIENCES } from '../data/experiences';
import { FamousFoodsSection } from '../components/TravelGuideSections';
import { useTrip } from '../context/TripContext';
import { buildWhatsAppUrl } from '../config/owner';
import { downloadTravelReceipt, generateReceiptId } from '../utils/receipt';
import { buildGoogleMapsEmbedUrl, buildGoogleMapsSearchUrl } from '../services/travelApi';

export const TempleDetailPage: React.FC = () => {
  const { templeId } = useParams<{ templeId: string }>();
  const temple = getTempleById(templeId ?? 'tiruvannamalai') ?? TEMPLES[0];
  const { plan, currency, toggleTemple, toggleSpot, formatPrice, showToast } = useTrip();

  const quickWhatsAppText = `Hello! I would like to book/enquire about visiting ${temple.name} (${temple.city}, Tamil Nadu). Ideal duration: ~${temple.recommendedDays} days. Travellers: ${plan.travelers}.`;

  const quickDownloadReceipt = () => {
    const refId = generateReceiptId();
    downloadTravelReceipt({
      referenceId: refId,
      issuedAt: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
      customerName: 'Guest Traveller',
      customerEmail: '',
      customerCountry: 'International Guest',
      customerPhone: '',
      destination: `${temple.city} — ${temple.name}`,
      experienceType: 'Cultural & Heritage',
      travelers: plan.travelers,
      travelPeriod: plan.travelDate || 'Flexible',
      estimatedDays: temple.recommendedDays,
      currency,
      estimatedTotalFormatted: formatPrice(temple.guideFeePerDayINR * Math.ceil(temple.recommendedDays)),
      perPersonFormatted: formatPrice(
        Math.round((temple.guideFeePerDayINR * Math.ceil(temple.recommendedDays)) / Math.max(1, plan.travelers))
      ),
      destinationsList: [`${temple.city} — ${temple.name}`],
      spotsList: temple.nearbySpots
        .filter((s) => plan.spotIds.includes(s.id))
        .map((s) => `${s.name} (${s.distanceKm} km)`),
      experiencesList: [],
    });
    showToast(`Receipt ${refId} downloaded!`);
  };

  const isAdded = plan.templeIds.includes(temple.id);
  const relatedExperiences = EXPERIENCES.filter(
    (e) => e.relatedTempleId === temple.id || !e.relatedTempleId
  ).slice(0, 3);

  return (
    <div className="animate-fade-up">
      {/* Full-width Editorial Hero */}
      <section
        style={{
          position: 'relative',
          minHeight: 480,
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
          background: '#0D1E18',
        }}
      >
        <img
          src={temple.heroImage}
          alt={temple.name}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(13,30,24,0.22) 0%, rgba(13,30,24,0.9) 100%)',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '48px 28px 42px', color: '#FFFFFF' }}>
          <Link
            to="/destinations"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              color: '#DFCCA8',
              marginBottom: 16,
            }}
          >
            <ArrowLeft size={15} /> Back to All Destinations
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className="badge badge-gold">{temple.city}, {temple.state}</span>
            {temple.unescoStatus && (
              <span className="badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#FFFFFF' }}>
                {temple.unescoStatus}
              </span>
            )}
            <span className="badge badge-license" title={temple.imageAttribution}>
              <ShieldCheck size={11} /> Licensed Editorial Photo
            </span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 4.4vw, 54px)', fontWeight: 500, lineHeight: 1.12 }}>
            {temple.name}
          </h1>
          <p style={{ fontSize: 16.5, color: '#EAE3D7', marginTop: 8, maxWidth: 740 }}>
            {temple.alternateName} — {temple.tagline}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
            <button
              type="button"
              className={`btn ${isAdded ? 'btn-soft' : 'btn-gold'}`}
              onClick={() => toggleTemple(temple.id)}
            >
              {isAdded ? <Check size={16} /> : <Plus size={16} />}
              {isAdded ? 'Shortlisted in My Trip' : 'Add Destination to Trip'}
            </button>
            <a
              href={buildGoogleMapsSearchUrl(temple.coordinates.lat, temple.coordinates.lng, temple.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <Navigation size={15} /> Open in Google Maps
              <ExternalLink size={13} />
            </a>
            <Link to="/contact" className="btn btn-outline-light">
              Enquire About Private Guide
            </Link>
          </div>
        </div>
      </section>

      <div className="container section">
        {/* Quick Facts */}
        <div className="grid-4" style={{ marginBottom: 42 }}>
          {temple.quickFacts.map((fact) => (
            <div key={fact.label} className="card" style={{ padding: '20px 22px', borderTop: '2px solid #C6A46D' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#7B5F35', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {fact.label}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 500, color: '#1E1D1B', marginTop: 6 }}>
                {fact.value}
              </div>
            </div>
          ))}
        </div>

        {/* History + Visitor Essentials */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.8fr) minmax(290px, 1fr)',
            gap: 32,
            alignItems: 'start',
          }}
          className="detail-grid"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <section className="card" style={{ padding: '32px 34px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <BookOpen size={17} color="#1D3E33" />
                <span className="eyebrow">Cultural Importance &amp; History</span>
              </div>
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 14 }}>
                The Story of {temple.name}
              </h2>
              <p style={{ fontSize: 15.5, color: '#1E1D1B', lineHeight: 1.78, marginBottom: 24, fontWeight: 500 }}>
                {temple.historySummary}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {temple.historySections.map((sec, idx) => (
                  <div key={sec.heading} style={{ paddingLeft: 20, borderLeft: '2px solid #C6A46D' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#7B5F35', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Chapter {idx + 1} • {sec.period}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 500, color: '#142C24', marginTop: 3, marginBottom: 6 }}>
                      {sec.heading}
                    </h3>
                    <p style={{ fontSize: 14.5, color: '#43403B', lineHeight: 1.75 }}>
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Architectural Highlights */}
            <section className="card" style={{ padding: '28px 32px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500, marginBottom: 14 }}>
                Architectural Highlights
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                {temple.architecturalHighlights.map((h) => (
                  <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14.5, color: '#43403B' }}>
                    <Check size={16} color="#1F5138" style={{ flexShrink: 0, marginTop: 4 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Photo Gallery for Destination */}
            <section>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500, marginBottom: 14 }}>
                Destination Photo Gallery
              </h3>
              <div className="grid-3">
                {[temple.heroImage, ...temple.nearbySpots.slice(0, 2).map((s) => s.image)].map((img, i) => (
                  <div key={`${img}-${i}`} className="img-zoom-wrap" style={{ aspectRatio: '4/3', borderRadius: 12, border: '1px solid #E5DDD0' }}>
                    <img src={img} alt={`${temple.city} gallery ${i + 1}`} loading="lazy" />
                  </div>
                ))}
              </div>
            </section>

            {/* Annual Festivals */}
            <section className="card" style={{ padding: '28px 32px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500, marginBottom: 14 }}>
                Signature Annual Festivals
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {temple.majorFestivals.map((fest) => (
                  <div
                    key={fest.name}
                    style={{
                      background: '#F6F1E9',
                      border: '1px solid #E5DDD0',
                      borderRadius: 10,
                      padding: '16px 18px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
                      <strong style={{ color: '#142C24', fontSize: 15.5 }}>{fest.name}</strong>
                      <span className="badge badge-gold">{fest.month}</span>
                    </div>
                    <p style={{ fontSize: 13.8, color: '#43403B', lineHeight: 1.6 }}>{fest.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 22, position: 'sticky', top: 100 }}>
            <div className="card" style={{ padding: 24, borderTop: '3px solid #142C24' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, marginBottom: 16 }}>
                Travel Information
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 13.5 }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Clock size={16} color="#1D3E33" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Opening Hours</strong>
                    <div style={{ color: '#43403B' }}>Morning: {temple.timings.morning}</div>
                    <div style={{ color: '#43403B' }}>Evening: {temple.timings.evening}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Shirt size={16} color="#1D3E33" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Dress Code &amp; Etiquette</strong>
                    <div style={{ color: '#43403B' }}>{temple.dressCode}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Calendar size={16} color="#1D3E33" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Best Time to Visit</strong>
                    <div style={{ color: '#43403B' }}>{temple.bestSeason} • Ideal: {temple.recommendedDays} days</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Plane size={16} color="#1D3E33" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Nearest Airport</strong>
                    <div style={{ color: '#43403B' }}>{temple.nearestAirport.name} ({temple.nearestAirport.code}) — {temple.nearestAirport.distanceKm} km</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <TrainFront size={16} color="#1D3E33" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Nearest Rail Link</strong>
                    <div style={{ color: '#43403B' }}>{temple.nearestRailway.name} ({temple.nearestRailway.distanceKm} km)</div>
                  </div>
                </div>
              </div>

              <hr className="divider" />
              <div style={{ fontSize: 12.5, color: '#5E4826', background: '#F6EFE3', padding: '12px 14px', borderRadius: 8, marginBottom: 14 }}>
                <strong>Private Cultural Guide:</strong> Approx. {formatPrice(temple.guideFeePerDayINR)} / day (English-speaking specialists available)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                <a
                  href={buildWhatsAppUrl(quickWhatsAppText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ width: '100%', background: '#1F7A4D', color: '#FFFFFF', border: '1px solid #1F7A4D' }}
                >
                  <MessageCircle size={15} /> Book via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={quickDownloadReceipt}
                  className="btn btn-gold"
                  style={{ width: '100%' }}
                >
                  <Download size={15} /> Download Receipt
                </button>
                <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                  Enquire for {temple.city.split(' ')[0]}
                </Link>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E5DDD0' }}>
                <strong style={{ fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={15} color="#1D3E33" /> Location Map
                </strong>
                <a
                  href={buildGoogleMapsSearchUrl(temple.coordinates.lat, temple.coordinates.lng, temple.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 12, color: '#142C24', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  Directions <ExternalLink size={11} />
                </a>
              </div>
              <iframe
                title={`Google Map - ${temple.name}`}
                src={buildGoogleMapsEmbedUrl(temple.coordinates.lat, temple.coordinates.lng, 14)}
                style={{ width: '100%', height: 250, border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>

        {/* Nearby Sights within 40 km */}
        <section style={{ marginTop: 68 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
            <div>
              <span className="eyebrow eyebrow-gold">Within 40 km</span>
              <h2 className="section-title" style={{ marginTop: 10, fontSize: 32 }}>
                Nearby Attractions Around {temple.city}
              </h2>
            </div>
            <Link to="/map" className="btn btn-outline btn-sm">
              Open Route Map <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-3">
            {temple.nearbySpots.map((spot) => {
              const spotAdded = plan.spotIds.includes(spot.id);
              return (
                <article key={spot.id} className="card card-interactive" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div className="img-zoom-wrap" style={{ aspectRatio: '16/10' }}>
                    <img src={spot.image} alt={spot.name} loading="lazy" />
                    <span className="badge badge-gold" style={{ position: 'absolute', top: 12, left: 12 }}>
                      {spot.distanceKm} km • {spot.driveMinutes} min
                    </span>
                  </div>
                  <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 600, color: '#7B5F35' }}>{spot.category}</div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 500 }}>{spot.name}</h3>
                    <p style={{ fontSize: 13.5, color: '#43403B', lineHeight: 1.56 }}>{spot.description}</p>
                    <div style={{ fontSize: 12, color: '#6C675F' }}>
                      {spot.timings} • Est. {spot.recommendedHours} hrs
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${spotAdded ? 'btn-soft' : 'btn-primary'}`}
                        onClick={() => toggleSpot(spot.id, temple.id)}
                        style={{ flex: 1 }}
                      >
                        {spotAdded ? <Check size={14} /> : <Plus size={14} />}
                        {spotAdded ? 'Shortlisted' : 'Add to Plan'}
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

        {/* Famous Local Foods to Try in This City */}
        <section style={{ marginTop: 68 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
            <div>
              <span className="eyebrow eyebrow-gold">Local Culinary Heritage</span>
              <h2 className="section-title" style={{ marginTop: 10, fontSize: 32 }}>
                Famous Foods to Try in {temple.city.split(' ')[0]}
              </h2>
            </div>
            <Link to="/guide" className="btn btn-outline btn-sm">
              All Regional Dishes <ArrowRight size={14} />
            </Link>
          </div>
          <FamousFoodsSection cityId={temple.id} />
        </section>

        {/* Recommended Experiences */}
        <section style={{ marginTop: 68 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
            <div>
              <span className="eyebrow">Recommended Experiences</span>
              <h2 className="section-title" style={{ marginTop: 10, fontSize: 32 }}>
                Curated Moments for Your Visit
              </h2>
            </div>
            <Link to="/experiences" className="btn btn-primary btn-sm">
              All Experiences <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-3">
            {relatedExperiences.map((exp) => (
              <Link
                key={exp.id}
                to={`/experiences/${exp.slug}`}
                className="card card-interactive"
                style={{ overflow: 'hidden', display: 'block' }}
              >
                <div className="img-zoom-wrap" style={{ aspectRatio: '16/10' }}>
                  <img src={exp.image} alt={exp.title} loading="lazy" />
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7B5F35' }}>
                    {exp.category}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 500, marginTop: 4 }}>
                    {exp.title}
                  </h3>
                  <p style={{ fontSize: 13.5, color: '#43403B', marginTop: 6, lineHeight: 1.55 }}>
                    {exp.shortDescription}
                  </p>
                </div>
              </Link>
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
