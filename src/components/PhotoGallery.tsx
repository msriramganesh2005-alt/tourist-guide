import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, MapPin } from 'lucide-react';
import type { GalleryItem } from '../types';

export const PhotoGallery: React.FC<{ items: GalleryItem[] }> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`img-zoom-wrap ${item.featured ? 'gallery-span-2' : ''}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`View photo: ${item.title}`}
            style={{
              borderRadius: 12,
              border: '1px solid #E5DDD0',
              textAlign: 'left',
              padding: 0,
              cursor: 'zoom-in',
            }}
          >
            <img src={item.image} alt={`${item.title} — ${item.location}`} loading="lazy" />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(13,30,24,0) 40%, rgba(13,30,24,0.78) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: item.featured ? 24 : 14,
                color: '#FFFFFF',
              }}
            >
              <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#DFCCA8' }}>
                {item.category}
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: item.featured ? 24 : 16, fontWeight: 500, lineHeight: 1.25 }}>
                {item.title}
              </span>
              <span style={{ fontSize: 11.5, opacity: 0.88, display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <MapPin size={11} /> {item.location}
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setActiveIndex(null)}
            style={{
              position: 'absolute',
              top: 24,
              right: 24,
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.14)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={22} />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + items.length) % items.length);
            }}
            style={{
              position: 'absolute',
              left: 20,
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.14)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={24} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 1020, width: '100%', textAlign: 'center', color: '#FAF7F2' }}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              style={{
                width: '100%',
                maxHeight: '72vh',
                objectFit: 'contain',
                borderRadius: 12,
                boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
              }}
            />
            <div style={{ marginTop: 18 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C6A46D' }}>
                {activeItem.category} • {activeItem.location}
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 500, marginTop: 4 }}>
                {activeItem.title}
              </h3>
              <p style={{ fontSize: 14, color: '#DBD3C6', maxWidth: 620, margin: '6px auto 0' }}>
                {activeItem.caption}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % items.length);
            }}
            style={{
              position: 'absolute',
              right: 20,
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.14)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </>
  );
};
