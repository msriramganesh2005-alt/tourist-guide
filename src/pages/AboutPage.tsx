import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FileCheck2,
  Globe,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake,
  Users,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const pillars = [
    {
      icon: Globe,
      title: 'Designed for International Travellers',
      body: 'Clear international English, USD / EUR / GBP / INR currency references, respectful cultural briefings, and practical safety tips tailored for guests from North America, Europe, Australia, and beyond.',
    },
    {
      icon: Compass,
      title: 'Authentic Cultural Depth',
      body: 'Rather than rushing through crowded checklists, our itineraries spotlight living architecture, artisan workshops, regional cuisine, wildlife landscapes, and meaningful local connections.',
    },
    {
      icon: FileCheck2,
      title: 'End-to-End Travel Guidance',
      body: 'Step-by-step India e-Visa preparation, nearest airport insights (Chennai & Trichy), interactive Google Maps route planning, and realistic trip-duration estimates in one calm platform.',
    },
    {
      icon: HeartHandshake,
      title: 'Personal Travel Assistance',
      body: 'When you send an enquiry, a real local travel coordinator responds directly with tailored route ideas, guide matching, and practical on-the-ground advice.',
    },
    {
      icon: MapPin,
      title: 'Regional Discovery Within 40 km',
      body: 'Every destination links to carefully curated monuments, riverbanks, nature spots, and cultural retreats strictly within a comfortable 40 km driving radius.',
    },
    {
      icon: Users,
      title: 'Transparent, Unhurried Planning',
      body: 'No noisy ad banners, no hidden booking pop-ups, and no pressure — purely trustworthy destination discovery and clear touring guidance.',
    },
  ];

  return (
    <div className="animate-fade-up">
      <section
        style={{
          background: 'linear-gradient(180deg, #F1EAE0 0%, #FAF7F2 100%)',
          borderBottom: '1px solid #E5DDD0',
          padding: '60px 0 48px',
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>About Us</span>
          </div>
          <span className="eyebrow">About Discover Tamil Nadu</span>
          <h1 className="section-title" style={{ marginTop: 12, maxWidth: 820 }}>
            Making Southern India Approachable, Authentic &amp; Unforgettable
          </h1>
          <p style={{ fontSize: 16.5, color: '#43403B', lineHeight: 1.75, maxWidth: 760, marginTop: 14 }}>
            We created Discover Tamil Nadu as a calm, refined travel discovery platform for international visitors seeking more than surface-level sightseeing — connecting you deeply with southern India’s architecture, culinary heritage, wildlife, coastal dawns, and living traditions.
          </p>
        </div>
      </section>

      <div className="container section">
        {/* Story & Philosophy */}
        <div
          className="card"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            overflow: 'hidden',
            marginBottom: 56,
          }}
        >
          <div className="img-zoom-wrap" style={{ minHeight: 360 }}>
            <img
              src="./images/temple-corridor.jpg"
              alt="Carved granite corridor bathed in morning light"
              loading="lazy"
            />
          </div>

          <div style={{ padding: '44px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
            <span className="eyebrow eyebrow-gold">Our Vision &amp; Mission</span>
            <h2 className="section-title" style={{ fontSize: 32 }}>
              Travel Philosophy Rooted in Respect &amp; Discovery
            </h2>
            <p style={{ fontSize: 15, color: '#43403B', lineHeight: 1.78 }}>
              <strong>Our Vision:</strong> To offer overseas travellers a trustworthy, inspiring window into Tamil Nadu — presenting its living heritage with the same care and editorial beauty found in fine international travel journals.
            </p>
            <p style={{ fontSize: 15, color: '#43403B', lineHeight: 1.78 }}>
              <strong>Our Mission:</strong> To remove the uncertainty from planning a trip to India by uniting clear cultural context, visa steps, flight route discovery, interactive maps, and personal enquiry-based guidance under one thoughtful roof.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 6 }}>
              <Link to="/destinations" className="btn btn-primary">
                Explore Destinations <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Send Travel Enquiry
              </Link>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ textAlign: 'center', marginBottom: 34 }}>
            <span className="eyebrow">Why Travel With Us</span>
            <h2 className="section-title" style={{ marginTop: 12, fontSize: 34 }}>
              Six Commitments to Every Visitor
            </h2>
          </div>

          <div className="grid-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="card" style={{ padding: 28, borderTop: '2px solid #C6A46D' }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 10,
                      background: '#EDF2EF',
                      color: '#142C24',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 16,
                    }}
                  >
                    <Icon size={21} strokeWidth={1.7} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 500, marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: '#43403B', lineHeight: 1.68 }}>{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Licensing & Ethics */}
        <div className="card" style={{ padding: '30px 34px', background: '#F1EAE0', borderColor: '#DFCCA8' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <ShieldCheck size={22} color="#1F5138" />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 23, fontWeight: 500 }}>
              Commitment to Transparency &amp; Licensed Photography
            </h3>
          </div>
          <p style={{ fontSize: 14.5, color: '#43403B', lineHeight: 1.72 }}>
            Every landscape, monument, culinary, artisan, coastal, and wildlife photograph displayed across this website is watermark-free, copyright-clean editorial imagery prepared specifically for this platform. We do not publish invented testimonials, fabricated awards, or unverified claims.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 14, fontSize: 13, color: '#1F5138', fontWeight: 600 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><CheckCircle2 size={15} /> Watermark-Free Imagery</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><CheckCircle2 size={15} /> Clear Visa &amp; Travel Information</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><CheckCircle2 size={15} /> Honest Reference Estimates</span>
          </div>
        </div>
      </div>
    </div>
  );
};
