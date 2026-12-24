import React from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Check,
  Plus,
  RotateCcw,
  Sparkles,
  Navigation,
  Hotel as HotelIcon,
  Plane,
  FileCheck2,
  MapPin,
  Printer,
  ArrowRight,
} from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { HOTELS } from '../data/hotels';
import { FLIGHTS, getFlightById } from '../data/flights';
import { CONCIERGE_SERVICE_CONFIG, useTrip } from '../context/TripContext';
import { buildGoogleMapsDirectionsUrl } from '../services/travelApi';
import type { ConciergeServices } from '../types';

export const PlannerPage: React.FC = () => {
  const {
    plan,
    budget,
    toggleTemple,
    toggleSpot,
    selectHotelForCity,
    selectFlight,
    toggleConciergeService,
    updatePlan,
    resetPlan,
    applyLowestBudgetHotels,
    formatPrice,
  } = useTrip();

  const hotelServiceEnabled = plan.conciergeServices.hotelBookingManaged;
  const flightServiceEnabled = plan.conciergeServices.flightBookingManaged;
  const selectedFlight = flightServiceEnabled
    ? (getFlightById(plan.selectedFlightId) ??
      (plan.selectedFlightSnapshot && plan.selectedFlightSnapshot.id === plan.selectedFlightId
        ? plan.selectedFlightSnapshot
        : undefined))
    : undefined;
  const routePoints = TEMPLES.filter((t) => plan.templeIds.includes(t.id)).map((t) => t.coordinates);

  return (
    <div className="container animate-fade-up" style={{ paddingTop: 26, paddingBottom: 32 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>Trip Planner &amp; Budget Estimator</span>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <span className="eyebrow eyebrow-gold">Auto-Estimates Days &amp; Total Trip Budget</span>
          <h1 className="section-title" style={{ marginTop: 10 }}>
            Add Your Plan &amp; Estimate Your Entire Trip
          </h1>
          <p className="section-subtitle" style={{ marginTop: 6 }}>
            Pick your sacred temples, nearby 40 km attractions, lowest-price hotels, and flights. Our planner automatically calculates <strong>how many days your trip will take</strong> and generates your full itemized budget.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" className="btn btn-gold btn-sm" onClick={applyLowestBudgetHotels}>
            <Sparkles size={14} /> Use Lowest Hotels Everywhere
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
            <Printer size={14} /> Print Itinerary
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={resetPlan}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Big Live KPI Summary Strip */}
      <div className="grid-4" style={{ marginBottom: 26 }}>
        <div
          className="card"
          style={{
            padding: '20px 22px',
            background: 'linear-gradient(135deg, #50065E 0%, #811994 100%)',
            color: '#FFFFFF',
            border: 'none',
          }}
        >
          <div style={{ fontSize: 11.5, fontWeight: 600, color: '#E4C887', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Estimated Trip Duration
          </div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 34, fontWeight: 700, marginTop: 4 }}>
            {budget.estimatedDays} {budget.estimatedDays === 1 ? 'Day' : 'Days'}
          </div>
          <div style={{ fontSize: 12.5, color: '#EAE1EB' }}>
            {budget.estimatedNights} {budget.estimatedNights === 1 ? 'Night' : 'Nights'} • {plan.pace} pace
          </div>
        </div>

        <div className="card" style={{ padding: '20px 22px', borderColor: '#EDDAB0', background: '#F9F5ED' }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: '#8B713B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Total Estimated Budget
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#282524', marginTop: 4 }}>
            {formatPrice(budget.grandTotalINR)}
          </div>
          <div style={{ fontSize: 12.5, color: '#6E5729' }}>
            For {plan.travelers} {plan.travelers === 1 ? 'traveler' : 'travelers'}, {plan.rooms} {plan.rooms === 1 ? 'room' : 'rooms'}
          </div>
        </div>

        <div className="card" style={{ padding: '20px 22px' }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: '#811994', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Estimated Per Person
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#282524', marginTop: 4 }}>
            {formatPrice(budget.perPersonTotalINR)}
          </div>
          <div style={{ fontSize: 12.5, color: '#736C67' }}>
            Flights + Stay + Food + Transport
          </div>
        </div>

        <div className="card" style={{ padding: '20px 22px' }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: '#2D6640', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Total Inter-City Drive
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#282524', marginTop: 4 }}>
            {budget.totalRoadDistanceKm} km
          </div>
          <div style={{ fontSize: 12.5, color: '#736C67' }}>
            {plan.templeIds.length} temples • {plan.spotIds.length} nearby spots
          </div>
        </div>
      </div>

      {/* Main 2-column builder */}
      <div
        style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.45fr) minmax(320px, 1fr)', gap: 26, alignItems: 'start' }}
        className="planner-grid"
      >
        {/* LEFT: Customize Plan Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {/* Travelers / Pace / Start Date */}
          <section className="card" style={{ padding: 22 }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600, marginBottom: 14 }}>
              1. Trip Settings &amp; Travel Pace
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14 }}>
              <div>
                <label className="label">Travelers</label>
                <select
                  className="select"
                  value={plan.travelers}
                  onChange={(e) => {
                    const t = Number(e.target.value);
                    updatePlan({ travelers: t, rooms: Math.max(1, Math.ceil(t / 2)) });
                  }}
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Hotel Rooms</label>
                <select
                  className="select"
                  value={plan.rooms}
                  onChange={(e) => updatePlan({ rooms: Number(e.target.value) })}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Room' : 'Rooms'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Trip Pace (Changes Days)</label>
                <select
                  className="select"
                  value={plan.pace}
                  onChange={(e) => updatePlan({ pace: e.target.value as typeof plan.pace })}
                >
                  <option value="Express">Express (Faster, fewer days)</option>
                  <option value="Balanced">Balanced (Recommended)</option>
                  <option value="Relaxed">Relaxed (Slow &amp; peaceful)</option>
                </select>
              </div>
              <div>
                <label className="label">Target Start Date</label>
                <input
                  type="date"
                  className="input"
                  min={new Date().toISOString().slice(0, 10)}
                  value={plan.travelDate}
                  onChange={(e) => updatePlan({ travelDate: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 16 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={plan.includeGuide}
                  onChange={(e) => updatePlan({ includeGuide: e.target.checked })}
                  style={{ accentColor: '#A226B8', width: 16, height: 16 }}
                />
                Include Certified Temple Guide
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={plan.includeLocalCab}
                  onChange={(e) => updatePlan({ includeLocalCab: e.target.checked })}
                  style={{ accentColor: '#A226B8', width: 16, height: 16 }}
                />
                Include Private AC Cab &amp; Driver
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={plan.includeVisaFee}
                  onChange={(e) => updatePlan({ includeVisaFee: e.target.checked })}
                  style={{ accentColor: '#A226B8', width: 16, height: 16 }}
                />
                Include India e-Visa Fee ({formatPrice(plan.visaTierINR)}/person)
              </label>
            </div>
          </section>

          {/* Select Temples + Nearby Spots + City Hotel */}
          <section className="card" style={{ padding: 22 }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600, marginBottom: 14 }}>
              2. Select Temples, 40 km Spots &amp; Preferred Hotel
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {TEMPLES.map((temple) => {
                const isAdded = plan.templeIds.includes(temple.id);
                const cityHotels = HOTELS.filter((h) => h.cityId === temple.id).sort(
                  (a, b) => a.lowestPriceINR - b.lowestPriceINR
                );
                const selectedHotelId = plan.selectedHotelIdsByCity[temple.id] ?? cityHotels[0]?.id;

                return (
                  <div
                    key={temple.id}
                    style={{
                      border: `1px solid ${isAdded ? '#DFB2E7' : '#E7E3DF'}`,
                      background: isAdded ? '#FCF8FD' : '#FFFFFF',
                      borderRadius: 14,
                      padding: 16,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                      <div>
                        <strong style={{ fontSize: 16, color: '#282524' }}>{temple.city}: {temple.name}</strong>
                        <div style={{ fontSize: 12, color: '#736C67' }}>
                          Recommended ~{temple.recommendedDays} days • Nearest airport: {temple.nearestAirport.code} ({temple.nearestAirport.distanceKm} km)
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`btn btn-sm ${isAdded ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => toggleTemple(temple.id)}
                      >
                        {isAdded ? <Check size={14} /> : <Plus size={14} />}
                        {isAdded ? 'Included' : 'Add Stop'}
                      </button>
                    </div>

                    {isAdded && (
                      <>
                        {/* Hotel Dropdown sorted lowest -> highest (locked when service disabled) */}
                        <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                          <HotelIcon size={15} color={hotelServiceEnabled ? '#811994' : '#968F8A'} />
                          <span style={{ fontSize: 12.5, fontWeight: 600, color: '#55504C' }}>
                            Hotel (Lowest First):
                          </span>
                          <select
                            className="select"
                            disabled={!hotelServiceEnabled}
                            style={{
                              flex: '1 1 240px',
                              padding: '7px 10px',
                              fontSize: 13,
                              opacity: hotelServiceEnabled ? 1 : 0.6,
                              cursor: hotelServiceEnabled ? 'pointer' : 'not-allowed',
                            }}
                            value={selectedHotelId}
                            onChange={(e) => selectHotelForCity(temple.id, e.target.value)}
                          >
                            {cityHotels.map((h, idx) => (
                              <option key={h.id} value={h.id}>
                                {idx === 0 ? '★ LOWEST: ' : ''}{h.name} — {formatPrice(h.lowestPriceINR)}/night ({h.tier})
                              </option>
                            ))}
                          </select>
                          {!hotelServiceEnabled && (
                            <button
                              type="button"
                              className="chip"
                              style={{ height: 28, fontSize: 11, color: '#976D2F', borderColor: '#EDDAB0', background: '#FFF8E9' }}
                              onClick={() => toggleConciergeService('hotelBookingManaged')}
                            >
                              View Only — Enable Hotel Service
                            </button>
                          )}
                        </div>

                        {/* Nearby 40 km chips */}
                        <div style={{ marginTop: 12 }}>
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: '#736C67', marginBottom: 6 }}>
                            Add/Remove Nearby Spots (within 40 km):
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            {temple.nearbySpots.map((spot) => {
                              const sAdded = plan.spotIds.includes(spot.id);
                              return (
                                <button
                                  key={spot.id}
                                  type="button"
                                  className={`chip chip-plum ${sAdded ? 'active' : ''}`}
                                  style={{ height: 30, fontSize: 11.5 }}
                                  onClick={() => toggleSpot(spot.id, temple.id)}
                                >
                                  {sAdded ? <Check size={11} /> : <Plus size={11} />}
                                  {spot.name} ({spot.distanceKm} km)
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Flight selector */}
          <section className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Plane size={19} color={flightServiceEnabled ? '#811994' : '#968F8A'} /> 3. Select Flight (Optional)
              </h2>
              <Link to="/flights" style={{ fontSize: 13, fontWeight: 600, color: '#A226B8' }}>
                {flightServiceEnabled ? 'Compare & Book Flights →' : 'Browse Flights (View Only) →'}
              </Link>
            </div>
            {!flightServiceEnabled && (
              <div
                style={{
                  background: '#FFF8E9',
                  border: '1px solid #EDDAB0',
                  borderRadius: 10,
                  padding: '10px 14px',
                  marginBottom: 12,
                  fontSize: 13,
                  color: '#6E5729',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 8,
                }}
              >
                <span>
                  <strong>View Only Mode:</strong> Enable “Book My Chosen Flight Tickets” below to select a flight &amp; include fare in budget.
                </span>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  onClick={() => toggleConciergeService('flightBookingManaged')}
                >
                  Enable Flight Service
                </button>
              </div>
            )}
            <select
              className="select"
              disabled={!flightServiceEnabled}
              style={{
                opacity: flightServiceEnabled ? 1 : 0.6,
                cursor: flightServiceEnabled ? 'pointer' : 'not-allowed',
              }}
              value={flightServiceEnabled ? (plan.selectedFlightId ?? '') : ''}
              onChange={(e) => selectFlight(e.target.value || null)}
            >
              <option value="">No flight needed (Traveling by road / train)</option>
              {selectedFlight && !FLIGHTS.some((f) => f.id === selectedFlight.id) && (
                <option value={selectedFlight.id}>
                  ★ {selectedFlight.fromCode} → {selectedFlight.toCode} • {selectedFlight.airline} ({selectedFlight.cabin}) — {formatPrice(selectedFlight.priceINR)}/person
                </option>
              )}
              {[...FLIGHTS]
                .sort((a, b) => a.priceINR - b.priceINR)
                .map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.fromCode} → {f.toCode} • {f.airline} ({f.type}) — {formatPrice(f.priceINR)}/person
                  </option>
                ))}
            </select>
            {selectedFlight && (
              <div style={{ marginTop: 10, fontSize: 12.5, color: '#55504C', background: '#F9F5ED', padding: '9px 12px', borderRadius: 10 }}>
                Selected: <strong>{selectedFlight.airline} {selectedFlight.flightNumber}</strong> ({selectedFlight.fromCity} → {selectedFlight.toCity}) • {selectedFlight.duration} • {formatPrice(selectedFlight.priceINR)} per traveler
              </div>
            )}
          </section>

          {/* 4. White-Glove Concierge Services ("We Take Care of Everything") */}
          <section className="card" style={{ padding: 22, borderColor: '#DFB2E7', background: '#FCF8FD' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 6 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600 }}>
                4. Full-Service Concierge — What Should Our Team Handle?
              </h2>
              <span className="badge badge-plum" style={{ fontSize: 12 }}>
                Service Fees: {formatPrice(budget.conciergeTotalINR)}
              </span>
            </div>
            <p style={{ fontSize: 13.5, color: '#55504C', marginBottom: 14 }}>
              Toggle any service on or off — your <strong>total budget updates instantly</strong>. Unchecking Hotel or Flight booking switches those sections to <strong>View Only</strong> (you can still browse every option, but cannot select them for booking).
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 10 }}>
              {CONCIERGE_SERVICE_CONFIG.map((svc) => {
                const checked = plan.conciergeServices[svc.key];
                const computedCost =
                  svc.unit === 'per-traveler'
                    ? svc.feeINR * plan.travelers
                    : svc.unit === 'per-temple'
                    ? svc.feeINR * plan.templeIds.length
                    : svc.feeINR;
                return (
                  <label
                    key={svc.key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      background: checked ? '#FFFFFF' : '#F6F2EE',
                      border: `1px solid ${checked ? '#A226B8' : '#D3CECA'}`,
                      borderRadius: 10,
                      padding: '10px 12px',
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: 'pointer',
                      opacity: checked ? 1 : 0.78,
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleConciergeService(svc.key)}
                        style={{ accentColor: '#A226B8', width: 16, height: 16, flexShrink: 0 }}
                      />
                      <span>
                        <span style={{ display: 'block', color: checked ? '#282524' : '#736C67' }}>{svc.label}</span>
                        <span style={{ fontSize: 11, color: checked ? '#811994' : '#968F8A', fontWeight: 600 }}>
                          {formatPrice(svc.feeINR)} {svc.unitLabel}
                        </span>
                      </span>
                    </span>
                    <strong style={{ fontSize: 12.5, color: checked ? '#50065E' : '#968F8A', whiteSpace: 'nowrap' }}>
                      {checked ? `+${formatPrice(computedCost)}` : formatPrice(0)}
                    </strong>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Auto-Generated Day-by-Day Itinerary */}
          <section className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600 }}>
                Auto-Generated Day-by-Day Itinerary
              </h2>
              {routePoints.length > 0 && (
                <a
                  href={buildGoogleMapsDirectionsUrl(routePoints)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-soft"
                >
                  <Navigation size={14} /> Open Route in Google Maps
                </a>
              )}
            </div>

            {budget.daySchedule.length === 0 ? (
              <p style={{ color: '#736C67', fontSize: 14 }}>
                Select at least one temple above to generate your day-by-day pilgrimage schedule.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {budget.daySchedule.map((day) => (
                  <div
                    key={day.dayNumber}
                    style={{
                      borderLeft: '3px solid #A226B8',
                      paddingLeft: 16,
                      paddingBottom: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="badge badge-plum">Day {day.dayNumber}</span>
                      <strong style={{ fontSize: 15.5, color: '#282524' }}>{day.title}</strong>
                      {day.driveNote && <span className="badge badge-gold">{day.driveNote}</span>}
                    </div>
                    <ul style={{ listStyle: 'none', marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {day.activities.map((act) => (
                        <li key={act} style={{ fontSize: 13.5, color: '#55504C', display: 'flex', gap: 7 }}>
                          <MapPin size={13} color="#A78B4D" style={{ flexShrink: 0, marginTop: 4 }} />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                    <div style={{ marginTop: 6, fontSize: 12, color: '#736C67' }}>
                      Overnight stay: <strong style={{ color: '#50065E' }}>{day.hotelName}</strong> ({formatPrice(day.hotelPriceINR)}/night/room)
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* RIGHT: Sticky Budget Breakdown Card */}
        <aside style={{ position: 'sticky', top: 96, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card" style={{ padding: 24, borderColor: '#EDDAB0' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarCheck size={20} color="#811994" /> Complete Budget Breakdown
            </h2>
            <p style={{ fontSize: 12.5, color: '#736C67', marginBottom: 16 }}>
              Transparent all-in estimate for {plan.travelers} {plan.travelers === 1 ? 'traveler' : 'travelers'} across {budget.estimatedDays} days.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 14 }}>
              {[
                { label: flightServiceEnabled ? 'Flights (selected fare)' : 'Flights (View Only — service off)', value: budget.flightsTotalINR },
                { label: hotelServiceEnabled ? `Hotels (${plan.rooms} room${plan.rooms > 1 ? 's' : ''} × stays)` : 'Hotels (View Only — service off)', value: budget.hotelsTotalINR },
                { label: 'Private AC Cab & Fuel', value: budget.localCabTotalINR },
                { label: 'Certified Temple Guides', value: budget.guidesTotalINR },
                { label: `Food & Dining (${formatPrice(plan.foodPerPersonPerDayINR)}/day)`, value: budget.foodTotalINR },
                { label: 'Darshan & Monument Entry', value: budget.entryFeesTotalINR },
                { label: 'India Tourist e-Visa (Govt Fee)', value: budget.visaTotalINR },
                { label: 'Concierge Service Fees', value: budget.conciergeTotalINR },
              ].map((row) => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <span style={{ color: '#55504C' }}>{row.label}</span>
                  <strong style={{ color: row.value > 0 ? '#282524' : '#968F8A' }}>
                    {formatPrice(row.value)}
                  </strong>
                </div>
              ))}
            </div>

            <hr className="divider" />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>Grand Total</span>
              <span style={{ fontSize: 26, fontWeight: 700, color: '#50065E' }}>
                {formatPrice(budget.grandTotalINR)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#2D6640', fontWeight: 600, marginTop: 4 }}>
              <span>Cost per traveler</span>
              <span>{formatPrice(budget.perPersonTotalINR)}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20 }}>
              <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                Have Our Team Book Everything
                <ArrowRight size={15} />
              </Link>
              <div style={{ fontSize: 11.5, textAlign: 'center', color: '#736C67' }}>
                Free quote • We act as your guide &amp; reserve flights, stays, cab &amp; visa prep
              </div>
              <Link to="/hotels" className="btn btn-soft" style={{ width: '100%' }}>
                <HotelIcon size={15} /> Browse All 28 Stay Options
              </Link>
              <Link to="/visa" className="btn btn-outline" style={{ width: '100%' }}>
                <FileCheck2 size={15} /> Review India Visa Steps
              </Link>
            </div>
          </div>

          <div className="card" style={{ padding: 18, background: '#F9F5ED', borderColor: '#EDDAB0', fontSize: 12.5, color: '#523D16' }}>
            <strong>How are days estimated?</strong>
            <p style={{ marginTop: 6, lineHeight: 1.55 }}>
              Our calculator combines each temple’s recommended visiting duration, the hours required for every 40 km nearby attraction you select, inter-city highway driving distance, and your chosen travel pace (Express / Balanced / Relaxed).
            </p>
          </div>
        </aside>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .planner-grid { grid-template-columns: 1fr !important; }
          .planner-grid aside { position: static !important; }
        }
      `}</style>
    </div>
  );
};
