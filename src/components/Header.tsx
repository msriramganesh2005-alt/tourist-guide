import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ChevronDown,
  Compass,
  FileCheck2,
  MapPin,
  Menu,
  Plane,
  CalendarCheck,
  BookOpen,
  X,
} from 'lucide-react';
import { useTrip } from '../context/TripContext';
import type { CurrencyCode } from '../types';

const GUIDE_LINKS = [
  { to: '/guide', label: 'Weather, Food & FAQ Guide', desc: 'Best months, dishes & tips', icon: BookOpen },
  { to: '/visa', label: 'India e-Visa Guide', desc: 'Step-by-step entry checklist', icon: FileCheck2 },
  { to: '/map', label: 'Interactive Route Map', desc: 'Google Maps & 40 km sights', icon: MapPin },
  { to: '/flights', label: 'Flight Discovery', desc: 'Global hubs into MAA & TRZ', icon: Plane },
  { to: '/planner', label: 'Itinerary & Budget', desc: 'Estimate days & touring costs', icon: CalendarCheck },
];

export const Header: React.FC = () => {
  const { currency, setCurrency, totalItemsCount } = useTrip();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setGuideOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <>
      <div className="top-strip">
        <strong>Curated International Travel Discovery</strong> — Authentic South India Heritage, Culture, Nature &amp; Personal Travel Assistance
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" onClick={() => setMobileOpen(false)}>
            <div className="brand-mark">
              <Compass size={20} strokeWidth={1.8} />
            </div>
            <div>
              <div className="brand-name">Discover Tamil Nadu</div>
              <div className="brand-sub">India Heritage &amp; Journeys</div>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/destinations" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Destinations
            </NavLink>
            <NavLink to="/experiences" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Experiences
            </NavLink>

            <div className="nav-dropdown-wrap" ref={dropdownRef}>
              <button
                type="button"
                className="nav-link"
                onClick={() => setGuideOpen((o) => !o)}
                aria-expanded={guideOpen}
              >
                Travel Guide
                <ChevronDown
                  size={14}
                  style={{
                    transform: guideOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 180ms ease',
                  }}
                />
              </button>

              {guideOpen && (
                <div className="nav-dropdown-menu" role="menu">
                  {GUIDE_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="nav-dropdown-item"
                        onClick={() => setGuideOpen(false)}
                      >
                        <div
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 8,
                            background: '#EDF2EF',
                            color: '#142C24',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={16} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#1E1D1B', fontSize: 13 }}>{item.label}</div>
                          <div style={{ fontSize: 11.5, color: '#6C675F' }}>{item.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Contact Us
            </NavLink>
          </nav>

          <div className="header-actions">
            <select
              aria-label="Select display currency"
              className="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            >
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
              <option value="GBP">GBP £</option>
              <option value="INR">INR ₹</option>
            </select>

            <Link to="/planner" className="plan-pill" title="View your saved travel shortlist">
              <CalendarCheck size={15} />
              <span className="hide-mobile-text">My Trip</span>
              <span className="plan-count">{totalItemsCount}</span>
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            style={{
              background: '#FAF7F2',
              borderTop: '1px solid #E5DDD0',
              padding: '16px 20px 24px',
              boxShadow: '0 14px 32px rgba(20,44,36,0.14)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/destinations', label: 'Destinations' },
                { to: '/experiences', label: 'Experiences' },
                { to: '/guide', label: 'Travel Guide — Weather, Food & FAQ' },
                { to: '/visa', label: 'Travel Guide — India e-Visa' },
                { to: '/map', label: 'Travel Guide — Route Map' },
                { to: '/flights', label: 'Travel Guide — Flight Discovery' },
                { to: '/planner', label: 'Travel Guide — Itinerary & Budget' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact Us & Enquiry' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  style={({ isActive }) => ({
                    padding: '11px 14px',
                    borderRadius: 8,
                    fontSize: 14,
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? '#142C24' : '#43403B',
                    background: isActive ? '#E3EAE6' : 'transparent',
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary"
                style={{ marginTop: 12 }}
              >
                Send a Travel Enquiry
              </Link>
            </div>
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 640px) {
          .hide-mobile-text { display: none; }
        }
      `}</style>
    </>
  );
};
