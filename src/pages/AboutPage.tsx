import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  FileCheck2,
  Hotel,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Headphones,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const pillars = [
    {
      icon: FileCheck2,
      title: 'Step-by-Step Visa Guidance',
      body: 'No confusion with immigration forms — our dedicated Visa page walks international guests through every single requirement, fee tier, authorized airport (MAA & TRZ), and ETA download step.',
    },
    {
      icon: Hotel,
      title: 'Lowest-Price Stays Shown First',
      body: 'Unlike portals that push sponsored luxury rooms at the top, our hotel engine sorts strictly from lowest price to highest while comparing real booking platforms including Booking.com, Agoda, MakeMyTrip, Goibibo & Expedia.',
    },
    {
      icon: Plane,
      title: 'Direct Flight Search & Options',
      body: 'Browse domestic and international flights directly to Trichy (TRZ) and Chennai (MAA), compare cheapest fares first, and book seamlessly through trusted airline and travel portals.',
    },
    {
      icon: MapPin,
      title: 'Deep Temple History & 40 km Discovery',
      body: 'Read carefully researched histories of Tiruvannamalai, Thanjavur, Trichy, and Kumbakonam alongside 24 curated attractions strictly within a 40 km radius of each temple.',
    },
    {
      icon: Calculator,
      title: 'Automatic Days & Total Budget Estimator',
      body: 'Add the temples and nearby spots you want to visit — our planner instantly estimates how many total days your trip requires and calculates your complete transparent budget for stays, flights, guides, cabs, food, and visas.',
    },
    {
      icon: Headphones,
      title: 'Verified Guides & Personal Queries',
      body: 'Reserve multilingual heritage temple guides directly on our site and reach out for custom family itineraries, senior-friendly transport, or festival darshan planning.',
    },
  ];

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section
        style={{
          background: 'linear-gradient(180deg, #F5ECD8 0%, #FBF8F5 100%)',
          borderBottom: '1px solid #EDDAB0',
          padding: '54px 0 46px',
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>About Us</span>
          </div>
          <span className="eyebrow">About Sacred Tamil Nadu</span>
          <h1 className="section-title" style={{ marginTop: 12, maxWidth: 820 }}>
            Why Travelers Choose Our Platform — From India Visa to Stays, Trip Days &amp; Total Budget
          </h1>
          <p style={{ fontSize: 16, color: '#55504C', lineHeight: 1.75, maxWidth: 780, marginTop: 14 }}>
            Planning a spiritual journey across Tamil Nadu’s four greatest temple cities — Tiruvannamalai, Thanjavur, Trichy, and Kumbakonam — should feel peaceful, not overwhelming. Yet most travelers end up juggling half a dozen disconnected websites just to figure out India e-Visa steps, compare flight fares, find trustworthy budget hotels, calculate road distances, and guess how many days they actually need.
          </p>
        </div>
      </section>

      <div className="container section">
        {/* Core "Why Choose Our Website" framed narrative card */}
        <div
          className="card"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            overflow: 'hidden',
            marginBottom: 44,
          }}
        >
          <div style={{ position: 'relative', minHeight: 340 }}>
            <img
              src="./images/heritage-stay.jpg"
              alt="Peaceful South Indian heritage courtyard"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <span className="badge badge-license" style={{ position: 'absolute', bottom: 14, left: 14 }}>
              <ShieldCheck size={12} /> 100% Licensed Visual
            </span>
          </div>

          <div style={{ padding: '36px 34px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
            <span className="eyebrow eyebrow-gold" style={{ alignSelf: 'flex-start' }}>
              <Sparkles size={12} /> One Transparent Platform
            </span>
            <h2 className="section-title" style={{ fontSize: 30 }}>
              Foreign Guests See Every Option — Our Team Acts as Guide &amp; Books Everything.
            </h2>
            <p style={{ fontSize: 15, color: '#55504C', lineHeight: 1.78 }}>
              <strong>We built this website around one simple promise: full transparency plus personal white-glove care from your very first step to your final temple darshan.</strong> International visitors can freely browse every option upfront — clear <strong>India Tourist Visa steps</strong>, <strong>international &amp; domestic flights</strong>, <strong>lowest-price-first hotels</strong> with market rate comparisons, <strong>authentic temple histories and nearby spots within 40 km</strong>, and our automatic estimator showing the <strong>exact number of days</strong> and <strong>complete estimated budget</strong> in USD, EUR, GBP, or INR.
            </p>
            <p style={{ fontSize: 15, color: '#55504C', lineHeight: 1.78 }}>
              Best of all, <strong>you never have to book or navigate India alone.</strong> Once you select your preferred options, our local team steps in as your personal guide and travel concierge — assisting with e-Visa preparation, reserving your chosen hotels and flight tickets, arranging your airport pickup at MAA or TRZ with a local SIM card and private AC chauffeur, coordinating certified multilingual temple guides, and taking care of every detail until your flight home.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
              <Link to="/planner" className="btn btn-primary">
                Try Trip Budget Estimator <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Book a Guide
              </Link>
            </div>
          </div>
        </div>

        {/* 6 Reasons Grid */}
        <div style={{ marginBottom: 44 }}>
          <h2 className="section-title" style={{ fontSize: 30, textAlign: 'center', marginBottom: 8 }}>
            Six Reasons Pilgrims &amp; Tourists Trust Us
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center', margin: '0 auto 28px' }}>
            Designed thoughtfully for both domestic devotees and international heritage travelers.
          </p>

          <div className="grid-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="card" style={{ padding: 24 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: '#FDF0FF',
                      border: '1px solid #DFB2E7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#50065E',
                      marginBottom: 14,
                    }}
                  >
                    <Icon size={21} />
                  </div>
                  <h3 style={{ fontSize: 17.5, fontWeight: 600, marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ fontSize: 13.8, color: '#55504C', lineHeight: 1.65 }}>{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Photo Licensing & Copyright Transparency */}
        <div className="card" style={{ padding: '26px 28px', background: '#F9F5ED', borderColor: '#EDDAB0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <ShieldCheck size={20} color="#2D6640" />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600 }}>
              100% Copyright-Free &amp; Licensed Photography Guarantee
            </h3>
          </div>
          <p style={{ fontSize: 14, color: '#523D16', lineHeight: 1.7 }}>
            Every architectural temple photo, heritage courtyard image, river panorama, and hotel room visual featured across this client web application is freshly generated royalty-free editorial artwork with zero watermarks, zero third-party copyright claims, and full commercial usage clearance.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 14, fontSize: 13, color: '#2D6640', fontWeight: 600 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><CheckCircle2 size={15} /> Zero Stock Watermarks</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><CheckCircle2 size={15} /> Commercial Client Safe</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><CheckCircle2 size={15} /> Verified Editorial Aesthetics</span>
          </div>
        </div>
      </div>
    </div>
  );
};
