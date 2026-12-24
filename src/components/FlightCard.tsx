import React from 'react';
import {
  Plane,
  Luggage,
  Check,
  ExternalLink,
  BadgePercent,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import type { FlightOffer } from '../types';
import { useTrip } from '../context/TripContext';

interface FlightCardProps {
  flight: FlightOffer;
  isLowestInView?: boolean;
}

export const FlightCard: React.FC<FlightCardProps> = ({ flight, isLowestInView }) => {
  const { plan, selectFlight, formatPrice } = useTrip();
  const flightServiceEnabled = plan.conciergeServices.flightBookingManaged;
  const isSelected = flightServiceEnabled && plan.selectedFlightId === flight.id;

  return (
    <article
      className="card card-interactive"
      style={{
        padding: '18px 20px',
        borderColor: isSelected ? '#A226B8' : isLowestInView ? '#7CA488' : undefined,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(160px, 1.1fr) minmax(220px, 1.8fr) minmax(170px, 1fr)',
          gap: 18,
          alignItems: 'center',
        }}
        className="flight-grid-row"
      >
        {/* Airline Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: flight.type === 'International' ? '#FDF0FF' : '#F9F5ED',
              border: `1px solid ${flight.type === 'International' ? '#DFB2E7' : '#EDDAB0'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 13,
              color: flight.type === 'International' ? '#50065E' : '#6E5729',
              flexShrink: 0,
            }}
          >
            {flight.airlineCode}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15, color: '#282524' }}>{flight.airline}</div>
            <div style={{ fontSize: 12, color: '#736C67' }}>
              {flight.flightNumber} • {flight.cabin}
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
              {isLowestInView && (
                <span className="badge badge-lowest" style={{ fontSize: 10 }}>
                  <BadgePercent size={10} /> Lowest Fare
                </span>
              )}
              <span className="badge badge-plum" style={{ fontSize: 10 }}>
                {flight.type}
              </span>
              <span
                className={`badge ${flight.dataSource === 'live-amadeus' ? 'badge-lowest' : 'badge-gold'}`}
                style={{ fontSize: 10 }}
              >
                {flight.dataSource === 'live-amadeus' ? 'Live API Fare' : 'Est. Reference'}
              </span>
            </div>
          </div>
        </div>

        {/* Route & Times */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#282524' }}>{flight.departureTime}</div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#50065E' }}>{flight.fromCode}</div>
              <div style={{ fontSize: 11.5, color: '#736C67' }}>{flight.fromCity}</div>
            </div>

            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ fontSize: 11.5, color: '#736C67', marginBottom: 4 }}>{flight.duration}</div>
              <div style={{ position: 'relative', height: 2, background: '#DFB2E7', margin: '0 8px' }}>
                <Plane
                  size={15}
                  color="#811994"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: '#FFFFFF',
                    padding: '0 3px',
                    width: 24,
                  }}
                />
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: flight.stops === 0 ? '#2D6640' : '#976D2F', marginTop: 5 }}>
                {flight.stops === 0 ? 'Non-stop' : `${flight.stops} Stop (${flight.stopCities})`}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#282524' }}>{flight.arrivalTime}</div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#50065E' }}>{flight.toCode}</div>
              <div style={{ fontSize: 11.5, color: '#736C67' }}>{flight.toCity.split(' ')[0]}</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 10,
              fontSize: 11.5,
              color: '#6E5729',
              background: '#F9F5ED',
              borderRadius: 8,
              padding: '5px 10px',
              display: 'inline-block',
            }}
          >
            {flight.nearestTempleNote}
          </div>
        </div>

        {/* Price & Action */}
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#282524', lineHeight: 1.1 }}>
              {formatPrice(flight.priceINR)}
            </div>
            <div style={{ fontSize: 11.5, color: '#736C67' }}>per traveler • one-way</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: '#55504C' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              <Luggage size={12} /> {flight.baggage.split('+')[0].trim()}
            </span>
            {flight.refundable && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, color: '#2D6640', fontWeight: 600 }}>
                <ShieldCheck size={12} /> Refundable
              </span>
            )}
          </div>

          <button
            type="button"
            className={`btn btn-sm ${isSelected ? 'btn-soft' : 'btn-primary'}`}
            disabled={!flightServiceEnabled}
            onClick={() => selectFlight(isSelected ? null : flight.id, isSelected ? null : flight)}
            style={{ width: '100%' }}
            title={
              flightServiceEnabled
                ? 'Add this flight to your concierge booking plan'
                : 'View only — enable "Book My Chosen Flight Tickets" concierge service to select'
            }
          >
            {!flightServiceEnabled ? (
              <Lock size={13} />
            ) : isSelected ? (
              <Check size={14} />
            ) : null}
            {!flightServiceEnabled
              ? 'View Only (Enable Service)'
              : isSelected
              ? 'Selected — We Book This'
              : 'Request Team to Book'}
          </button>
        </div>
      </div>

      {/* Real external fare verification strip */}
      <div
        style={{
          marginTop: 14,
          paddingTop: 12,
          borderTop: '1px solid #EDE9E5',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <span style={{ fontSize: 12, color: '#55504C' }}>
          <strong style={{ color: '#50065E' }}>Concierge Note:</strong> Pick this option and our team handles ticketing &amp; airport pickup • <strong style={{ color: '#976D2F' }}>{flight.seatsLeft} seats est.</strong>
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: '#736C67' }}>Verify fare:</span>
          {flight.bookingLinks.map((lnk) => (
            <a
              key={lnk.provider}
              href={lnk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="chip"
              style={{ height: 28, fontSize: 11, padding: '0 9px' }}
            >
              {lnk.provider}
              <ExternalLink size={10} />
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .flight-grid-row {
            grid-template-columns: 1fr !important;
          }
          .flight-grid-row > div:last-child {
            align-items: flex-start !important;
            text-align: left !important;
          }
        }
      `}</style>
    </article>
  );
};
