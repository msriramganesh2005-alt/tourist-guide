import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileCheck2, MapPin, Plane, CalendarCheck } from 'lucide-react';
import {
  BestTimeByMonth,
  FamousFoodsSection,
  TravellerFAQ,
} from '../components/TravelGuideSections';

export const GuidePage: React.FC = () => {
  return (
    <div className="animate-fade-up">
      <section
        style={{
          background: 'linear-gradient(180deg, #F1EAE0 0%, #FAF7F2 100%)',
          borderBottom: '1px solid #E5DDD0',
          padding: '58px 0 46px',
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>International Travel Guide</span>
          </div>
          <span className="eyebrow">Essential Guide for Foreign Visitors</span>
          <h1 className="section-title" style={{ marginTop: 12, maxWidth: 820 }}>
            Weather by Month, Famous Local Foods &amp; Essential FAQs
          </h1>
          <p className="section-subtitle" style={{ marginTop: 10 }}>
            Everything a first-time international traveller needs to know before visiting Tiruvannamalai, Thanjavur, Trichy, and Kumbakonam — in clear, practical English.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
            <Link to="/visa" className="btn btn-primary btn-sm">
              <FileCheck2 size={14} /> India e-Visa Guide
            </Link>
            <Link to="/flights" className="btn btn-outline btn-sm">
              <Plane size={14} /> Flight Discovery
            </Link>
            <Link to="/map" className="btn btn-outline btn-sm">
              <MapPin size={14} /> Interactive Route Map
            </Link>
            <Link to="/planner" className="btn btn-outline btn-sm">
              <CalendarCheck size={14} /> Itinerary Estimator
            </Link>
          </div>
        </div>
      </section>

      {/* Best Time By Month */}
      <section className="section">
        <div className="container">
          <span className="eyebrow eyebrow-gold">Best Time to Visit</span>
          <h2 className="section-title" style={{ marginTop: 10, marginBottom: 8 }}>
            Month-by-Month Weather &amp; Festival Guide
          </h2>
          <p className="section-subtitle" style={{ marginBottom: 26 }}>
            Click any month below to preview typical temperatures, crowd levels, and major cultural festivals.
          </p>
          <BestTimeByMonth />
        </div>
      </section>

      {/* Famous Foods by City */}
      <section className="section bg-sand">
        <div className="container">
          <span className="eyebrow">Culinary Heritage</span>
          <h2 className="section-title" style={{ marginTop: 10, marginBottom: 8 }}>
            Famous Regional Foods to Try in Each City
          </h2>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            Every town across southern India boasts its own beloved recipes — mild spice levels and vegetarian dishes make Tamil Nadu especially welcoming for overseas palates.
          </p>
          <FamousFoodsSection showTabs />
        </div>
      </section>

      {/* Foreign-Traveller FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 960 }}>
          <span className="eyebrow eyebrow-gold">Practical Answers</span>
          <h2 className="section-title" style={{ marginTop: 10, marginBottom: 8 }}>
            Frequently Asked Questions for Foreign Travellers
          </h2>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            Honest guidance on water safety, temple dress codes, tipping, power plugs, SIM cards, and walking pace.
          </p>
          <TravellerFAQ />

          <div
            className="bg-forest"
            style={{
              marginTop: 52,
              borderRadius: 16,
              padding: '36px 32px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 500, color: '#FFFFFF' }}>
                Have a Specific Question About Your Trip?
              </h3>
              <p style={{ fontSize: 14.5, color: '#D6CEC1', marginTop: 4 }}>
                Ask our local travel desk directly via WhatsApp or the enquiry form.
              </p>
            </div>
            <Link to="/contact" className="btn btn-gold">
              Contact Travel Desk <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
