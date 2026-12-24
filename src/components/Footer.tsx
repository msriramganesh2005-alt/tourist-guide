import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { TEMPLES } from '../data/temples';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 36,
            paddingBottom: 36,
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #A226B8, #50065E)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#E4C887',
                }}
              >
                <Compass size={21} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 700, color: '#FFFFFF' }}>
                  Sacred TN
                </div>
                <div style={{ fontSize: 10, letterSpacing: '0.1em', color: '#E4C887', textTransform: 'uppercase' }}>
                  Tamil Nadu Temple Circuit
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: '#D3CECA', lineHeight: 1.65, marginBottom: 16 }}>
              Your complete, end-to-end pilgrim &amp; heritage travel companion — from India e-Visa steps and lowest-price flights &amp; stays to temple histories, 40 km discovery, and instant trip budget estimation.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11.5,
                padding: '6px 12px',
                borderRadius: 999,
                background: 'rgba(228, 200, 135, 0.14)',
                color: '#E4C887',
                border: '1px solid rgba(228, 200, 135, 0.3)',
              }}
            >
              <ShieldCheck size={14} />
              100% Licensed, Royalty-Free Photography
            </div>
          </div>

          {/* Four Sacred Temples */}
          <div>
            <h4 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#E4C887', marginBottom: 14 }}>
              Sacred Temples
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
              {TEMPLES.map((t) => (
                <li key={t.id}>
                  <Link to={`/temples/${t.id}`} className="footer-link">
                    {t.city} — {t.alternateName.split('/')[0].trim()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Planning Tools */}
          <div>
            <h4 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#E4C887', marginBottom: 14 }}>
              Plan &amp; Book
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
              <li><Link to="/hotels" className="footer-link">Hotels (Lowest Price First)</Link></li>
              <li><Link to="/flights" className="footer-link">Flight Search &amp; Fares</Link></li>
              <li><Link to="/visa" className="footer-link">India Tourist Visa Steps</Link></li>
              <li><Link to="/planner" className="footer-link">Trip Planner &amp; Budget Estimator</Link></li>
              <li><Link to="/map" className="footer-link">Google Maps Route Circuit</Link></li>
              <li><Link to="/about" className="footer-link">About &amp; Why Choose Us</Link></li>
            </ul>
          </div>

          {/* Contact slot — left intentionally editable for client */}
          <div>
            <h4 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#E4C887', marginBottom: 14 }}>
              Guide &amp; Client Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 13.5, color: '#EDE9E5' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Phone size={15} color="#E4C887" />
                <span>+91 [Your Phone Number Here]</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Mail size={15} color="#E4C887" />
                <span>[your-email@domain.com]</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                <MapPin size={15} color="#E4C887" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>[Client Office Address], Tamil Nadu, India</span>
              </div>
              <Link
                to="/contact"
                className="btn btn-gold btn-sm"
                style={{ alignSelf: 'flex-start', marginTop: 6 }}
              >
                Book a Guide / Send Query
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
            gap: 12,
            paddingTop: 22,
            fontSize: 12,
            color: '#AAA49F',
          }}
        >
          <span>
            © {new Date().getFullYear()} Sacred Tamil Nadu Heritage Travel Portal. Prepared for Client Delivery.
          </span>
          <span>
            Prices shown are reference fares (Lowest → Highest) with live deep links to partner booking platforms.
          </span>
        </div>
      </div>
    </footer>
  );
};
