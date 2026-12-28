import React, { useState } from 'react';
import { Calendar, ChevronDown, Coffee, ShieldCheck, Sun, CloudRain, Sparkles } from 'lucide-react';
import { FAMOUS_FOODS, MONTH_GUIDE, TRAVELLER_FAQS } from '../data/travelGuide';
import { TEMPLES } from '../data/temples';
import type { TempleId } from '../types';

export const BestTimeByMonth: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(11); // Default December (ideal)
  const active = MONTH_GUIDE[selectedIdx];

  const seasonStyle = (season: string) => {
    if (season === 'Ideal') {
      return { bg: '#EDF2EF', border: '#295244', badgeBg: '#142C24', badgeColor: '#DFCCA8', icon: Sparkles };
    }
    if (season === 'Monsoon') {
      return { bg: '#F1EAE0', border: '#997743', badgeBg: '#7B5F35', badgeColor: '#FFFFFF', icon: CloudRain };
    }
    return { bg: '#FAF2E3', border: '#C6A46D', badgeBg: '#B08D57', badgeColor: '#FFFFFF', icon: Sun };
  };

  const activeStyle = seasonStyle(active.season);

  return (
    <div>
      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 18, fontSize: 12.5, fontWeight: 600 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#142C24' }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: '#142C24' }} /> Ideal &amp; Cool (Nov–Mar)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#7B5F35' }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: '#C6A46D' }} /> Warm Sunny (Apr–Aug)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#5E4826' }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: '#7B5F35' }} /> Lush Green Monsoon (Sep–Oct)
        </span>
      </div>

      {/* 12-Month Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(84px, 1fr))',
          gap: 8,
          marginBottom: 18,
        }}
      >
        {MONTH_GUIDE.map((m, idx) => {
          const st = seasonStyle(m.season);
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={m.month}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{
                padding: '12px 8px',
                borderRadius: 10,
                background: isSelected ? st.badgeBg : st.bg,
                color: isSelected ? '#FFFFFF' : '#1E1D1B',
                border: `1.5px solid ${isSelected ? st.badgeBg : '#E5DDD0'}`,
                textAlign: 'center',
                transition: 'all 160ms ease',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 13 }}>{m.short}</div>
              <div style={{ fontSize: 10.5, opacity: isSelected ? 0.9 : 0.72, marginTop: 2 }}>
                {m.tempC.split('–')[1]}
              </div>
              <div style={{ fontSize: 9.5, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 3, opacity: 0.85 }}>
                {m.season}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Month Detail Panel */}
      <div
        className="card"
        style={{
          padding: '22px 26px',
          background: activeStyle.bg,
          borderColor: activeStyle.border,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
            <Calendar size={16} color="#142C24" />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 23, fontWeight: 500, color: '#142C24' }}>
              {active.month}
            </h3>
            <span
              className="badge"
              style={{ background: activeStyle.badgeBg, color: activeStyle.badgeColor }}
            >
              {active.season} Season
            </span>
            <span className="badge badge-gold">
              {active.tempC} ({active.tempF})
            </span>
          </div>
          <p style={{ fontSize: 14.5, color: '#43403B', lineHeight: 1.65 }}>
            {active.summary}
          </p>
        </div>

        {active.festival && (
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #DFCCA8',
              borderRadius: 10,
              padding: '12px 16px',
              minWidth: 220,
            }}
          >
            <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7B5F35' }}>
              Key Cultural Highlight
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#142C24', marginTop: 3 }}>
              {active.festival}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const FamousFoodsSection: React.FC<{ cityId?: TempleId; showTabs?: boolean }> = ({
  cityId,
  showTabs = false,
}) => {
  const [activeCity, setActiveCity] = useState<'all' | TempleId>(cityId ?? 'kumbakonam');
  const displayCity = cityId ?? activeCity;
  const foods =
    displayCity === 'all'
      ? FAMOUS_FOODS
      : FAMOUS_FOODS.filter((f) => f.cityId === displayCity);

  return (
    <div>
      {showTabs && !cityId && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {TEMPLES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`chip ${activeCity === t.id ? 'active' : ''}`}
              onClick={() => setActiveCity(t.id)}
            >
              <Coffee size={13} />
              {t.city.split(' ')[0]}
            </button>
          ))}
          <button
            type="button"
            className={`chip ${activeCity === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCity('all')}
          >
            All 4 Cities ({FAMOUS_FOODS.length})
          </button>
        </div>
      )}

      <div className="grid-4">
        {foods.map((food) => {
          const cityName = TEMPLES.find((t) => t.id === food.cityId)?.city.split(' ')[0] ?? food.cityId;
          return (
            <article
              key={`${food.cityId}-${food.name}`}
              className="card card-interactive"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div className="img-zoom-wrap" style={{ aspectRatio: '16/10' }}>
                <img src={food.image} alt={food.name} loading="lazy" />
                <span className="badge badge-gold" style={{ position: 'absolute', top: 10, left: 10 }}>
                  {food.dietary}
                </span>
              </div>
              <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 7, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7B5F35' }}>
                  <span>{cityName}</span>
                  <span style={{ color: '#1F5138' }}>Spice: {food.spice}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 18.5, fontWeight: 500, color: '#1E1D1B', lineHeight: 1.28 }}>
                  {food.name}
                </h3>
                <p style={{ fontSize: 13.2, color: '#43403B', lineHeight: 1.56 }}>
                  {food.description}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: 8, fontSize: 11.5, color: '#6C675F', fontWeight: 600 }}>
                  Best enjoyed: {food.bestTime}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export const TravellerFAQ: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [openId, setOpenId] = useState<string | null>(TRAVELLER_FAQS[0].id);
  const [category, setCategory] = useState<string>('All');
  const categories = ['All', 'Planning', 'Safety & Health', 'Culture & Dress', 'Logistics'];

  const list = compact
    ? TRAVELLER_FAQS.slice(0, 5)
    : category === 'All'
    ? TRAVELLER_FAQS
    : TRAVELLER_FAQS.filter((q) => q.category === category);

  return (
    <div>
      {!compact && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${category === c ? 'active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {list.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="card"
              style={{
                overflow: 'hidden',
                borderColor: isOpen ? '#1D3E33' : '#E5DDD0',
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '18px 22px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                  background: isOpen ? '#EDF2EF' : '#FFFFFF',
                }}
              >
                <div>
                  <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7B5F35', display: 'block', marginBottom: 2 }}>
                    {item.category}
                  </span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 500, color: '#1E1D1B' }}>
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  size={19}
                  color="#142C24"
                  style={{
                    flexShrink: 0,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 200ms ease',
                  }}
                />
              </button>
              {isOpen && (
                <div style={{ padding: '16px 22px 20px', fontSize: 14.5, color: '#43403B', lineHeight: 1.72, background: '#FFFFFF' }}>
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, color: '#1F5138', fontWeight: 500 }}>
        <ShieldCheck size={15} /> Written specifically for first-time international visitors exploring southern India.
      </div>
    </div>
  );
};
