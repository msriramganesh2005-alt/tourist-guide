import React from 'react';
import { Link } from 'react-router-dom';

export const TermsPage: React.FC = () => {
  return (
    <div className="container section animate-fade-up" style={{ maxWidth: 860 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>Terms &amp; Conditions</span>
      </div>
      <span className="eyebrow">Information &amp; Usage</span>
      <h1 className="section-title" style={{ marginTop: 12, marginBottom: 18 }}>Terms &amp; Conditions</h1>

      <div className="card" style={{ padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 20, fontSize: 15, color: '#43403B', lineHeight: 1.75 }}>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#1E1D1B', marginBottom: 6 }}>1. Travel Discovery &amp; Enquiry Platform</h2>
          <p>
            Discover Tamil Nadu is a tourism discovery, cultural guide, and travel enquiry platform. Submitting an enquiry does not constitute a binding reservation, contract, or payment transaction until confirmed directly in writing by our team.
          </p>
        </section>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#1E1D1B', marginBottom: 6 }}>2. Reference Estimates &amp; External Portals</h2>
          <p>
            All flight fares, currency conversions, visa fee references, and itinerary day estimates are provided for planning guidance only. Always verify official visa eligibility at the Government of India e-Visa portal and confirm final ticket pricing on official airline channels.
          </p>
        </section>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#1E1D1B', marginBottom: 6 }}>3. Photography &amp; Licensing</h2>
          <p>
            All visual imagery displayed across this website consists of original, watermark-free, royalty-free editorial photography prepared specifically for this client platform.
          </p>
        </section>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#1E1D1B', marginBottom: 6 }}>4. Cultural Respect &amp; Local Guidelines</h2>
          <p>
            Visitors exploring living temples, heritage monuments, artisan villages, and wildlife reserves agree to observe modest dress codes, local photography rules, and responsible travel practices communicated by their guides.
          </p>
        </section>
      </div>
    </div>
  );
};
