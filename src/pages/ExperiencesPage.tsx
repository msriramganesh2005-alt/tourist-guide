import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, Plus, Calendar } from 'lucide-react';
import { EXPERIENCE_CATEGORIES, EXPERIENCES } from '../data/experiences';
import { useTrip } from '../context/TripContext';

export const ExperiencesPage: React.FC = () => {
  const { plan, toggleExperience } = useTrip();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? EXPERIENCES
      : EXPERIENCES.filter((e) => e.category === selectedCategory);

  return (
    <div className="animate-fade-up">
      {/* Editorial Header Band */}
      <section
        style={{
          background: 'linear-gradient(180deg, #F1EAE0 0%, #FAF7F2 100%)',
          borderBottom: '1px solid #E5DDD0',
          padding: '56px 0 44px',
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Travel Experiences</span>
          </div>
          <span className="eyebrow">Curated for International Travellers</span>
          <h1 className="section-title" style={{ marginTop: 12, maxWidth: 780 }}>
            Authentic Indian Experiences, Unhurried &amp; Deeply Personal
          </h1>
          <p className="section-subtitle" style={{ marginTop: 12 }}>
            From thousand-year-old granite architecture and twilight lamp rituals to banana-leaf culinary walks, village bronze workshops, nearby bird &amp; peacock sanctuaries, and serene coastal dawns.
          </p>
        </div>
      </section>

      <div className="container section">
        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 34 }}>
          <button
            type="button"
            className={`chip ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            All Experiences ({EXPERIENCES.length})
          </button>
          {EXPERIENCE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Experience Cards Grid */}
        <div className="grid-3">
          {filtered.map((exp) => {
            const saved = plan.experienceIds.includes(exp.id);
            return (
              <article
                key={exp.id}
                className="card card-interactive"
                style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
              >
                <Link
                  to={`/experiences/${exp.slug}`}
                  className="img-zoom-wrap"
                  style={{ display: 'block', aspectRatio: '16/10' }}
                >
                  <img src={exp.image} alt={exp.title} loading="lazy" />
                  <span className="badge badge-gold" style={{ position: 'absolute', top: 14, left: 14 }}>
                    {exp.category}
                  </span>
                </Link>

                <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#7B5F35', letterSpacing: '0.03em' }}>
                    {exp.region}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, lineHeight: 1.25 }}>
                    <Link to={`/experiences/${exp.slug}`}>{exp.title}</Link>
                  </h2>
                  <p style={{ fontSize: 13.8, color: '#43403B', lineHeight: 1.62 }}>
                    {exp.shortDescription}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12, color: '#6C675F', marginTop: 4 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={13} color="#1D3E33" /> {exp.duration}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={13} color="#997743" /> {exp.bestSeason}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 12 }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${saved ? 'btn-soft' : 'btn-outline'}`}
                      onClick={() => toggleExperience(exp.id, exp.title)}
                      style={{ flex: 1 }}
                    >
                      {saved ? <Check size={14} /> : <Plus size={14} />}
                      {saved ? 'Saved' : 'Shortlist'}
                    </button>
                    <Link to={`/experiences/${exp.slug}`} className="btn btn-primary btn-sm" style={{ flex: 1.2 }}>
                      View Details
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Enquiry Banner */}
        <div
          className="bg-forest"
          style={{
            marginTop: 64,
            borderRadius: 16,
            padding: '44px 36px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 620 }}>
            <span className="eyebrow eyebrow-light">Tailored Private Journeys</span>
            <h2 className="section-title section-title-light" style={{ fontSize: 32, marginTop: 10 }}>
              Combine Multiple Experiences Into One Seamless Trip
            </h2>
            <p style={{ fontSize: 15, color: '#D6CEC1', marginTop: 8 }}>
              Share your interests, pace, and travel dates — our travel desk designs a calm, meaningful itinerary around you.
            </p>
          </div>
          <Link to="/contact" className="btn btn-gold btn-lg">
            Enquire Now
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};
