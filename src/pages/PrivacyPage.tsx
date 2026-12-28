import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="container section animate-fade-up" style={{ maxWidth: 860 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>Privacy Policy</span>
      </div>
      <span className="eyebrow">Transparency &amp; Safety</span>
      <h1 className="section-title" style={{ marginTop: 12, marginBottom: 18 }}>Privacy Policy</h1>

      <div className="card" style={{ padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 20, fontSize: 15, color: '#43403B', lineHeight: 1.75 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#1F5138', fontWeight: 600 }}>
          <ShieldCheck size={20} /> Your privacy matters to international travellers.
        </div>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#1E1D1B', marginBottom: 6 }}>1. Information We Collect</h2>
          <p>
            When you submit a travel enquiry form, we only collect the contact and itinerary details you voluntarily share (name, email, country, phone number, preferred destinations, and travel period) in order to respond to your enquiry.
          </p>
        </section>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#1E1D1B', marginBottom: 6 }}>2. Local Browser Preferences</h2>
          <p>
            Shortlisted destinations, experiences, and your preferred display currency (`USD`, `EUR`, `GBP`, or `INR`) are saved locally inside your own browser using `localStorage` so your itinerary stays intact between visits. You can clear it anytime from the Trip Planner.
          </p>
        </section>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#1E1D1B', marginBottom: 6 }}>3. No Unauthorized Sharing</h2>
          <p>
            We never sell or rent personal contact details to third-party marketing brokers. External links (such as official India e-Visa portals, Google Maps, or airline websites) operate under their own respective privacy policies.
          </p>
        </section>
        <section>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: '#1E1D1B', marginBottom: 6 }}>4. Contact for Data Requests</h2>
          <p>
            For questions regarding privacy or to request removal of an enquiry, please reach out via our <Link to="/contact" style={{ color: '#142C24', fontWeight: 600, textDecoration: 'underline' }}>Contact Us</Link> page.
          </p>
        </section>
      </div>
    </div>
  );
};
