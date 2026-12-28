import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { TEMPLES } from '../data/temples';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 40,
            paddingBottom: 42,
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {/* Company introduction */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 16 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: '#1D3E33',
                  border: '1px solid rgba(198,164,109,0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C6A46D',
                }}
              >
                <Compass size={20} strokeWidth={1.8} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 600, color: '#FFFFFF' }}>
                  Discover Tamil Nadu
                </div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.16em', color: '#C6A46D', textTransform: 'uppercase' }}>
                  India Heritage &amp; Journeys
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: '#CBC2B3', lineHeight: 1.7, marginBottom: 18 }}>
              An independent tourism and travel discovery platform welcoming international visitors to explore southern India’s extraordinary architecture, living culture, culinary heritage, wildlife, and sacred landscapes.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11.5,
                padding: '6px 12px',
                borderRadius: 4,
                background: 'rgba(198, 164, 109, 0.14)',
                color: '#DFCCA8',
                border: '1px solid rgba(198, 164, 109, 0.32)',
              }}
            >
              <ShieldCheck size={14} />
              Licensed, Watermark-Free Photography
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#C6A46D', marginBottom: 16 }}>
              Explore
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/destinations" className="footer-link">Destinations</Link></li>
              <li><Link to="/experiences" className="footer-link">Travel Experiences</Link></li>
              <li><Link to="/visa" className="footer-link">India e-Visa Guide</Link></li>
              <li><Link to="/flights" className="footer-link">Flight Discovery</Link></li>
              <li><Link to="/map" className="footer-link">Interactive Route Map</Link></li>
              <li><Link to="/planner" className="footer-link">Itinerary &amp; Budget Estimator</Link></li>
              <li><Link to="/about" className="footer-link">About Us</Link></li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h4 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#C6A46D', marginBottom: 16 }}>
              Popular Destinations
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {TEMPLES.map((t) => (
                <li key={t.id}>
                  <Link to={`/destinations/${t.id}`} className="footer-link">
                    {t.city} — {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#C6A46D', marginBottom: 16 }}>
              International Travel Desk
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13.5, color: '#E7E0D4' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Phone size={15} color="#C6A46D" />
                <span>+91 [Your Phone Number]</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Mail size={15} color="#C6A46D" />
                <span>[enquiries@yourdomain.com]</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                <MapPin size={15} color="#C6A46D" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>[Office Address], Tamil Nadu, India</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Globe size={15} color="#C6A46D" />
                <span>Instagram • YouTube • Facebook</span>
              </div>
              <Link
                to="/contact"
                className="btn btn-gold btn-sm"
                style={{ alignSelf: 'flex-start', marginTop: 8 }}
              >
                Send Travel Enquiry
              </Link>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14,
            paddingTop: 24,
            fontSize: 12,
            color: '#A9A092',
          }}
        >
          <span>© {new Date().getFullYear()} Discover Tamil Nadu. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
            <Link to="/privacy" className="footer-link" style={{ fontSize: 12 }}>
              Privacy Policy
            </Link>
            <Link to="/terms" className="footer-link" style={{ fontSize: 12 }}>
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="footer-link" style={{ fontSize: 12 }}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
