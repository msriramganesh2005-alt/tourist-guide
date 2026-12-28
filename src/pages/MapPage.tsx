import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Navigation, Route } from 'lucide-react';
import { TEMPLES, getInterCityDistanceKm } from '../data/temples';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
} from '../services/travelApi';
import type { TempleId } from '../types';

export const MapPage: React.FC = () => {
  const [selectedTempleId, setSelectedTempleId] = useState<TempleId>('tiruvannamalai');
  const [focusedSpot, setFocusedSpot] = useState<{ lat: number; lng: number; name: string } | null>(null);

  const temple = TEMPLES.find((t) => t.id === selectedTempleId) ?? TEMPLES[0];
  const mapTarget = focusedSpot ?? {
    lat: temple.coordinates.lat,
    lng: temple.coordinates.lng,
    name: temple.name,
  };

  const fullCircuitOrder: TempleId[] = ['tiruvannamalai', 'kumbakonam', 'thanjavur', 'trichy'];
  const circuitCoords = fullCircuitOrder.map((id) => TEMPLES.find((t) => t.id === id)!.coordinates);
  const fullCircuitUrl = buildGoogleMapsDirectionsUrl(circuitCoords);

  return (
    <div className="container animate-fade-up" style={{ paddingTop: 26, paddingBottom: 32 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>Google Maps &amp; Route Circuit</span>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 22,
        }}
      >
        <div>
          <span className="eyebrow">Live Google Maps Facility</span>
          <h1 className="section-title" style={{ marginTop: 10 }}>
            Interactive Temple Map &amp; 40 km Circuit Directions
          </h1>
          <p className="section-subtitle" style={{ marginTop: 6 }}>
            Preview every sacred temple and its nearby 40 km tourist attractions right inside Google Maps, or launch full turn-by-turn navigation for the entire 4-temple circuit.
          </p>
        </div>

        <a
          href={fullCircuitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <Route size={16} /> Launch Full 4-Temple Route in Google Maps
          <ExternalLink size={14} />
        </a>
      </div>

      {/* Temple Selector Tabs */}
      <div className="tab-bar" style={{ marginBottom: 20 }}>
        {TEMPLES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab-btn ${selectedTempleId === t.id ? 'active' : ''}`}
            onClick={() => {
              setSelectedTempleId(t.id);
              setFocusedSpot(null);
            }}
          >
            {t.city.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Map + Nearby clickable pin list */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.8fr) minmax(290px, 1fr)',
          gap: 22,
          alignItems: 'start',
        }}
        className="map-layout"
      >
        <div className="card" style={{ overflow: 'hidden' }}>
          <div
            style={{
              padding: '14px 18px',
              borderBottom: '1px solid #EDE9E5',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div>
              <div style={{ fontSize: 11.5, color: '#1D3E33', fontWeight: 600 }}>Currently Viewing on Google Maps</div>
              <strong style={{ fontSize: 16 }}>{mapTarget.name}</strong>
            </div>
            <a
              href={buildGoogleMapsSearchUrl(mapTarget.lat, mapTarget.lng, mapTarget.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-soft"
            >
              <Navigation size={14} /> Open Full Map
              <ExternalLink size={12} />
            </a>
          </div>
          <iframe
            key={`${mapTarget.lat}-${mapTarget.lng}`}
            title={`Google Maps - ${mapTarget.name}`}
            src={buildGoogleMapsEmbedUrl(mapTarget.lat, mapTarget.lng, focusedSpot ? 14 : 13)}
            style={{ width: '100%', height: 500, border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Clickable locations within 40 km */}
        <aside className="card" style={{ padding: 18 }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 600, marginBottom: 12 }}>
            {temple.city.split(' ')[0]} Pins (40 km Radius)
          </h3>

          <button
            type="button"
            onClick={() => setFocusedSpot(null)}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: 12,
              borderRadius: 12,
              marginBottom: 10,
              background: !focusedSpot ? '#EDF2EF' : '#FAF7F2',
              border: `1px solid ${!focusedSpot ? '#1D3E33' : '#E5DDD0'}`,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: '#142C24' }}>MAIN DESTINATION</div>
            <div style={{ fontWeight: 600, fontSize: 14.5 }}>{temple.name}</div>
            <div style={{ fontSize: 11.5, color: '#736C67' }}>
              Airport: {temple.nearestAirport.code} ({temple.nearestAirport.distanceKm} km)
            </div>
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {temple.nearbySpots.map((spot) => {
              const active = focusedSpot?.name === spot.name;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() =>
                    setFocusedSpot({ lat: spot.coordinates.lat, lng: spot.coordinates.lng, name: spot.name })
                  }
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: active ? '#EDF2EF' : '#FFFFFF',
                    border: `1px solid ${active ? '#1D3E33' : '#E5DDD0'}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5, color: '#282524' }}>{spot.name}</div>
                    <div style={{ fontSize: 11.5, color: '#736C67' }}>
                      {spot.category} • {spot.driveMinutes} min drive
                    </div>
                  </div>
                  <span className="badge badge-gold" style={{ flexShrink: 0 }}>
                    {spot.distanceKm} km
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Inter-city Distance Matrix */}
      <section className="card" style={{ padding: 24, marginTop: 28 }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
          <MapPin size={19} color="#1D3E33" /> Road Distance Matrix Between the 4 Destinations
        </h2>
        <p style={{ fontSize: 13, color: '#736C67', marginBottom: 14 }}>
          Approximate highway driving distances — Kumbakonam &amp; Thanjavur are only 40 km apart, making them an effortless pairing!
        </p>

        <div className="table-wrap">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
            <thead>
              <tr style={{ background: '#FBF8F5', borderBottom: '2px solid #E7E3DF' }}>
                <th style={{ padding: '10px 12px', textAlign: 'left' }}>From / To</th>
                {TEMPLES.map((t) => (
                  <th key={t.id} style={{ padding: '10px 12px', textAlign: 'center' }}>
                    {t.city.split(' ')[0]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TEMPLES.map((row) => (
                <tr key={row.id} style={{ borderBottom: '1px solid #EDE9E5' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 600, color: '#142C24' }}>
                    {row.city.split(' ')[0]}
                  </td>
                  {TEMPLES.map((col) => {
                    const km = getInterCityDistanceKm(row.id, col.id);
                    return (
                      <td
                        key={col.id}
                        style={{
                          padding: '10px 12px',
                          textAlign: 'center',
                          color: km === 0 ? '#968F8A' : '#282524',
                          fontWeight: km > 0 && km <= 60 ? 700 : 400,
                          background: km > 0 && km <= 60 ? '#EEF6F0' : undefined,
                        }}
                      >
                        {km === 0 ? '—' : `${km} km`}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .map-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
