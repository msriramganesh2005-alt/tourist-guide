import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  FileCheck2,
  PlaneLanding,
  ShieldCheck,
  Sparkles,
  Check,
  Clock,
  ArrowRight,
} from 'lucide-react';
import {
  AUTHORIZED_AIRPORTS,
  OFFICIAL_VISA_URL,
  VISA_DOCUMENT_CHECKLIST,
  VISA_STEPS,
  VISA_TIERS,
} from '../data/visa';
import { useTrip } from '../context/TripContext';

export const VisaPage: React.FC = () => {
  const { plan, updatePlan, formatPrice, showToast } = useTrip();
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);

  const toggleStep = (key: string) => {
    setCompletedSteps((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  const selectVisaBudget = (feeINR: number, label: string) => {
    updatePlan({ includeVisaFee: feeINR > 0, visaTierINR: feeINR });
    showToast(feeINR > 0 ? `Added ${label} to your Trip Budget` : 'Marked as Indian/OCI (No Visa Fee)');
  };

  const pct = Math.round((completedSteps.length / VISA_STEPS.length) * 100);

  return (
    <div className="container animate-fade-up" style={{ paddingTop: 26, paddingBottom: 32 }}>
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>/</span> <span>India Tourist Visa Steps</span>
      </div>

      {/* Header */}
      <div
        className="card"
        style={{
          padding: '32px 30px',
          marginBottom: 28,
          background: 'linear-gradient(125deg, #3F004C 0%, #600D70 60%, #811994 100%)',
          color: '#FFFFFF',
          border: 'none',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
          <div style={{ maxWidth: 680 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(228,200,135,0.2)',
                border: '1px solid rgba(228,200,135,0.45)',
                color: '#F5ECD8',
                fontSize: 11.5,
                fontWeight: 600,
                padding: '5px 12px',
                borderRadius: 999,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: 12,
              }}
            >
              <FileCheck2 size={13} color="#E4C887" /> Separate Visa Guide Page
            </span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.6vw, 42px)', fontWeight: 700, lineHeight: 1.15 }}>
              India Tourist Visa (e-Visa) — Complete 6-Step Guide
            </h1>
            <p style={{ fontSize: 15, color: '#EAE1EB', lineHeight: 1.65, marginTop: 10 }}>
              Visiting Tamil Nadu from abroad? Follow this clear, official step-by-step roadmap to obtain your Indian e-Tourist Visa in 24–72 hours, prepare exact documents, and breeze through Chennai (MAA) or Trichy (TRZ) immigration.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'stretch' }}>
            <Link
              to="/contact"
              onClick={() => updatePlan({ conciergeServices: { ...plan.conciergeServices, visaAssistance: true } })}
              className="btn btn-gold btn-lg"
            >
              Have Our Team Assist With Visa →
            </Link>
            <a
              href={OFFICIAL_VISA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.38)' }}
            >
              Official Govt Portal
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        {/* Interactive Progress Bar */}
        <div style={{ marginTop: 22, background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
            <span>Your Visa Progress Tracker ({completedSteps.length} of {VISA_STEPS.length} steps checked)</span>
            <strong style={{ color: '#E4C887' }}>{pct}% Complete</strong>
          </div>
          <div style={{ height: 8, background: 'rgba(255,255,255,0.2)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: '#E4C887', transition: 'width 260ms ease' }} />
          </div>
        </div>
      </div>

      {/* Visa Fee Tiers — linked straight into Trip Budget */}
      <section style={{ marginBottom: 34 }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 25, fontWeight: 600, marginBottom: 14 }}>
          Choose Your Visa Tier (Add Directly to Trip Budget)
        </h2>
        <div className="grid-4">
          {VISA_TIERS.map((tier) => {
            const active =
              tier.feeINR === 0 ? !plan.includeVisaFee : plan.includeVisaFee && plan.visaTierINR === tier.feeINR;
            return (
              <div
                key={tier.id}
                className="card"
                style={{
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  borderColor: active ? '#A226B8' : undefined,
                  background: active ? '#FDF0FF' : '#FFFFFF',
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#811994', textTransform: 'uppercase' }}>
                  {tier.validity}
                </div>
                <h3 style={{ fontSize: 16.5, fontWeight: 600 }}>{tier.label}</h3>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#282524' }}>
                  {tier.feeINR === 0 ? 'FREE' : formatPrice(tier.feeINR)}
                  {tier.feeUSD > 0 && (
                    <span style={{ fontSize: 12, fontWeight: 500, color: '#736C67', marginLeft: 6 }}>
                      (~${tier.feeUSD} USD)
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 12.5, color: '#55504C', lineHeight: 1.5 }}>{tier.bestFor}</p>
                <button
                  type="button"
                  className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
                  style={{ marginTop: 'auto' }}
                  onClick={() => selectVisaBudget(tier.feeINR, tier.label)}
                >
                  {active && <Check size={14} />}
                  {active ? 'Included in Budget' : 'Use in Budget'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main 2-col layout: 6 Steps + Sidebar Checklist */}
      <div
        style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(290px, 1fr)', gap: 26, alignItems: 'start' }}
        className="visa-layout"
      >
        {/* 6 Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {VISA_STEPS.map((step) => {
            const done = completedSteps.includes(step.checklistKey);
            return (
              <article
                key={step.stepNumber}
                className="card"
                style={{
                  padding: '22px 24px',
                  borderLeft: done ? '4px solid #2D6640' : '4px solid #DFB2E7',
                  background: done ? '#F6FBF7' : '#FFFFFF',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: done ? '#2D6640' : '#50065E',
                        color: '#FFFFFF',
                        fontWeight: 700,
                        fontSize: 15,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {done ? <Check size={18} /> : step.stepNumber}
                    </div>
                    <div>
                      <h3 style={{ fontSize: 18, fontWeight: 600, color: '#282524' }}>{step.title}</h3>
                      <div style={{ fontSize: 13, color: '#736C67', marginTop: 2 }}>{step.subtitle}</div>
                    </div>
                  </div>

                  <span className="badge badge-gold" style={{ flexShrink: 0 }}>
                    <Clock size={11} /> {step.duration}
                  </span>
                </div>

                <ul style={{ listStyle: 'none', marginTop: 14, paddingLeft: 50, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {step.details.map((d) => (
                    <li key={d} style={{ fontSize: 14, color: '#55504C', lineHeight: 1.6, display: 'flex', gap: 8 }}>
                      <span style={{ color: '#A226B8', fontWeight: 700 }}>•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    marginTop: 14,
                    marginLeft: 50,
                    background: '#F9F5ED',
                    border: '1px solid #EDDAB0',
                    borderRadius: 10,
                    padding: '10px 14px',
                    fontSize: 12.5,
                    color: '#523D16',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                  }}
                >
                  <Sparkles size={14} color="#8B713B" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Pro Tip:</strong> {step.tip}</span>
                </div>

                <div style={{ marginTop: 14, paddingLeft: 50 }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${done ? 'btn-soft' : 'btn-outline'}`}
                    onClick={() => toggleStep(step.checklistKey)}
                  >
                    {done ? <CheckCircle2 size={15} color="#2D6640" /> : <Circle size={15} />}
                    {done ? 'Step Completed' : 'Mark Step as Done'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sidebar: Document Checklist & Authorized Airports */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 96 }}>
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 600, marginBottom: 6 }}>
              Document Checklist
            </h3>
            <p style={{ fontSize: 12.5, color: '#736C67', marginBottom: 14 }}>
              Tick items as you gather them ({checkedDocs.length}/{VISA_DOCUMENT_CHECKLIST.length} ready)
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {VISA_DOCUMENT_CHECKLIST.map((doc) => {
                const checked = checkedDocs.includes(doc);
                return (
                  <label
                    key={doc}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      fontSize: 13,
                      color: checked ? '#2D6640' : '#55504C',
                      textDecoration: checked ? 'line-through' : 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDoc(doc)}
                      style={{ accentColor: '#2D6640', marginTop: 3, flexShrink: 0 }}
                    />
                    <span>{doc}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 600, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <PlaneLanding size={18} color="#811994" /> Authorized e-Visa Airports
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {AUTHORIZED_AIRPORTS.map((ap) => (
                <div key={ap.code} style={{ background: '#FBF8F5', padding: 12, borderRadius: 10, border: '1px solid #EDE9E5' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                    <strong style={{ fontSize: 14, color: '#50065E' }}>{ap.code} — {ap.name.split(' ')[0]}</strong>
                    <span className="badge badge-lowest" style={{ fontSize: 10 }}>e-Visa OK</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#736C67' }}>{ap.distanceNote}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 20, background: '#FDF0FF', borderColor: '#DFB2E7' }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600, color: '#50065E', marginBottom: 6 }}>
              <ShieldCheck size={17} /> Next Step Ready?
            </div>
            <p style={{ fontSize: 12.5, color: '#55504C', marginBottom: 12 }}>
              Official applications must only be filed at <strong>indianvisaonline.gov.in</strong>. Need help picking arrival flights and hotel addresses for your form?
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Link to="/flights" className="btn btn-primary btn-sm">
                Pick Flights <ArrowRight size={13} />
              </Link>
              <Link to="/hotels" className="btn btn-outline btn-sm">
                Pick Hotels
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .visa-layout { grid-template-columns: 1fr !important; }
          .visa-layout aside { position: static !important; }
        }
      `}</style>
    </div>
  );
};
