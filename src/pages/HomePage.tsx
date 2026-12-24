import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Compass,
  Hotel,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  FileCheck2,
  Calculator,
  Headphones,
  CheckCircle2,
} from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { HOTELS } from '../data/hotels';
import { FLIGHTS } from '../data/flights';
import { TempleCard } from '../components/TempleCard';
import { HotelCard } from '../components/HotelCard';
import { useTrip } from '../context/TripContext';

export const HomePage: React.FC = () => {
  const { budget, formatPrice } = useTrip();

  const lowestHotels = TEMPLES.map(
    (t) =>
      HOTELS.filter((h) => h.cityId === t.id).sort((a, b) => a.lowestPriceINR - b.lowestPriceINR)[0]
  );

  const lowestFlight = [...FLIGHTS].sort((a, b) => a.priceINR - b.priceINR)[0];

  return (
    <div className="animate-fade-up">
      {/* ================= HERO BANNER ================= */}
      <section
        style={{
          position: 'relative',
          minHeight: 540,
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: '#231535',
        }}
      >
        <img
          src="./images/hero-banner.jpg"
          alt="Sunrise over ancient South Indian Chola temples in Tamil Nadu"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.86,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(95deg, rgba(35,21,53,0.92) 0%, rgba(63,0,76,0.72) 48%, rgba(35,21,53,0.28) 100%)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '64px 24px 86px' }}>
          <div style={{ maxWidth: 680 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(228, 200, 135, 0.18)',
                border: '1px solid rgba(228, 200, 135, 0.45)',
                color: '#F5ECD8',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: 18,
              }}
            >
              <Sparkles size={13} color="#E4C887" />
              Tiruvannamalai • Thanjavur • Trichy • Kumbakonam
            </span>

            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(34px, 4.8vw, 56px)',
                fontWeight: 700,
                lineHeight: 1.12,
                color: '#FFFFFF',
                marginBottom: 18,
              }}
            >
              See Every Option. We Act as Your Guide &amp; Book Everything For You.
            </h1>

            <p
              style={{
                fontSize: 16.5,
                color: '#F5ECD8',
                lineHeight: 1.65,
                maxWidth: 620,
                marginBottom: 28,
                opacity: 0.94,
              }}
            >
              Built especially for international &amp; overseas guests visiting Tiruvannamalai, Thanjavur,
              Trichy &amp; Kumbakonam. Transparently browse India e-Visa steps, flights, lowest-price hotels,
              and 40 km sights — then send one request and our local team takes care of every booking,
              airport pickup, private driver, and guided temple darshan.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/planner" className="btn btn-gold btn-lg">
                <CalendarCheck size={18} />
                Build My Trip ({budget.estimatedDays} Days • {formatPrice(budget.grandTotalINR)})
              </Link>
              <Link
                to="/contact"
                className="btn btn-lg"
                style={{
                  background: 'rgba(255,255,255,0.16)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.4)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Headphones size={18} />
                Have Us Book Everything
              </Link>
            </div>

            <div
              style={{
                marginTop: 28,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 18,
                fontSize: 13,
                color: '#EDE9E5',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={15} color="#E4C887" /> 100% Copyright-Free Licensed Photos
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={15} color="#E4C887" /> Stays from {formatPrice(lowestHotels[3].lowestPriceINR)}/night
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Plane size={15} color="#E4C887" /> Flights from {formatPrice(lowestFlight.priceINR)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FLOATING QUICK JOURNEY BAR ================= */}
      <section className="container" style={{ marginTop: -44, position: 'relative', zIndex: 10 }}>
        <div
          className="card"
          style={{
            padding: '18px 22px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
            gap: 14,
            background: '#FFFFFF',
            borderColor: '#EDDAB0',
          }}
        >
          {[
            { icon: FileCheck2, label: 'Step 1 • Visa Guide', value: '6-Step e-Visa', to: '/visa', color: '#811994' },
            { icon: Plane, label: 'Step 2 • Lowest Flights', value: `From ${formatPrice(lowestFlight.priceINR)}`, to: '/flights', color: '#50065E' },
            { icon: Hotel, label: 'Step 3 • Lowest Hotels', value: `From ${formatPrice(820)}/night`, to: '/hotels', color: '#2D6640' },
            { icon: MapPin, label: 'Step 4 • 40 km Circuit', value: '24 Nearby Spots', to: '/map', color: '#8B713B' },
            { icon: Calculator, label: 'Step 5 • Total Budget', value: `${budget.estimatedDays}d • ${formatPrice(budget.grandTotalINR)}`, to: '/planner', color: '#A226B8' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.to}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: 12,
                  background: '#FBF8F5',
                  border: '1px solid #EDE9E5',
                  transition: 'all 160ms ease',
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: '#FDF0FF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: item.color,
                    flexShrink: 0,
                  }}
                >
                  <Icon size={19} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#736C67' }}>{item.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#282524' }}>{item.value}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= HOW WE TAKE CARE OF EVERYTHING (4 STEPS) ================= */}
      <section className="section" style={{ paddingBottom: 16 }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 28px' }}>
            <span className="eyebrow eyebrow-gold">White-Glove Local Concierge</span>
            <h2 className="section-title" style={{ marginTop: 10 }}>
              How We Take Care of Everything For Foreign Guests
            </h2>
            <p style={{ fontSize: 15, color: '#736C67', marginTop: 6 }}>
              No navigating unfamiliar Indian booking apps alone — choose your preferred options transparently, and our dedicated team handles every reservation and detail personally.
            </p>
          </div>
          <div className="grid-4">
            {[
              { step: '01', title: 'Browse All Options', desc: 'See real USD / EUR / GBP / INR estimates for flights, lowest-to-highest hotels, temples, and 40 km sights.' },
              { step: '02', title: 'Pick & Send One Request', desc: 'Add your favorite stays, flight, and spots to My Plan. Send one concierge request — no card payment required upfront.' },
              { step: '03', title: 'We Book Everything', desc: 'Our team assists with your e-Visa forms, reserves your chosen hotels & flights, arranges a private AC cab & multilingual guide.' },
              { step: '04', title: 'Arrive & Enjoy Peacefully', desc: 'Meet us at Chennai (MAA) or Trichy (TRZ) with a local SIM, forex guidance, darshan support, and 24/7 on-trip care.' },
            ].map((s) => (
              <div key={s.step} className="card" style={{ padding: 22, borderTop: '3px solid #A226B8' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: '#E4C887', lineHeight: 1 }}>
                  {s.step}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 600, color: '#50065E', marginTop: 10, marginBottom: 6 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 13.5, color: '#55504C', lineHeight: 1.55 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOUR SACRED TEMPLES ================= */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 28,
            }}
          >
            <div>
              <span className="eyebrow">Four Sacred Destinations</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Explore the Iconic Tamil Nadu Temple Circuit
              </h2>
              <p className="section-subtitle" style={{ marginTop: 6 }}>
                Dive into centuries of Chola, Pallava, and Vijayanagara history, architectural marvels,
                festival dates, and 6 hand-picked tourist spots within 40 km of every temple.
              </p>
            </div>
            <Link to="/temples" className="btn btn-soft">
              View All &amp; 24 Nearby Spots
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-4">
            {TEMPLES.map((temple) => (
              <TempleCard key={temple.id} temple={temple} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= LOWEST-PRICE HOTELS STRIP ================= */}
      <section
        className="section"
        style={{
          background: 'linear-gradient(180deg, #F5ECD8 0%, #FBF8F5 100%)',
          borderTop: '1px solid #EDDAB0',
          borderBottom: '1px solid #EDE9E5',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 28,
            }}
          >
            <div>
              <span className="eyebrow eyebrow-gold">Sorted Lowest Price → Highest</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Lowest-Price Verified Stays in Each Temple City
              </h2>
              <p className="section-subtitle" style={{ marginTop: 6 }}>
                Compare 28 curated stays across Agoda, Booking.com, MakeMyTrip, Goibibo &amp; Expedia —
                always showing the lowest verified nightly rate first, with boutique and luxury options right alongside.
              </p>
            </div>
            <Link to="/hotels" className="btn btn-primary">
              Browse All 28 Hotels
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-4">
            {lowestHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} isLowestInView />
            ))}
          </div>
        </div>
      </section>

      {/* ================= ALL-IN-ONE PLATFORM VALUE ================= */}
      <section className="section">
        <div className="container">
          <div
            className="card"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', minHeight: 320 }}>
              <img
                src="./images/temple-corridor.jpg"
                alt="Carved granite corridor in a South Indian temple"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span
                className="badge badge-license"
                style={{ position: 'absolute', bottom: 14, left: 14 }}
              >
                <ShieldCheck size={12} /> Royalty-Free Editorial Visual
              </span>
            </div>

            <div style={{ padding: '40px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
              <span className="eyebrow">Why Choose Sacred TN</span>
              <h2 className="section-title" style={{ fontSize: 32 }}>
                From Visa Steps to Total Trip Budget — Zero Guesswork.
              </h2>
              <p style={{ fontSize: 15, color: '#55504C', lineHeight: 1.7 }}>
                Most travelers bounce between 8 different websites to read temple history, figure out
                India e-Visa rules, hunt for cheap hotels and flights, measure 40 km sightseeing distances,
                and guess how many days they need. Sacred TN unifies every step in one transparent
                platform — estimating your exact trip duration and complete cost for stays, flights,
                guides, cabs, and visas before you book a single ticket.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
                <Link to="/about" className="btn btn-primary">
                  <Compass size={16} /> Read Our Story
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  <Headphones size={16} /> Book Certified Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="container">
        <div
          style={{
            borderRadius: 24,
            background: 'linear-gradient(125deg, #3F004C 0%, #600D70 55%, #811994 100%)',
            padding: '44px 36px',
            color: '#FFFFFF',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            boxShadow: '0 14px 34px rgba(63,0,76,0.22)',
          }}
        >
          <div style={{ maxWidth: 600 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#E4C887', marginBottom: 8 }}>
              Ready to Build Your Pilgrimage?
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 600, lineHeight: 1.2 }}>
              See Exactly How Many Days &amp; Budget Your Trip Needs
            </h2>
            <p style={{ fontSize: 14.5, color: '#EAE1EB', marginTop: 8 }}>
              Select your temples, nearby 40 km spots, lowest-price hotels, and flights — our planner calculates everything automatically.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/planner" className="btn btn-gold btn-lg">
              Launch Trip Planner
              <ArrowRight size={17} />
            </Link>
            <Link
              to="/visa"
              className="btn btn-lg"
              style={{ background: 'rgba(255,255,255,0.14)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.3)' }}
            >
              India Visa Steps
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
