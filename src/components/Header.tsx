import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  CalendarCheck,
  Compass,
  Menu,
  X,
  PhoneCall,
} from 'lucide-react';
import { useTrip } from '../context/TripContext';
import type { CurrencyCode } from '../types';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/temples', label: 'Temples' },
  { to: '/hotels', label: 'Hotels' },
  { to: '/flights', label: 'Flights' },
  { to: '/visa', label: 'Visa Steps' },
  { to: '/map', label: 'Google Map' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Concierge & Contact' },
];

export const Header: React.FC = () => {
  const { currency, setCurrency, budget, totalItemsCount } = useTrip();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="top-strip">
        <strong>Full-Service Concierge for International Guests:</strong> Browse Hotels, Flights, Visas &amp; 40 km Sights — <strong>Our Team Acts as Your Guide &amp; Books Everything For You.</strong>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" onClick={() => setMobileOpen(false)}>
            <div className="brand-mark">
              <Compass size={22} />
            </div>
            <div>
              <div className="brand-name">Sacred TN</div>
              <div className="brand-sub">Temple Heritage Portal</div>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <select
              aria-label="Select currency"
              className="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            >
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
              <option value="GBP">GBP £</option>
              <option value="INR">INR ₹</option>
            </select>

            <Link to="/planner" className="plan-pill" title="View your trip plan & budget estimate">
              <CalendarCheck size={16} />
              <span className="hide-mobile-text">My Plan</span>
              <span className="plan-count">{totalItemsCount}</span>
              {budget.estimatedDays > 0 && (
                <span
                  style={{
                    fontSize: 11,
                    color: '#736C67',
                    fontWeight: 600,
                    marginLeft: 2,
                  }}
                  className="hide-sm-days"
                >
                  {budget.estimatedDays}d
                </span>
              )}
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle menu"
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
              background: '#FFFFFF',
              borderTop: '1px solid #E7E3DF',
              padding: '16px 20px 22px',
              boxShadow: '0 10px 24px rgba(40,37,36,0.12)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  style={({ isActive }) => ({
                    padding: '11px 14px',
                    borderRadius: 10,
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? '#50065E' : '#282524',
                    background: isActive ? '#FDF0FF' : 'transparent',
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/planner"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary"
                style={{ marginTop: 10 }}
              >
                <CalendarCheck size={16} />
                Open Trip Planner ({budget.estimatedDays} Days)
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn btn-soft"
              >
                <PhoneCall size={16} />
                Book a Certified Temple Guide
              </Link>
            </div>
          </div>
        )}
      </header>
      <style>{`
        @media (max-width: 640px) {
          .hide-mobile-text, .hide-sm-days { display: none; }
        }
      `}</style>
    </>
  );
};
