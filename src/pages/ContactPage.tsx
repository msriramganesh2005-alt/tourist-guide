import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  Languages,
  Send,
  UserCheck,
  Clock,
  Copy,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { WORLD_COUNTRIES } from '../data/flights';
import { CONCIERGE_SERVICE_CONFIG, useTrip } from '../context/TripContext';

export const ContactPage: React.FC = () => {
  const {
    plan,
    budget,
    currency,
    formatPrice,
    toggleConciergeService,
    buildConciergeBriefText,
    showToast,
  } = useTrip();

  const [activeTab, setActiveTab] = useState<'concierge' | 'query'>('concierge');

  // Managed Full-Service Concierge Request state
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [country, setCountry] = useState('United States');
  const [visaStatus, setVisaStatus] = useState('Need Help Applying for e-Visa');
  const [guideLanguage, setGuideLanguage] = useState('English');
  const [specialNotes, setSpecialNotes] = useState('');
  const [refCode, setRefCode] = useState<string | null>(null);

  // General query form
  const [qName, setQName] = useState('');
  const [qEmail, setQEmail] = useState('');
  const [qSubject, setQSubject] = useState('Custom Itinerary & Hotel Assistance');
  const [qMessage, setQMessage] = useState('');
  const [qSubmitted, setQSubmitted] = useState(false);

  const briefText = useMemo(() => buildConciergeBriefText(), [plan, budget, currency]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `${briefText}\n\nGuest: ${guestName || '[Name]'} (${country})\nVisa Status: ${visaStatus}\nLanguage: ${guideLanguage}${specialNotes ? `\nNotes: ${specialNotes}` : ''}`
      );
      showToast('Trip & concierge summary copied to clipboard!');
    } catch {
      showToast('Could not copy automatically — please select and copy the summary.');
    }
  };

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setRefCode(`STN-${new Date().getFullYear()}-${randomNum}`);
    showToast('Concierge request received! Our team will book & confirm everything for you.');
  };

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQSubmitted(true);
    showToast('Your query has been sent successfully!');
  };

  const selectedServiceCount = CONCIERGE_SERVICE_CONFIG.filter((s) => plan.conciergeServices[s.key]).length;

  return (
    <div className="container animate-fade-up" style={{ paddingTop: 26, paddingBottom: 36 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>Full Concierge &amp; Guide Request</span>
      </div>

      <div style={{ marginBottom: 26 }}>
        <span className="eyebrow eyebrow-gold">White-Glove Service for Foreign &amp; Domestic Guests</span>
        <h1 className="section-title" style={{ marginTop: 10 }}>
          We Act as Your Guide &amp; Book Everything For You
        </h1>
        <p className="section-subtitle" style={{ marginTop: 6 }}>
          You pick your preferred temples, lowest-price hotels, flight, and 40 km sights — our local team handles <strong>every reservation, visa check, airport pickup, private AC cab, SIM card, and guided temple darshan</strong> from start to finish.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.55fr) minmax(300px, 1fr)',
          gap: 26,
          alignItems: 'start',
        }}
        className="contact-layout"
      >
        {/* Left: Interactive Concierge Request / General Query */}
        <div className="card" style={{ padding: 28 }}>
          <div className="tab-bar" style={{ marginBottom: 22 }}>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'concierge' ? 'active' : ''}`}
              onClick={() => setActiveTab('concierge')}
            >
              <UserCheck size={14} style={{ marginRight: 6, verticalAlign: '-2px' }} />
              Have Us Book Everything ({selectedServiceCount} Services)
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'query' ? 'active' : ''}`}
              onClick={() => setActiveTab('query')}
            >
              <MessageCircle size={14} style={{ marginRight: 6, verticalAlign: '-2px' }} />
              General Questions
            </button>
          </div>

          {activeTab === 'concierge' ? (
            refCode ? (
              <div style={{ textAlign: 'center', padding: '26px 14px' }}>
                <CheckCircle2 size={50} color="#2D6640" style={{ margin: '0 auto 12px' }} />
                <span className="badge badge-lowest" style={{ marginBottom: 10 }}>
                  Request Logged • Ref: {refCode}
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, marginBottom: 8 }}>
                  Our Concierge Team Will Handle Everything
                </h2>
                <p style={{ fontSize: 14.5, color: '#55504C', maxWidth: 500, margin: '0 auto 20px', lineHeight: 1.65 }}>
                  Thank you, <strong>{guestName}</strong> ({country}). Your complete{' '}
                  <strong>{budget.estimatedDays}-day Sacred Tamil Nadu plan</strong> with{' '}
                  <strong>{selectedServiceCount} managed services</strong> has been prepared. We will send confirmed hotel, flight &amp; guide options to <strong>{guestEmail}</strong> within 24 hours — no payment charged today.
                </p>

                <div
                  style={{
                    background: '#FBF8F5',
                    border: '1px solid #E7E3DF',
                    borderRadius: 12,
                    padding: 16,
                    textAlign: 'left',
                    fontSize: 12.5,
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    color: '#282524',
                    maxHeight: 260,
                    overflowY: 'auto',
                    marginBottom: 18,
                  }}
                >
                  {briefText}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
                  <button type="button" className="btn btn-primary" onClick={handleCopyBrief}>
                    <Copy size={15} /> Copy Full Summary
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => setRefCode(null)}>
                    Edit Request Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConciergeSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Managed Services Checkboxes with Live Fee Breakdown */}
                <div style={{ background: '#FCF8FD', border: '1px solid #DFB2E7', borderRadius: 12, padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#50065E', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Select Services (Total Updates Instantly)
                    </span>
                    <span className="badge badge-plum">
                      Service Fees: {formatPrice(budget.conciergeTotalINR)}
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 8 }}>
                    {CONCIERGE_SERVICE_CONFIG.map((item) => {
                      const active = plan.conciergeServices[item.key];
                      const cost =
                        item.unit === 'per-traveler'
                          ? item.feeINR * plan.travelers
                          : item.unit === 'per-temple'
                          ? item.feeINR * plan.templeIds.length
                          : item.feeINR;
                      return (
                        <label
                          key={item.key}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            fontSize: 12.5,
                            background: active ? '#FFFFFF' : '#F6F2EE',
                            border: `1px solid ${active ? '#A226B8' : '#D3CECA'}`,
                            borderRadius: 8,
                            padding: '8px 10px',
                            cursor: 'pointer',
                            opacity: active ? 1 : 0.78,
                          }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => toggleConciergeService(item.key)}
                              style={{ accentColor: '#A226B8' }}
                            />
                            <span>{item.label}</span>
                          </span>
                          <strong style={{ fontSize: 11.5, color: active ? '#50065E' : '#968F8A', whiteSpace: 'nowrap' }}>
                            {active ? `+${formatPrice(cost)}` : formatPrice(0)}
                          </strong>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="label">Full Name (As on Passport) *</label>
                    <input
                      required
                      type="text"
                      className="input"
                      placeholder="Your full name"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="label">Email Address *</label>
                    <input
                      required
                      type="email"
                      className="input"
                      placeholder="you@example.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="label">WhatsApp / Phone Number (with Country Code) *</label>
                    <input
                      required
                      type="tel"
                      className="input"
                      placeholder="+1 / +44 / +65 / +91 ..."
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="label">Country of Residence *</label>
                    <div style={{ position: 'relative' }}>
                      <Globe size={15} color="#736C67" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }} />
                      <select
                        className="select"
                        style={{ paddingLeft: 34 }}
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                      >
                        {WORLD_COUNTRIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                        <option value="Other Country">Other Country</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="label">India Visa Status</label>
                    <select className="select" value={visaStatus} onChange={(e) => setVisaStatus(e.target.value)}>
                      <option>Need Help Applying for e-Visa</option>
                      <option>Already Have Valid India e-Visa / Visa</option>
                      <option>Indian Citizen / OCI Cardholder</option>
                      <option>Not Sure — Please Guide Me</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Preferred Guide Language</label>
                    <select className="select" value={guideLanguage} onChange={(e) => setGuideLanguage(e.target.value)}>
                      <option>English</option>
                      <option>French</option>
                      <option>German</option>
                      <option>Japanese</option>
                      <option>Tamil</option>
                      <option>Hindi</option>
                      <option>Sanskrit / Vedic Focus</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label">Special Requests (Diet, Senior Mobility, Specific Hotels/Dates)</label>
                  <textarea
                    rows={3}
                    className="textarea"
                    placeholder="e.g., Vegetarian meals only, wheelchair assistance at Srirangam, prefer quiet boutique hotels, arriving late at MAA..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                  />
                </div>

                <div
                  style={{
                    background: '#F9F5ED',
                    border: '1px solid #EDDAB0',
                    borderRadius: 12,
                    padding: '12px 16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    fontSize: 13.5,
                  }}
                >
                  <span style={{ color: '#523D16' }}>
                    <Languages size={14} style={{ marginRight: 6, verticalAlign: '-2px' }} />
                    Auto-attached Trip Estimate ({budget.estimatedDays} days • {plan.travelers} guests)
                  </span>
                  <strong style={{ fontSize: 19, color: '#50065E' }}>
                    {formatPrice(budget.grandTotalINR)} <span style={{ fontSize: 11, fontWeight: 500, color: '#736C67' }}>({currency})</span>
                  </strong>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                    <Send size={16} /> Submit Request — We Book Everything
                  </button>
                  <button type="button" className="btn btn-outline btn-lg" onClick={handleCopyBrief}>
                    <Copy size={15} /> Copy Brief
                  </button>
                </div>
                <div style={{ fontSize: 12, color: '#2D6640', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ShieldCheck size={14} /> Zero credit card required now — our team confirms availability &amp; final pricing personally before any payment.
                </div>
              </form>
            )
          ) : qSubmitted ? (
            <div style={{ textAlign: 'center', padding: '32px 16px' }}>
              <CheckCircle2 size={46} color="#2D6640" style={{ margin: '0 auto 12px' }} />
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, marginBottom: 8 }}>
                Query Sent Successfully
              </h2>
              <p style={{ fontSize: 14.5, color: '#55504C', maxWidth: 460, margin: '0 auto 20px' }}>
                Thank you, <strong>{qName}</strong>. Our concierge desk will respond regarding <strong>{qSubject}</strong> to <strong>{qEmail}</strong> within 24 hours.
              </p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setQSubmitted(false)}>
                Send Another Query
              </button>
            </div>
          ) : (
            <form onSubmit={handleQuerySubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="grid-2">
                <div>
                  <label className="label">Your Name *</label>
                  <input required className="input" placeholder="Full name" value={qName} onChange={(e) => setQName(e.target.value)} />
                </div>
                <div>
                  <label className="label">Email Address *</label>
                  <input required type="email" className="input" placeholder="you@example.com" value={qEmail} onChange={(e) => setQEmail(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="label">Topic</label>
                <select className="select" value={qSubject} onChange={(e) => setQSubject(e.target.value)}>
                  <option>Custom Itinerary &amp; Hotel Assistance</option>
                  <option>India e-Visa Guidance Query</option>
                  <option>Flight Booking &amp; Airport Transfers (MAA/TRZ)</option>
                  <option>Senior Citizen / Wheelchair-Friendly Temple Darshan</option>
                  <option>Special Pooja / Festival Dates (Karthigai Deepam, Vaikunta Ekadasi)</option>
                  <option>Corporate / Large Family Pilgrimage Group</option>
                </select>
              </div>

              <div>
                <label className="label">Your Message *</label>
                <textarea
                  required
                  rows={5}
                  className="textarea"
                  placeholder="Share your travel dates, preferred temples, budget, or any special requests..."
                  value={qMessage}
                  onChange={(e) => setQMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                <Send size={16} /> Send My Query
              </button>
            </form>
          )}
        </div>

        {/* Right: Auto-Attached Trip Brief + Client Contact Placeholder */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Auto-Attached Trip Brief */}
          <div className="card" style={{ padding: 20, background: '#FBF8F5', borderColor: '#DFB2E7' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#50065E' }}>
                Attached Trip Selections
              </h3>
              <Link to="/planner" style={{ fontSize: 12, fontWeight: 600, color: '#A226B8' }}>
                Edit Plan →
              </Link>
            </div>
            <pre
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: 11,
                lineHeight: 1.5,
                whiteSpace: 'pre-wrap',
                color: '#282524',
                background: '#FFFFFF',
                border: '1px solid #E7E3DF',
                borderRadius: 10,
                padding: 12,
                maxHeight: 270,
                overflowY: 'auto',
              }}
            >
              {briefText}
            </pre>
            <div style={{ fontSize: 11.5, color: '#736C67', marginTop: 8 }}>
              {TEMPLES.filter((t) => plan.templeIds.includes(t.id)).length} temple cities • {plan.spotIds.length} nearby 40 km spots ready for our team to book.
            </div>
          </div>

          <div className="card" style={{ padding: 24, borderColor: '#EDDAB0', background: '#FFFFFF' }}>
            <span className="eyebrow eyebrow-gold" style={{ marginBottom: 12 }}>
              Direct Contact Details
            </span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, marginBottom: 14 }}>
              Reach Our Concierge Desk
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Dedicated space left for client phone number */}
              <div
                style={{
                  background: '#FDF0FF',
                  border: '1.5px dashed #A226B8',
                  borderRadius: 12,
                  padding: '14px 16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, fontWeight: 700, color: '#50065E', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <Phone size={14} /> Primary Contact Number (Client Space)
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#282524', marginTop: 6, letterSpacing: '0.03em' }}>
                  +91 ____-______
                </div>
                <div style={{ fontSize: 11.5, color: '#736C67', marginTop: 4 }}>
                  Placeholder reserved for client phone number before launch.
                </div>
              </div>

              <div
                style={{
                  background: '#F9F5ED',
                  border: '1px dashed #C3A560',
                  borderRadius: 12,
                  padding: '12px 16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, fontWeight: 700, color: '#6E5729', textTransform: 'uppercase' }}>
                  <MessageCircle size={14} /> International WhatsApp (Client Space)
                </div>
                <div style={{ fontSize: 15.5, fontWeight: 600, color: '#282524', marginTop: 4 }}>
                  +91 ____-______
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: '#55504C' }}>
                <Mail size={16} color="#811994" />
                <span>[client-support@yourdomain.com]</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#55504C' }}>
                <MapPin size={16} color="#811994" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>[Client Office Street Address], Tamil Nadu, India</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#736C67' }}>
                <Clock size={15} color="#A78B4D" />
                <span>Support Hours: Mon – Sun, 7:00 AM – 9:00 PM IST</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        @media (max-width: 920px) {
          .contact-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
