import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FileCheck2,
  MapPin,
  Search,
  ShieldCheck,
  Utensils,
  Trees,
  Landmark,
  Flame,
  Camera,
  Waves,
  Globe,
} from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { EXPERIENCE_CATEGORIES, EXPERIENCES, PHOTO_GALLERY } from '../data/experiences';
import { TempleCard } from '../components/TempleCard';
import { PhotoGallery } from '../components/PhotoGallery';
import {
  BestTimeByMonth,
  FamousFoodsSection,
  TravellerFAQ,
} from '../components/TravelGuideSections';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchDestination, setSearchDestination] = useState('');
  const [searchExperience, setSearchExperience] = useState('');

  const handleDiscoverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchDestination) {
      navigate(`/destinations/${searchDestination}`);
    } else if (searchExperience) {
      navigate('/experiences');
    } else {
      navigate('/destinations');
    }
  };

  const featuredExperiences = EXPERIENCES.slice(0, 6);

  return (
    <div className="animate-fade-up">
      {/* ================= FULL-WIDTH LUXURY HERO ================= */}
      <section
        style={{
          position: 'relative',
          minHeight: '84vh',
          maxHeight: 820,
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: '#0D1E18',
        }}
      >
        <img
          src="./images/hero-banner.jpg"
          alt="Golden sunrise over ancient South Indian temple architecture and reflecting tank"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.88,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(100deg, rgba(13,30,24,0.88) 0%, rgba(13,30,24,0.58) 52%, rgba(13,30,24,0.22) 100%)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '80px 28px 110px' }}>
          <div style={{ maxWidth: 700 }}>
            <span className="eyebrow eyebrow-light" style={{ marginBottom: 20 }}>
              Curated Journeys Across Southern India
            </span>

            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(38px, 5.4vw, 66px)',
                fontWeight: 500,
                lineHeight: 1.08,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                marginBottom: 22,
              }}
            >
              Discover the Extraordinary India
            </h1>

            <p
              style={{
                fontSize: 17.5,
                color: '#F1EAE0',
                lineHeight: 1.7,
                maxWidth: 580,
                marginBottom: 34,
                opacity: 0.94,
              }}
            >
              Journey through thousand-year-old granite temples, misty wildlife reserves, spice-scented culinary lanes, artisan villages, and tranquil coastal dawns — thoughtfully guided for international travellers.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <Link to="/destinations" className="btn btn-gold btn-lg">
                Explore Destinations
                <ArrowRight size={17} />
              </Link>
              <Link to="/experiences" className="btn btn-outline-light btn-lg">
                Discover Experiences
              </Link>
            </div>

            <div
              style={{
                marginTop: 40,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 24,
                fontSize: 12.5,
                color: '#E5DDD0',
                letterSpacing: '0.02em',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Globe size={15} color="#C6A46D" /> Built for International Visitors
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <ShieldCheck size={15} color="#C6A46D" /> Trusted Local Cultural Guides
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <FileCheck2 size={15} color="#C6A46D" /> Clear e-Visa &amp; Route Guidance
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DESTINATION & EXPERIENCE DISCOVERY BAR ================= */}
      <section className="container" style={{ marginTop: -50, position: 'relative', zIndex: 10 }}>
        <form
          onSubmit={handleDiscoverSubmit}
          className="card"
          style={{
            padding: '22px 26px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 16,
            alignItems: 'end',
            borderColor: '#DFCCA8',
            boxShadow: '0 18px 44px rgba(13,30,24,0.12)',
          }}
        >
          <div>
            <label className="label" htmlFor="discover-destination">Destination</label>
            <select
              id="discover-destination"
              className="select"
              value={searchDestination}
              onChange={(e) => setSearchDestination(e.target.value)}
            >
              <option value="">All Heritage Destinations</option>
              {TEMPLES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.city} — {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label" htmlFor="discover-experience">Experience Interest</label>
            <select
              id="discover-experience"
              className="select"
              value={searchExperience}
              onChange={(e) => setSearchExperience(e.target.value)}
            >
              <option value="">Any Travel Style</option>
              {EXPERIENCE_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="label" htmlFor="discover-season">Best Travel Season</label>
            <select id="discover-season" className="select" defaultValue="Oct – Mar">
              <option value="Oct – Mar">Oct – Mar (Cool &amp; Ideal)</option>
              <option value="Apr – Jun">Apr – Jun (Festival Season)</option>
              <option value="Jul – Sep">Jul – Sep (Lush Green Monsoon)</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ height: 46 }}>
            <Search size={16} />
            Start Exploring
          </button>
        </form>
      </section>

      {/* ================= FEATURED DESTINATIONS ================= */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 34,
            }}
          >
            <div>
              <span className="eyebrow">Featured Destinations</span>
              <h2 className="section-title" style={{ marginTop: 12 }}>
                Four Timeless Cities of Southern India
              </h2>
              <p className="section-subtitle" style={{ marginTop: 8 }}>
                Explore rich historical narratives, architectural wonders, annual festivals, and 24 curated regional sights within 40 km of each destination.
              </p>
            </div>
            <Link to="/destinations" className="btn btn-outline">
              All Destinations &amp; Sights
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

      {/* ================= POPULAR TRAVEL EXPERIENCES ================= */}
      <section className="section bg-sand">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 34,
            }}
          >
            <div>
              <span className="eyebrow eyebrow-gold">Signature Experiences</span>
              <h2 className="section-title" style={{ marginTop: 12 }}>
                Travel Deeper Than Sightseeing
              </h2>
              <p className="section-subtitle" style={{ marginTop: 8 }}>
                Hand-crafted cultural, culinary, wildlife, artisan, and coastal journeys paced thoughtfully for international guests.
              </p>
            </div>
            <Link to="/experiences" className="btn btn-primary">
              View All 10 Experiences
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {featuredExperiences.map((exp) => (
              <Link
                key={exp.id}
                to={`/experiences/${exp.slug}`}
                className="card card-interactive"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <div className="img-zoom-wrap" style={{ aspectRatio: '16/10' }}>
                  <img src={exp.image} alt={exp.title} loading="lazy" />
                  <span className="badge badge-gold" style={{ position: 'absolute', top: 14, left: 14 }}>
                    {exp.category}
                  </span>
                </div>
                <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: '#7B5F35', letterSpacing: '0.04em' }}>
                    {exp.region} • {exp.duration}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 500, lineHeight: 1.25, color: '#1E1D1B' }}>
                    {exp.title}
                  </h3>
                  <p style={{ fontSize: 13.5, color: '#43403B', lineHeight: 1.6 }}>
                    {exp.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SIX HIGHLIGHTS PILLARS (CULTURE, HERITAGE, WILDLIFE, FOOD, ADVENTURE, COAST) ================= */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 42px' }}>
            <span className="eyebrow">Travel Inspiration</span>
            <h2 className="section-title" style={{ marginTop: 12 }}>
              Every Facet of Southern India in One Journey
            </h2>
          </div>

          <div className="grid-3">
            {[
              { icon: Landmark, title: 'Living Heritage & Architecture', text: 'Marvel at millennium-old interlocking granite towers, painted courtyards, and ancient stone inscriptions.' },
              { icon: Flame, title: 'Spiritual Traditions & Festivals', text: 'Experience serene dusk oil-lamp ceremonies and vibrant seasonal festivals with respectful cultural context.' },
              { icon: Utensils, title: 'Culinary & Filter-Coffee Trails', text: 'Savour banana-leaf vegetarian feasts, aromatic spices, and traditional brass-tumbler degree coffee.' },
              { icon: Trees, title: 'Nature, Rivers & Sanctuaries', text: 'Pair heritage cities with Vaduvur Bird Sanctuary (22 km), Viralimalai peacock hills (35 km), and calm Kaveri riverbanks.' },
              { icon: Waves, title: 'Coastline & Scenic Escapes', text: 'Unwind beside quiet Bay of Bengal dawns, historic shore shrines, and palm-lined coastal drives.' },
              { icon: Camera, title: 'Village Life & Photography', text: 'Meet master bronze casters and silk weavers while capturing golden-hour moments without rushing.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} style={{ padding: '24px 20px', borderTop: '2px solid #DFCCA8' }}>
                  <Icon size={24} color="#1D3E33" strokeWidth={1.6} style={{ marginBottom: 14 }} />
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 500, marginBottom: 8 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 14, color: '#6C675F', lineHeight: 1.65 }}>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= EDITORIAL PHOTO GALLERY ================= */}
      <section className="section bg-sand">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 30,
            }}
          >
            <div>
              <span className="eyebrow eyebrow-gold">Editorial Visual Journal</span>
              <h2 className="section-title" style={{ marginTop: 12 }}>
                Moments From Across Tamil Nadu
              </h2>
              <p className="section-subtitle" style={{ marginTop: 6 }}>
                Click any photograph to open the full-screen gallery viewer. All imagery is licensed and watermark-free.
              </p>
            </div>
          </div>

          <PhotoGallery items={PHOTO_GALLERY} />
        </div>
      </section>

      {/* ================= WHY INTERNATIONAL TRAVELLERS TRUST US ================= */}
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
            <div className="img-zoom-wrap" style={{ minHeight: 380 }}>
              <img
                src="./images/artisan-workshop.jpg"
                alt="Traditional Tamil Nadu brass lamps and handloom silk in sunlit artisan studio"
                loading="lazy"
              />
            </div>

            <div style={{ padding: '48px 42px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>
              <span className="eyebrow">Thoughtful Travel Assistance</span>
              <h2 className="section-title" style={{ fontSize: 34 }}>
                Travel With Calm, Clarity &amp; Local Expertise
              </h2>
              <p style={{ fontSize: 15, color: '#43403B', lineHeight: 1.78 }}>
                Exploring India for the first time should feel inspiring and effortless. Our platform brings together authentic destination storytelling, step-by-step India e-Visa guidance, interactive Google Maps routes, international flight discovery, and an honest itinerary estimator — supported by English-speaking local travel specialists who respond personally to every enquiry.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 6 }}>
                <Link to="/about" className="btn btn-primary">
                  <Compass size={16} /> Our Philosophy
                </Link>
                <Link to="/visa" className="btn btn-outline">
                  <FileCheck2 size={16} /> India e-Visa Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BEST TIME BY MONTH ================= */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 26 }}>
            <div>
              <span className="eyebrow">Seasonal Planning</span>
              <h2 className="section-title" style={{ marginTop: 12 }}>
                Best Time to Visit — Month by Month
              </h2>
              <p className="section-subtitle" style={{ marginTop: 6 }}>
                Tap any month to view typical weather, comfort level, and signature festivals across Tamil Nadu.
              </p>
            </div>
            <Link to="/guide" className="btn btn-outline">
              Full Travel Guide <ArrowRight size={15} />
            </Link>
          </div>
          <BestTimeByMonth />
        </div>
      </section>

      {/* ================= FAMOUS REGIONAL FOODS ================= */}
      <section className="section bg-sand">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
            <div>
              <span className="eyebrow eyebrow-gold">Taste Southern India</span>
              <h2 className="section-title" style={{ marginTop: 12 }}>
                Famous Foods to Try in Every City
              </h2>
              <p className="section-subtitle" style={{ marginTop: 6 }}>
                Switch between cities to explore iconic local dishes, spice levels, and dietary notes for international visitors.
              </p>
            </div>
          </div>
          <FamousFoodsSection showTabs />
        </div>
      </section>

      {/* ================= FOREIGN-TRAVELLER FAQ ================= */}
      <section className="section">
        <div className="container" style={{ maxWidth: 980 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
            <div>
              <span className="eyebrow">Good to Know Before You Go</span>
              <h2 className="section-title" style={{ marginTop: 12 }}>
                Foreign-Traveller Essentials &amp; FAQ
              </h2>
            </div>
            <Link to="/guide" className="btn btn-outline btn-sm">
              See All FAQs <ArrowRight size={14} />
            </Link>
          </div>
          <TravellerFAQ compact />
        </div>
      </section>

      {/* ================= TRAVEL ENQUIRY CALL TO ACTION ================= */}
      <section className="container">
        <div
          className="bg-forest"
          style={{
            borderRadius: 20,
            padding: '54px 42px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 28,
            border: '1px solid rgba(198,164,109,0.28)',
          }}
        >
          <div style={{ maxWidth: 620 }}>
            <span className="eyebrow eyebrow-light" style={{ marginBottom: 12 }}>
              Begin Your Journey
            </span>
            <h2 className="section-title section-title-light" style={{ fontSize: 'clamp(28px, 3vw, 38px)' }}>
              Ready to Design Your South India Itinerary?
            </h2>
            <p style={{ fontSize: 15.5, color: '#D6CEC1', marginTop: 10, lineHeight: 1.68 }}>
              Tell us your travel period, interests, and group size. Our team will follow up personally with route advice, cultural insights, and guided touring assistance.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/contact" className="btn btn-gold btn-lg">
              Send Travel Enquiry
              <ArrowRight size={17} />
            </Link>
            <Link to="/planner" className="btn btn-outline-light btn-lg">
              <MapPin size={16} />
              Plan Itinerary
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
