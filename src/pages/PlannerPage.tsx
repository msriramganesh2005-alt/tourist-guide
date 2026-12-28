import React from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Check,
  Plus,
  RotateCcw,
  Navigation,
  Plane,
  FileCheck2,
  MapPin,
  Printer,
  ArrowRight,
  Compass,
  Download,
  MessageCircle,
} from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { EXPERIENCES } from '../data/experiences';
import { FLIGHTS, getFlightById } from '../data/flights';
import { CONCIERGE_SERVICE_CONFIG, useTrip } from '../context/TripContext';
import { buildWhatsAppUrl } from '../config/owner';
import { downloadTravelReceipt, generateReceiptId } from '../utils/receipt';
import { buildGoogleMapsDirectionsUrl } from '../services/travelApi';

export const PlannerPage: React.FC = () => {
  const {
    plan,
    budget,
    toggleTemple,
    toggleSpot,
    toggleExperience,
    selectFlight,
    toggleConciergeService,
    updatePlan,
    resetPlan,
    formatPrice,
    buildEnquirySummary,
    currency,
    showToast,
  } = useTrip();

  const handleDownloadPlannerReceipt = () => {
    const refId = generateReceiptId();
    downloadTravelReceipt({
      referenceId: refId,
      issuedAt: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
      customerName: 'Guest Traveller',
      customerEmail: '',
      customerCountry: 'International Guest',
      customerPhone: '',
      destination:
        plan.templeIds.length > 0
          ? TEMPLES.filter((t) => plan.templeIds.includes(t.id)).map((t) => t.city).join(', ')
          : 'Custom Tamil Nadu Itinerary',
      experienceType: `${plan.pace} Pace Touring`,
      travelers: plan.travelers,
      travelPeriod: plan.travelDate || 'Flexible',
      estimatedDays: budget.estimatedDays,
      currency,
      estimatedTotalFormatted: formatPrice(budget.grandTotalINR),
      perPersonFormatted: formatPrice(budget.perPersonTotalINR),
      destinationsList: TEMPLES.filter((t) => plan.templeIds.includes(t.id)).map((t) => `${t.city} — ${t.name}`),
      spotsList: TEMPLES.flatMap((t) =>
        t.nearbySpots.filter((s) => plan.spotIds.includes(s.id)).map((s) => `${s.name} (${s.distanceKm} km)`)
      ),
      experiencesList: EXPERIENCES.filter((e) => plan.experienceIds.includes(e.id)).map((e) => e.title),
    });
    showToast(`Receipt ${refId} downloaded! Open it to print or save as PDF.`);
  };

  const flightServiceEnabled = plan.conciergeServices.flightBookingManaged;
  const selectedFlight = flightServiceEnabled
    ? (getFlightById(plan.selectedFlightId) ??
      (plan.selectedFlightSnapshot && plan.selectedFlightSnapshot.id === plan.selectedFlightId
        ? plan.selectedFlightSnapshot
        : undefined))
    : undefined;
  const routePoints = TEMPLES.filter((t) => plan.templeIds.includes(t.id)).map((t) => t.coordinates);

  return (
    <div className="animate-fade-up">
      <section
        style={{
          background: 'linear-gradient(180deg, #F1EAE0 0%, #FAF7F2 100%)',
          borderBottom: '1px solid #E5DDD0',
          padding: '52px 0 38px',
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Itinerary &amp; Budget Estimator</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="eyebrow eyebrow-gold">Smart Trip Planning Tool</span>
              <h1 className="section-title" style={{ marginTop: 10 }}>
                Build Your Itinerary &amp; Estimate Touring Duration
              </h1>
              <p className="section-subtitle" style={{ marginTop: 6 }}>
                Select destinations, 40 km sights, and curated experiences to automatically calculate ideal days, road distance, and estimated touring costs.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
                <Printer size={14} /> Print Summary
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={resetPlan}>
                <RotateCcw size={14} /> Clear All
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container section">
        {/* Live KPI Strip */}
        <div className="grid-4" style={{ marginBottom: 30 }}>
          <div className="card bg-forest" style={{ padding: '22px 24px', border: 'none' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#C6A46D', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Estimated Duration
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 36, fontWeight: 500, marginTop: 6 }}>
              {budget.estimatedDays} {budget.estimatedDays === 1 ? 'Day' : 'Days'}
            </div>
            <div style={{ fontSize: 12.5, color: '#D6CEC1' }}>{plan.pace} touring pace</div>
          </div>

          <div className="card" style={{ padding: '22px 24px', background: '#F6EFE3', borderColor: '#DFCCA8' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#7B5F35', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Est. Touring Total
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: '#142C24', marginTop: 6 }}>
              {formatPrice(budget.grandTotalINR)}
            </div>
            <div style={{ fontSize: 12.5, color: '#5E4826' }}>
              For {plan.travelers} {plan.travelers === 1 ? 'traveller' : 'travellers'}
            </div>
          </div>

          <div className="card" style={{ padding: '22px 24px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#1D3E33', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Est. Per Traveller
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#1E1D1B', marginTop: 6 }}>
              {formatPrice(budget.perPersonTotalINR)}
            </div>
            <div style={{ fontSize: 12.5, color: '#6C675F' }}>Guides, transfers, food &amp; options</div>
          </div>

          <div className="card" style={{ padding: '22px 24px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#1F5138', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Overland Route
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#1E1D1B', marginTop: 6 }}>
              {budget.totalRoadDistanceKm} km
            </div>
            <div style={{ fontSize: 12.5, color: '#6C675F' }}>
              {plan.templeIds.length} cities • {plan.spotIds.length} sights • {plan.experienceIds.length} experiences
            </div>
          </div>
        </div>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.48fr) minmax(320px, 1fr)', gap: 28, alignItems: 'start' }}
          className="planner-grid"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* 1. Settings */}
            <section className="card" style={{ padding: 24 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, marginBottom: 16 }}>
                1. Travel Group &amp; Touring Pace
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14 }}>
                <div>
                  <label className="label">Number of Travellers</label>
                  <select
                    className="select"
                    value={plan.travelers}
                    onChange={(e) => updatePlan({ travelers: Number(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Traveller' : 'Travellers'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Touring Pace</label>
                  <select
                    className="select"
                    value={plan.pace}
                    onChange={(e) => updatePlan({ pace: e.target.value as typeof plan.pace })}
                  >
                    <option value="Express">Express (Faster overview)</option>
                    <option value="Balanced">Balanced (Recommended)</option>
                    <option value="Relaxed">Relaxed (Slow &amp; immersive)</option>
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

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 18 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={plan.includeGuide}
                    onChange={(e) => updatePlan({ includeGuide: e.target.checked })}
                    style={{ accentColor: '#142C24', width: 16, height: 16 }}
                  />
                  Include English-Speaking Cultural Guide
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={plan.includeLocalCab}
                    onChange={(e) => updatePlan({ includeLocalCab: e.target.checked })}
                    style={{ accentColor: '#142C24', width: 16, height: 16 }}
                  />
                  Include Private AC Vehicle &amp; Driver
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={plan.includeVisaFee}
                    onChange={(e) => updatePlan({ includeVisaFee: e.target.checked })}
                    style={{ accentColor: '#142C24', width: 16, height: 16 }}
                  />
                  Include India e-Visa Reference Fee ({formatPrice(plan.visaTierINR)}/person)
                </label>
              </div>
            </section>

            {/* 2. Destinations & 40 km sights */}
            <section className="card" style={{ padding: 24 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, marginBottom: 16 }}>
                2. Choose Destinations &amp; Nearby Sights (Within 40 km)
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {TEMPLES.map((temple) => {
                  const isAdded = plan.templeIds.includes(temple.id);
                  return (
                    <div
                      key={temple.id}
                      style={{
                        border: `1px solid ${isAdded ? '#1D3E33' : '#E5DDD0'}`,
                        background: isAdded ? '#EDF2EF' : '#FFFFFF',
                        borderRadius: 12,
                        padding: 16,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                        <div>
                          <strong style={{ fontSize: 16, color: '#142C24' }}>{temple.city}: {temple.name}</strong>
                          <div style={{ fontSize: 12, color: '#6C675F' }}>
                            Ideal duration: ~{temple.recommendedDays} days • Nearest airport: {temple.nearestAirport.code} ({temple.nearestAirport.distanceKm} km)
                          </div>
                        </div>
                        <button
                          type="button"
                          className={`btn btn-sm ${isAdded ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => toggleTemple(temple.id)}
                        >
                          {isAdded ? <Check size={14} /> : <Plus size={14} />}
                          {isAdded ? 'Included' : 'Add Destination'}
                        </button>
                      </div>

                      {isAdded && (
                        <div style={{ marginTop: 12 }}>
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: '#43403B', marginBottom: 6 }}>
                            Add/Remove Nearby Attractions (within 40 km):
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            {temple.nearbySpots.map((spot) => {
                              const sAdded = plan.spotIds.includes(spot.id);
                              return (
                                <button
                                  key={spot.id}
                                  type="button"
                                  className={`chip ${sAdded ? 'active' : ''}`}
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
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. Experiences Shortlist */}
            <section className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Compass size={19} color="#1D3E33" /> 3. Shortlist Travel Experiences
                </h2>
                <Link to="/experiences" style={{ fontSize: 13, fontWeight: 600, color: '#7B5F35' }}>
                  Browse Full Details →
                </Link>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {EXPERIENCES.map((exp) => {
                  const saved = plan.experienceIds.includes(exp.id);
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      className={`chip ${saved ? 'active' : ''}`}
                      style={{ height: 34, fontSize: 12 }}
                      onClick={() => toggleExperience(exp.id, exp.title)}
                    >
                      {saved ? <Check size={12} /> : <Plus size={12} />}
                      {exp.title}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 4. Optional Flight Reference */}
            <section className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Plane size={19} color={flightServiceEnabled ? '#1D3E33' : '#928C82'} /> 4. Optional Flight Reference
                </h2>
                <Link to="/flights" style={{ fontSize: 13, fontWeight: 600, color: '#7B5F35' }}>
                  Explore Global Flights →
                </Link>
              </div>
              {!flightServiceEnabled && (
                <div
                  style={{
                    background: '#F9F2E4',
                    border: '1px solid #DFCCA8',
                    borderRadius: 8,
                    padding: '10px 14px',
                    marginBottom: 12,
                    fontSize: 13,
                    color: '#5E4826',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                  }}
                >
                  <span>Enable “Flight Ticket Assistance” below to include an estimated flight fare.</span>
                  <button
                    type="button"
                    className="btn btn-gold btn-sm"
                    onClick={() => toggleConciergeService('flightBookingManaged')}
                  >
                    Enable
                  </button>
                </div>
              )}
              <select
                className="select"
                disabled={!flightServiceEnabled}
                style={{ opacity: flightServiceEnabled ? 1 : 0.6 }}
                value={flightServiceEnabled ? (plan.selectedFlightId ?? '') : ''}
                onChange={(e) => selectFlight(e.target.value || null)}
              >
                <option value="">No flight included in estimate</option>
                {selectedFlight && !FLIGHTS.some((f) => f.id === selectedFlight.id) && (
                  <option value={selectedFlight.id}>
                    {selectedFlight.fromCode} → {selectedFlight.toCode} • {selectedFlight.airline} ({formatPrice(selectedFlight.priceINR)}/person)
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
            </section>

            {/* 5. Travel Assistance Services */}
            <section className="card" style={{ padding: 24, background: '#F6F1E9', borderColor: '#DFCCA8' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500 }}>
                  5. Optional Local Travel Assistance
                </h2>
                <span className="badge badge-forest">Assistance: {formatPrice(budget.conciergeTotalINR)}</span>
              </div>
              <p style={{ fontSize: 13.5, color: '#6C675F', marginBottom: 14 }}>
                Toggle any support service to update your estimated touring budget in real time.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
                {CONCIERGE_SERVICE_CONFIG.map((svc) => {
                  const checked = plan.conciergeServices[svc.key];
                  const cost =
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
                        background: checked ? '#FFFFFF' : '#FAF7F2',
                        border: `1px solid ${checked ? '#1D3E33' : '#D1C7B7'}`,
                        borderRadius: 8,
                        padding: '10px 12px',
                        fontSize: 13,
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleConciergeService(svc.key)}
                          style={{ accentColor: '#142C24', width: 15, height: 15 }}
                        />
                        <span>
                          <span style={{ display: 'block', color: checked ? '#1E1D1B' : '#6C675F', fontWeight: 500 }}>{svc.label}</span>
                          <span style={{ fontSize: 11, color: '#7B5F35' }}>{formatPrice(svc.feeINR)} {svc.unitLabel}</span>
                        </span>
                      </span>
                      <strong style={{ fontSize: 12.5, color: checked ? '#142C24' : '#928C82' }}>
                        {checked ? `+${formatPrice(cost)}` : formatPrice(0)}
                      </strong>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Day-by-Day */}
            <section className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500 }}>
                  Suggested Day-by-Day Outline
                </h2>
                {routePoints.length > 0 && (
                  <a href={buildGoogleMapsDirectionsUrl(routePoints)} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-soft">
                    <Navigation size={14} /> Open Route in Google Maps
                  </a>
                )}
              </div>

              {budget.daySchedule.length === 0 ? (
                <p style={{ color: '#6C675F', fontSize: 14 }}>
                  Add one or more destinations above to generate your day-by-day route outline.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {budget.daySchedule.map((day) => (
                    <div key={day.dayNumber} style={{ borderLeft: '2px solid #C6A46D', paddingLeft: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span className="badge badge-forest">Day {day.dayNumber}</span>
                        <strong style={{ fontSize: 15.5, color: '#1E1D1B' }}>{day.title}</strong>
                        {day.driveNote && <span className="badge badge-gold">{day.driveNote}</span>}
                      </div>
                      <ul style={{ listStyle: 'none', marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {day.activities.map((act) => (
                          <li key={act} style={{ fontSize: 13.5, color: '#43403B', display: 'flex', gap: 7 }}>
                            <MapPin size={13} color="#997743" style={{ flexShrink: 0, marginTop: 4 }} />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside style={{ position: 'sticky', top: 100, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card" style={{ padding: 26, borderTop: '3px solid #142C24' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
                <CalendarCheck size={20} color="#1D3E33" /> Touring Estimate Summary
              </h2>
              <p style={{ fontSize: 12.5, color: '#6C675F', marginBottom: 16 }}>
                Reference estimate for {plan.travelers} {plan.travelers === 1 ? 'traveller' : 'travellers'} across {budget.estimatedDays} days.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 14 }}>
                {[
                  { label: flightServiceEnabled ? 'Flight Reference' : 'Flight Reference (off)', value: budget.flightsTotalINR },
                  { label: 'Private AC Vehicle & Driver', value: budget.localCabTotalINR },
                  { label: 'Cultural Guides', value: budget.guidesTotalINR },
                  { label: `Food & Dining (${formatPrice(plan.foodPerPersonPerDayINR)}/day)`, value: budget.foodTotalINR },
                  { label: 'Monument & Entry Fees', value: budget.entryFeesTotalINR },
                  { label: 'India e-Visa (Govt Fee)', value: budget.visaTotalINR },
                  { label: 'Travel Assistance Services', value: budget.conciergeTotalINR },
                ].map((row) => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <span style={{ color: '#43403B' }}>{row.label}</span>
                    <strong style={{ color: row.value > 0 ? '#1E1D1B' : '#928C82' }}>{formatPrice(row.value)}</strong>
                  </div>
                ))}
              </div>

              <hr className="divider" />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 700, fontSize: 15 }}>Estimated Total</span>
                <span style={{ fontSize: 26, fontWeight: 700, color: '#142C24' }}>{formatPrice(budget.grandTotalINR)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#1F5138', fontWeight: 600, marginTop: 4 }}>
                <span>Per traveller</span>
                <span>{formatPrice(budget.perPersonTotalINR)}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 22 }}>
                <a
                  href={buildWhatsAppUrl(buildEnquirySummary())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ width: '100%', background: '#1F7A4D', color: '#FFFFFF', border: '1px solid #1F7A4D' }}
                >
                  <MessageCircle size={15} /> Send Booking on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleDownloadPlannerReceipt}
                  className="btn btn-gold"
                  style={{ width: '100%' }}
                >
                  <Download size={15} /> Download Receipt
                </button>
                <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                  Complete Guest Details <ArrowRight size={15} />
                </Link>
                <Link to="/visa" className="btn btn-outline" style={{ width: '100%' }}>
                  <FileCheck2 size={15} /> India e-Visa Guide
                </Link>
              </div>
            </div>
          </aside>
        </div>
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
