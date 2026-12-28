import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  Send,
  Clock,
  Copy,
  Globe,
  ShieldCheck,
  AlertCircle,
  Download,
} from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { EXPERIENCE_CATEGORIES, EXPERIENCES } from '../data/experiences';
import { WORLD_COUNTRIES } from '../data/flights';
import { useTrip } from '../context/TripContext';
import { OWNER_CONFIG, buildWhatsAppUrl } from '../config/owner';
import { downloadTravelReceipt, generateReceiptId } from '../utils/receipt';
import { submitTravelEnquiry, type EnquiryResult } from '../services/travelApi';

export const ContactPage: React.FC = () => {
  const location = useLocation();
  const passedExperience = (location.state as { experience?: string } | null)?.experience;
  const { plan, budget, currency, formatPrice, buildEnquirySummary, showToast } = useTrip();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('United States');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('All 4 Heritage Cities');
  const [experienceType, setExperienceType] = useState(passedExperience || 'Cultural & Heritage');
  const [travelers, setTravelers] = useState(plan.travelers);
  const [travelPeriod, setTravelPeriod] = useState(plan.travelDate || '');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [receiptRef, setReceiptRef] = useState<string>(() => generateReceiptId());

  const itinerarySummary = useMemo(() => buildEnquirySummary(), [plan, budget, currency]);
  const activeRef = result?.ref || receiptRef;

  const fullFormattedText = useMemo(
    () =>
      [
        `DISCOVER TAMIL NADU — BOOKING REQUEST (${activeRef})`,
        `Name: ${fullName || '-'}`,
        `Email: ${email || '-'}`,
        `Country: ${country}`,
        `Phone / WhatsApp: ${phone || '-'}`,
        `Destination Interest: ${destination}`,
        `Experience Type: ${experienceType}`,
        `Travellers: ${travelers}`,
        `Preferred Travel Period: ${travelPeriod || 'Flexible'}`,
        message ? `\nAdditional Message:\n${message}` : '',
        '\n---\n' + itinerarySummary,
      ].join('\n'),
    [activeRef, fullName, email, country, phone, destination, experienceType, travelers, travelPeriod, message, itinerarySummary]
  );

  const triggerDownloadReceipt = (refId = activeRef) => {
    const destNames = TEMPLES.filter((t) => plan.templeIds.includes(t.id)).map((t) => `${t.city} — ${t.name}`);
    const spotNames = TEMPLES.flatMap((t) =>
      t.nearbySpots.filter((s) => plan.spotIds.includes(s.id)).map((s) => `${s.name} (${s.distanceKm} km)`)
    );
    const expNames = EXPERIENCES.filter((e) => plan.experienceIds.includes(e.id)).map((e) => e.title);

    downloadTravelReceipt({
      referenceId: refId,
      issuedAt: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
      customerName: fullName.trim() || 'Valued Guest',
      customerEmail: email.trim(),
      customerCountry: country,
      customerPhone: phone.trim(),
      destination,
      experienceType,
      travelers,
      travelPeriod: travelPeriod || 'Flexible',
      estimatedDays: budget.estimatedDays,
      currency,
      estimatedTotalFormatted: formatPrice(budget.grandTotalINR),
      perPersonFormatted: formatPrice(budget.perPersonTotalINR),
      destinationsList: destNames,
      spotsList: spotNames,
      experiencesList: expNames,
      message: message.trim(),
    });
    showToast(`Receipt ${refId} downloaded! Open it to print or save as PDF.`);
  };

  const whatsappHref = useMemo(() => buildWhatsAppUrl(fullFormattedText), [fullFormattedText]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullFormattedText);
      showToast('Complete travel enquiry copied to clipboard.');
    } catch {
      showToast('Please select and copy the enquiry summary manually.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please complete all required fields (Full Name, Email, and Phone with country code).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitTravelEnquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        country,
        phone: phone.trim(),
        destination,
        experienceType,
        travelers,
        travelPeriod: travelPeriod || 'Flexible',
        message: message.trim(),
        itinerarySummary,
      });
      const newRef = res.ref || receiptRef;
      setReceiptRef(newRef);
      setResult(res);
      showToast('Booking request ready! Tap WhatsApp to notify the owner & download your receipt.');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Something went wrong while preparing your enquiry. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:enquiries@yourdomain.com?subject=${encodeURIComponent(
    `India Travel Enquiry — ${destination} (${fullName || 'Guest'})`
  )}&body=${encodeURIComponent(fullFormattedText)}`;

  return (
    <div className="animate-fade-up">
      <section
        style={{
          background: 'linear-gradient(180deg, #F1EAE0 0%, #FAF7F2 100%)',
          borderBottom: '1px solid #E5DDD0',
          padding: '56px 0 42px',
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Contact Us</span>
          </div>
          <span className="eyebrow">Personal Travel Enquiry</span>
          <h1 className="section-title" style={{ marginTop: 12 }}>
            Plan Your Journey With Our Travel Desk
          </h1>
          <p className="section-subtitle" style={{ marginTop: 10 }}>
            Share your preferred destinations, experiences, group size, and travel period. Whether you are visiting India for the first time or returning to explore deeper, we respond with clear, personal guidance.
          </p>
        </div>
      </section>

      <div className="container section">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.55fr) minmax(300px, 1fr)',
            gap: 30,
            alignItems: 'start',
          }}
          className="contact-layout"
        >
          {/* Enquiry Form */}
          <div className="card" style={{ padding: '32px 34px' }}>
            {result ? (
              <div style={{ textAlign: 'center', padding: '18px 8px' }}>
                <CheckCircle2 size={48} color="#1F5138" style={{ margin: '0 auto 14px' }} />
                {result.ref && (
                  <span className="badge badge-lowest" style={{ marginBottom: 10 }}>
                    Reference: {result.ref}
                  </span>
                )}
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 500, marginBottom: 10 }}>
                  {result.mode === 'backend-api'
                    ? 'Thank You — Your Enquiry Is Received'
                    : 'Your Travel Enquiry Summary Is Ready'}
                </h2>
                <p style={{ fontSize: 14.5, color: '#43403B', maxWidth: 520, margin: '0 auto 20px', lineHeight: 1.65 }}>
                  {result.message}
                </p>

                <pre
                  style={{
                    background: '#FAF7F2',
                    border: '1px solid #E5DDD0',
                    borderRadius: 10,
                    padding: 16,
                    textAlign: 'left',
                    fontSize: 12,
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    color: '#1E1D1B',
                    maxHeight: 280,
                    overflowY: 'auto',
                    marginBottom: 20,
                  }}
                >
                  {fullFormattedText}
                </pre>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{ background: '#1F7A4D', color: '#FFFFFF', border: '1px solid #1F7A4D' }}
                  >
                    <MessageCircle size={16} /> Send to Owner on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={() => triggerDownloadReceipt(activeRef)}
                  >
                    <Download size={16} /> Download Receipt
                  </button>
                  <a href={mailtoHref} className="btn btn-primary">
                    <Mail size={15} /> Email App
                  </a>
                  <button type="button" className="btn btn-soft" onClick={handleCopy}>
                    <Copy size={15} /> Copy Summary
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => setResult(null)}>
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 500 }}>
                  Travel Enquiry Form
                </h2>

                {errorMsg && (
                  <div
                    role="alert"
                    style={{
                      background: '#FBF1F1',
                      border: '1px solid #E2B4B4',
                      color: '#9B2C2C',
                      borderRadius: 8,
                      padding: '12px 14px',
                      fontSize: 13.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <AlertCircle size={17} /> {errorMsg}
                  </div>
                )}

                <div className="grid-2">
                  <div>
                    <label className="label" htmlFor="enq-name">Full Name *</label>
                    <input
                      id="enq-name"
                      required
                      type="text"
                      className="input"
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="enq-email">Email Address *</label>
                    <input
                      id="enq-email"
                      required
                      type="email"
                      className="input"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="label" htmlFor="enq-country">Country *</label>
                    <div style={{ position: 'relative' }}>
                      <Globe size={15} color="#6C675F" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                      <select
                        id="enq-country"
                        className="select"
                        style={{ paddingLeft: 36 }}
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
                  <div>
                    <label className="label" htmlFor="enq-phone">Phone Number (with Country Code) *</label>
                    <input
                      id="enq-phone"
                      required
                      type="tel"
                      className="input"
                      placeholder="+1 / +44 / +61 / +49 ..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="label" htmlFor="enq-dest">Interested Destination</label>
                    <select
                      id="enq-dest"
                      className="select"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    >
                      <option>All 4 Heritage Cities</option>
                      {TEMPLES.map((t) => (
                        <option key={t.id} value={`${t.city} — ${t.name}`}>
                          {t.city} — {t.name}
                        </option>
                      ))}
                      <option>Tamil Nadu &amp; Wider South India</option>
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="enq-exp">Type of Experience</label>
                    <select
                      id="enq-exp"
                      className="select"
                      value={experienceType}
                      onChange={(e) => setExperienceType(e.target.value)}
                    >
                      {EXPERIENCE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                      <option value="Custom Multi-Interest Journey">Custom Multi-Interest Journey</option>
                    </select>
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="label" htmlFor="enq-travellers">Number of Travellers</label>
                    <select
                      id="enq-travellers"
                      className="select"
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Traveller' : 'Travellers'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="enq-period">Preferred Travel Period</label>
                    <input
                      id="enq-period"
                      type="text"
                      className="input"
                      placeholder="e.g., November 2027 (7–10 days)"
                      value={travelPeriod}
                      onChange={(e) => setTravelPeriod(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="label" htmlFor="enq-msg">Additional Message</label>
                  <textarea
                    id="enq-msg"
                    rows={4}
                    className="textarea"
                    placeholder="Share your pace, dietary preferences, language preference, mobility needs, or questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="submit" disabled={submitting} className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                    <Send size={16} />
                    {submitting ? 'Preparing Request...' : 'Confirm & Send via WhatsApp'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-gold btn-lg"
                    onClick={() => triggerDownloadReceipt(activeRef)}
                  >
                    <Download size={16} /> Download Receipt
                  </button>
                </div>

                <div style={{ fontSize: 12, color: '#1F5138', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ShieldCheck size={14} /> Privacy respected — your booking request goes directly to the owner ({OWNER_CONFIG.displayWhatsApp}) via WhatsApp and you can download your receipt anytime.
                </div>
              </form>
            )}
          </div>

          {/* Sidebar: Contact details + Itinerary Shortlist */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div className="card" style={{ padding: 26, borderTop: '3px solid #C6A46D' }}>
              <span className="eyebrow eyebrow-gold" style={{ marginBottom: 12 }}>Direct Contact</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500, marginBottom: 16 }}>
                International Travel Desk
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ background: '#F6F1E9', border: '1px dashed #B08D57', borderRadius: 10, padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, fontWeight: 700, color: '#7B5F35', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <Phone size={13} /> Primary Contact Number
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#142C24', marginTop: 4 }}>
                    +91 ____-______
                  </div>
                </div>

                <div style={{ background: '#EDF2EF', border: '1px dashed #386857', borderRadius: 10, padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, fontWeight: 700, color: '#1D3E33', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <MessageCircle size={13} /> International WhatsApp
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#142C24', marginTop: 4 }}>
                    +91 ____-______
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: '#43403B' }}>
                  <Mail size={16} color="#1D3E33" />
                  <span>[enquiries@yourdomain.com]</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#43403B' }}>
                  <MapPin size={16} color="#1D3E33" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>[Office Address], Tamil Nadu, India</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#6C675F' }}>
                  <Clock size={15} color="#997743" />
                  <span>Mon – Sun, 07:00 – 21:00 IST (GMT+5:30)</span>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 22, background: '#F6F1E9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <strong style={{ fontSize: 14, color: '#142C24' }}>Attached Trip Shortlist</strong>
                <Link to="/planner" style={{ fontSize: 12, fontWeight: 600, color: '#7B5F35' }}>Edit →</Link>
              </div>
              <pre
                style={{
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  fontSize: 11,
                  lineHeight: 1.5,
                  whiteSpace: 'pre-wrap',
                  color: '#1E1D1B',
                  background: '#FFFFFF',
                  border: '1px solid #E5DDD0',
                  borderRadius: 8,
                  padding: 12,
                  maxHeight: 240,
                  overflowY: 'auto',
                }}
              >
                {itinerarySummary}
              </pre>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) {
          .contact-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
