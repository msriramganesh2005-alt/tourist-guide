import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Compass,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { EXPERIENCES, getExperienceBySlug } from '../data/experiences';
import { useTrip } from '../context/TripContext';

export const ExperienceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const exp = getExperienceBySlug(slug) ?? EXPERIENCES[0];
  const { plan, toggleExperience } = useTrip();
  const saved = plan.experienceIds.includes(exp.id);

  const related = EXPERIENCES.filter((e) => e.id !== exp.id).slice(0, 3);

  return (
    <div className="animate-fade-up">
      {/* Full-bleed Hero */}
      <section
        style={{
          position: 'relative',
          minHeight: 460,
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
          background: '#0D1E18',
        }}
      >
        <img
          src={exp.image}
          alt={exp.title}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(13,30,24,0.22) 0%, rgba(13,30,24,0.88) 100%)',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '48px 28px 42px', color: '#FFFFFF' }}>
          <Link
            to="/experiences"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#DFCCA8', marginBottom: 16 }}
          >
            <ArrowLeft size={15} /> Back to All Experiences
          </Link>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            <span className="badge badge-gold">{exp.category}</span>
            <span className="badge badge-license">{exp.region}</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(30px, 4.2vw, 50px)', fontWeight: 500, lineHeight: 1.14, maxWidth: 820 }}>
            {exp.title}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 18, fontSize: 13.5, color: '#EFE8DD' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Clock size={15} color="#C6A46D" /> {exp.duration}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={15} color="#C6A46D" /> Best: {exp.bestSeason}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Compass size={15} color="#C6A46D" /> Pace: {exp.difficulty}
            </span>
          </div>
        </div>
      </section>

      <div className="container section">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.7fr) minmax(290px, 1fr)',
            gap: 32,
            alignItems: 'start',
          }}
          className="exp-detail-grid"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <section className="card" style={{ padding: '32px 34px' }}>
              <span className="eyebrow">The Experience</span>
              <h2 className="section-title" style={{ fontSize: 28, marginTop: 10, marginBottom: 14 }}>
                What Makes This Journey Memorable
              </h2>
              {exp.story.map((p) => (
                <p key={p} style={{ fontSize: 15.5, color: '#43403B', lineHeight: 1.78, marginBottom: 14 }}>
                  {p}
                </p>
              ))}
            </section>

            {/* Gallery Strip */}
            <div className="grid-3">
              {exp.gallery.map((img, i) => (
                <div key={`${img}-${i}`} className="img-zoom-wrap" style={{ aspectRatio: '4/3', borderRadius: 12, border: '1px solid #E5DDD0' }}>
                  <img src={img} alt={`${exp.title} view ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>

            <section className="card" style={{ padding: '28px 32px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500, marginBottom: 16 }}>
                Highlights &amp; Cultural Notes
              </h3>
              <div className="grid-2">
                <div>
                  <div className="label" style={{ color: '#142C24', marginBottom: 10 }}>Experience Highlights</div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {exp.highlights.map((h) => (
                      <li key={h} style={{ display: 'flex', gap: 9, fontSize: 14, color: '#43403B' }}>
                        <Check size={16} color="#1F5138" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="label" style={{ color: '#7B5F35', marginBottom: 10 }}>Respectful Etiquette Tips</div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {exp.etiquetteTips.map((t) => (
                      <li key={t} style={{ display: 'flex', gap: 9, fontSize: 14, color: '#43403B' }}>
                        <ShieldCheck size={16} color="#997743" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <aside style={{ position: 'sticky', top: 100, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card" style={{ padding: 26, borderTop: '3px solid #142C24' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, marginBottom: 8 }}>
                Include in Your Custom Journey
              </h3>
              <p style={{ fontSize: 13.5, color: '#6C675F', lineHeight: 1.6, marginBottom: 16 }}>
                Shortlist this experience or send a direct enquiry. Our local team arranges guiding, private transfers, and practical planning.
              </p>

              <div style={{ background: '#F6F1E9', borderRadius: 10, padding: 14, marginBottom: 18 }}>
                <div className="label" style={{ marginBottom: 8 }}>Assistance Included Upon Enquiry</div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13, color: '#43403B' }}>
                  {exp.includedInEnquiry.map((inc) => (
                    <li key={inc} style={{ display: 'flex', gap: 8 }}>
                      <Check size={14} color="#1F5138" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link to="/contact" state={{ experience: exp.title }} className="btn btn-primary" style={{ width: '100%' }}>
                  Enquire About This Experience
                  <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  className={`btn ${saved ? 'btn-soft' : 'btn-outline'}`}
                  onClick={() => toggleExperience(exp.id, exp.title)}
                  style={{ width: '100%' }}
                >
                  {saved ? <Check size={15} /> : <Plus size={15} />}
                  {saved ? 'Saved in My Trip Shortlist' : 'Shortlist This Experience'}
                </button>
                {exp.relatedTempleId && (
                  <Link to={`/destinations/${exp.relatedTempleId}`} className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                    Explore Related Destination
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Related Experiences */}
        <section style={{ marginTop: 68 }}>
          <h2 className="section-title" style={{ fontSize: 28, marginBottom: 22 }}>
            More Experiences You May Enjoy
          </h2>
          <div className="grid-3">
            {related.map((r) => (
              <Link
                key={r.id}
                to={`/experiences/${r.slug}`}
                className="card card-interactive"
                style={{ overflow: 'hidden', display: 'block' }}
              >
                <div className="img-zoom-wrap" style={{ aspectRatio: '16/10' }}>
                  <img src={r.image} alt={r.title} loading="lazy" />
                </div>
                <div style={{ padding: 18 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7B5F35' }}>
                    {r.category}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 500, marginTop: 4 }}>
                    {r.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .exp-detail-grid { grid-template-columns: 1fr !important; }
          .exp-detail-grid aside { position: static !important; }
        }
      `}</style>
    </div>
  );
};
