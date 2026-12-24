import React, { useState } from 'react';
import {
  MapPin,
  Star,
  ExternalLink,
  Check,
  ChevronDown,
  ChevronUp,
  BadgePercent,
  Navigation,
  Lock,
} from 'lucide-react';
import type { Hotel } from '../types';
import { useTrip } from '../context/TripContext';
import { buildGoogleMapsSearchUrl } from '../services/travelApi';

interface HotelCardProps {
  hotel: Hotel;
  isLowestInView?: boolean;
}

export const HotelCard: React.FC<HotelCardProps> = ({ hotel, isLowestInView }) => {
  const { plan, selectHotelForCity, formatPrice } = useTrip();
  const [expandedOffers, setExpandedOffers] = useState(false);

  const hotelServiceEnabled = plan.conciergeServices.hotelBookingManaged;
  const isSelected = hotelServiceEnabled && plan.selectedHotelIdsByCity[hotel.cityId] === hotel.id;
  const discountPct = Math.round(
    ((hotel.originalPriceINR - hotel.lowestPriceINR) / hotel.originalPriceINR) * 100
  );
  const bestOffer = hotel.providerOffers[0];

  return (
    <article
      className="card card-interactive"
      style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        borderColor: isSelected ? '#A226B8' : isLowestInView ? '#7CA488' : undefined,
      }}
    >
      <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
        <img
          src={hotel.image}
          alt={hotel.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            display: 'flex',
            gap: 6,
            flexWrap: 'wrap',
          }}
        >
          {isLowestInView && (
            <span className="badge badge-lowest">
              <BadgePercent size={12} /> Lowest Price
            </span>
          )}
          <span className="badge" style={{ background: 'rgba(255,255,255,0.92)', color: '#282524' }}>
            {hotel.tier}
          </span>
        </div>
        {discountPct > 0 && (
          <span
            className="badge badge-gold"
            style={{ position: 'absolute', bottom: 12, left: 12 }}
          >
            Save {discountPct}% vs rack rate
          </span>
        )}
        <span
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            background: '#2D6640',
            color: '#FFFFFF',
            fontWeight: 700,
            fontSize: 12,
            padding: '4px 9px',
            borderRadius: 8,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Star size={11} fill="#FFE34D" color="#FFE34D" />
          {hotel.guestRating.toFixed(1)}
        </span>
      </div>

      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: '#811994', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {hotel.cityName} • {hotel.stars}★ Stay
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 600, color: '#282524', lineHeight: 1.25, marginTop: 2 }}>
              {hotel.name}
            </h3>
          </div>
          <a
            href={buildGoogleMapsSearchUrl(hotel.coordinates.lat, hotel.coordinates.lng, hotel.name)}
            target="_blank"
            rel="noopener noreferrer"
            title="View on Google Maps"
            style={{
              padding: 7,
              borderRadius: 8,
              border: '1px solid #E7E3DF',
              color: '#50065E',
              flexShrink: 0,
            }}
          >
            <Navigation size={14} />
          </a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: '#736C67' }}>
          <MapPin size={13} color="#A226B8" />
          <span>{hotel.distanceToTempleKm} km from main temple • {hotel.reviewCount.toLocaleString()} reviews</span>
        </div>

        <p style={{ fontSize: 13, color: '#55504C', lineHeight: 1.5 }}>
          {hotel.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {hotel.amenities.slice(0, 4).map((am) => (
            <span
              key={am}
              style={{
                fontSize: 11,
                background: '#F6F2EE',
                color: '#55504C',
                padding: '3px 9px',
                borderRadius: 999,
              }}
            >
              {am}
            </span>
          ))}
        </div>

        {/* Lowest Price Display */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 10,
            borderTop: '1px solid #EDE9E5',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: '#2D6640', fontWeight: 600 }}>
              Est. lowest rate ({bestOffer.provider})
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontSize: 22, fontWeight: 700, color: '#282524' }}>
                {formatPrice(hotel.lowestPriceINR)}
              </span>
              <span style={{ fontSize: 12.5, color: '#968F8A', textDecoration: 'line-through' }}>
                {formatPrice(hotel.originalPriceINR)}
              </span>
            </div>
            <div style={{ fontSize: 11, color: '#736C67' }}>per night • {hotel.roomType}</div>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${isSelected ? 'btn-soft' : 'btn-primary'}`}
            disabled={!hotelServiceEnabled}
            onClick={() => selectHotelForCity(hotel.cityId, hotel.id)}
            title={
              hotelServiceEnabled
                ? 'Add this hotel to your concierge booking plan'
                : 'View only — enable "Book My Chosen Hotels" concierge service to select'
            }
          >
            {!hotelServiceEnabled ? (
              <Lock size={13} />
            ) : isSelected ? (
              <Check size={14} />
            ) : null}
            {!hotelServiceEnabled ? 'View Only' : isSelected ? 'We Will Book' : 'Book With Us'}
          </button>
        </div>

        {/* Secondary actions: compare transparent market rates + note */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={() => setExpandedOffers((e) => !e)}
            style={{ flex: 1 }}
          >
            {expandedOffers ? 'Hide' : `Verify ${hotel.providerOffers.length} Market Rates`}
            {expandedOffers ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
        <div style={{ fontSize: 11, color: '#6E5729', background: '#F9F5ED', borderRadius: 8, padding: '6px 9px', lineHeight: 1.4 }}>
          No upfront card needed — our local team confirms &amp; books your stay with airport transfer.
        </div>

        {expandedOffers && (
          <div
            style={{
              background: '#FBF8F5',
              borderRadius: 12,
              padding: 10,
              border: '1px solid #E7E3DF',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 600, color: '#736C67', marginBottom: 2 }}>
              Compare live rates (Lowest → Highest)
            </div>
            {hotel.providerOffers.map((offer, i) => (
              <a
                key={offer.provider}
                href={offer.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: '#FFFFFF',
                  border: i === 0 ? '1px solid #7CA488' : '1px solid #EDE9E5',
                  borderRadius: 8,
                  padding: '7px 10px',
                  fontSize: 12.5,
                }}
              >
                <div>
                  <span style={{ fontWeight: 600, color: '#282524' }}>{offer.provider}</span>
                  {i === 0 && (
                    <span style={{ marginLeft: 6, fontSize: 10, fontWeight: 700, color: '#1E512E', background: '#E3EBE5', padding: '1px 6px', borderRadius: 999 }}>
                      Lowest
                    </span>
                  )}
                  <div style={{ fontSize: 10.5, color: '#736C67' }}>
                    {offer.freeCancellation ? 'Free cancel' : 'Non-refundable'} • {offer.breakfastIncluded ? 'Breakfast incl.' : 'Room only'}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontWeight: 700, color: '#50065E' }}>
                  {formatPrice(offer.pricePerNightINR)}
                  <ExternalLink size={12} />
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};
