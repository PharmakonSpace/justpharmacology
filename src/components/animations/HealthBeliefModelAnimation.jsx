import React, { useState } from 'react';
import {
  ShieldAlert,
  TrendingUp,
  BellRing,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Sparkles,
  CalendarClock,
  RotateCcw,
  Users
} from 'lucide-react';

const BARRIER_CASES = [
  {
    id: 'silent-bp',
    title: 'Asymptomatic Hypertension',
    patientQuote: '"I feel completely fine—why should I take a daily blood pressure pill if nothing hurts?"',
    primaryGap: 'Low Perceived Susceptibility & Severity',
    barrierType: 'Belief / Risk Perception',
    options: [
      {
        id: 'scare',
        label: 'Warn dramatically about sudden stroke',
        good: false,
        feedback:
          'Exaggerating fear without clear context can trigger avoidance or defensiveness. Accurate, personalized risk communication is more effective.'
      },
      {
        id: 'explain',
        label: 'Explain silent vascular strain & treatment benefit',
        good: true,
        feedback:
          'Strong fit! Clarifying how high pressure quietly strains vessels over time—and how the pill protects heart and kidneys—addresses susceptibility and benefits.'
      },
      {
        id: 'lecture',
        label: 'Tell them non-adherence shows poor willpower',
        good: false,
        feedback:
          'Blaming willpower ignores how symptom-free conditions lower perceived susceptibility.'
      }
    ]
  },
  {
    id: 'inhaler-stigma',
    title: 'Public Inhaler Embarrassment',
    patientQuote: '"I avoid carrying my rescue inhaler at work because I feel awkward using it in front of coworkers."',
    primaryGap: 'Emotional / Social Barrier',
    barrierType: 'Stigma & Subjective Norms',
    options: [
      {
        id: 'address',
        label: 'Normalize symptom control & co-design discreet routine',
        good: true,
        feedback:
          'Optimal match! Addressing emotional/social barriers and subjective norms reduces stigma while supporting confidence (self-efficacy).'
      },
      {
        id: 'repeat',
        label: 'Repeat the pharmacology of bronchodilation',
        good: false,
        feedback:
          'The patient already knows the inhaler helps; the obstacle is social embarrassment, not missing mechanism knowledge.'
      },
      {
        id: 'ignore',
        label: 'Tell them to just get over feeling embarrassed',
        good: false,
        feedback:
          'Dismissing emotional barriers leaves the real-world obstacle intact and reduces trust.'
      }
    ]
  },
  {
    id: 'cost-schedule',
    title: 'Complex & Costly Regimen',
    patientQuote: '"Three pills at different times cost too much and I keep missing the afternoon dose at work."',
    primaryGap: 'Financial & Logistical Barriers',
    barrierType: 'Cost + Schedule Complexity',
    options: [
      {
        id: 'simplify',
        label: 'Review affordable options & simplify schedule with team',
        good: true,
        feedback:
          'Best response! Exploring lower-cost alternatives with the prescriber/pharmacist and pairing a simpler routine with a cue directly lowers barriers.'
      },
      {
        id: 'stop',
        label: 'Advise dropping the afternoon dose on their own',
        good: false,
        feedback:
          'Patients should never alter prescribed regimens without consulting an appropriate health professional.'
      },
      {
        id: 'alarm-only',
        label: 'Only tell them to set more phone alarms',
        good: false,
        feedback:
          'Reminders help with cues to action, but they do not fix prescription cost or clinical regimen complexity.'
      }
    ]
  }
];

const IF_THEN_TEMPLATES = [
  {
    id: 'walk',
    cue: 'If it is 7:00 a.m. on Tuesday and Thursday',
    action: 'then I will put on my sneakers and walk for 20 minutes.',
    constructs: 'Links morning time cue + manageable step to boost self-efficacy.'
  },
  {
    id: 'meds',
    cue: 'If I pour my morning glass of water after brushing my teeth',
    action: 'then I will take my prescribed morning tablet from the organizer.',
    constructs: 'Attaches a reliable daily cue to a clear, low-friction action.'
  },
  {
    id: 'pharmacy',
    cue: 'If my prescription bottle has 5 days of supply remaining',
    action: 'then I will message the clinic or pharmacy to review refill or cost options.',
    constructs: 'Prevents last-minute access barriers before running out.'
  }
];

export default function HealthBeliefModelAnimation() {
  const [activeTab, setActiveTab] = useState('model');
  const [susceptibility, setSusceptibility] = useState(55);
  const [severity, setSeverity] = useState(65);
  const [benefits, setBenefits] = useState(70);
  const [barriers, setBarriers] = useState(50);
  const [selfEfficacy, setSelfEfficacy] = useState(60);
  const [hasCue, setHasCue] = useState(true);

  const [caseId, setCaseId] = useState('silent-bp');
  const [chosenOption, setChosenOption] = useState(null);
  const [planId, setPlanId] = useState('walk');

  const perceivedThreat = Math.round((susceptibility + severity) / 2);
  const netBenefit = benefits - barriers;
  const cueBonus = hasCue ? 12 : 0;
  const actionScore = Math.max(
    0,
    Math.min(100, Math.round(perceivedThreat * 0.3 + (netBenefit + 50) * 0.35 + selfEfficacy * 0.25 + cueBonus))
  );

  const actionOutlook =
    actionScore >= 68
      ? {
          label: 'High Likelihood of Action',
          color: '#0d9488',
          bg: '#f0fdfa',
          border: '#99f6e4',
          note: 'Perceived threat feels relevant, expected benefits outweigh barriers, and confidence + cues support follow-through.'
        }
      : actionScore >= 45
      ? {
          label: 'Moderate / Fragile Intention–Behavior Gap',
          color: '#d97706',
          bg: '#fffbeb',
          border: '#fde68a',
          note: 'The person may intend to act, yet barriers, low confidence, or missing cues can still stall consistent behavior.'
        }
      : {
          label: 'Low Likelihood of Action',
          color: '#dc2626',
          bg: '#fef2f2',
          border: '#fecaca',
          note: 'Barriers outweigh benefits or perceived risk feels distant. Lower practical obstacles and build smaller achievable steps.'
        };

  const activeCase = BARRIER_CASES.find((c) => c.id === caseId) || BARRIER_CASES[0];
  const selectedOpt = activeCase.options.find((o) => o.id === chosenOption);
  const activePlan = IF_THEN_TEMPLATES.find((p) => p.id === planId) || IF_THEN_TEMPLATES[0];

  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: 'clamp(14px, 3vw, 24px)',
        boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.05)',
        color: '#0f172a',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          paddingBottom: '16px',
          borderBottom: '1px solid #f1f5f9',
          marginBottom: '18px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
              display: 'grid',
              placeItems: 'center',
              color: '#1d4ed8'
            }}
          >
            <TrendingUp size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              Health Belief Model: Belief-to-Action Simulator
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Test the 6 HBM constructs, diagnose patient barriers, and build if–then plans
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'model', label: '1. 6-Construct Simulator', icon: Sliders },
            { id: 'barriers', label: '2. Barrier Clinic', icon: ShieldAlert },
            { id: 'plans', label: '3. If–Then & Context', icon: CalendarClock }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 12px',
                  borderRadius: '8px',
                  fontSize: '12.5px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  border: active ? '1px solid #1d4ed8' : '1px solid #e2e8f0',
                  background: active ? '#1d4ed8' : '#f8fafc',
                  color: active ? '#ffffff' : '#334155'
                }}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 6-Construct Interactive Simulator */}
      {activeTab === 'model' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
            gap: '16px'
          }}
        >
          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '11px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', fontWeight: '700' }}>Adjust HBM Beliefs</span>
              <button
                type="button"
                onClick={() => {
                  setSusceptibility(55);
                  setSeverity(65);
                  setBenefits(70);
                  setBarriers(50);
                  setSelfEfficacy(60);
                  setHasCue(true);
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#64748b',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>

            {[
              { label: 'Perceived Susceptibility', val: susceptibility, set: setSusceptibility, color: '#0284c7' },
              { label: 'Perceived Severity', val: severity, set: setSeverity, color: '#0369a1' },
              { label: 'Perceived Benefits', val: benefits, set: setBenefits, color: '#0d9488' },
              { label: 'Perceived Barriers (Costs)', val: barriers, set: setBarriers, color: '#e11d48' },
              { label: 'Self-Efficacy (Confidence)', val: selfEfficacy, set: setSelfEfficacy, color: '#7c3aed' }
            ].map((ctrl) => (
              <div key={ctrl.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '2px' }}>
                  <strong style={{ color: '#1e293b' }}>{ctrl.label}</strong>
                  <span style={{ color: ctrl.color, fontWeight: '700' }}>{ctrl.val}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={ctrl.val}
                  onChange={(e) => ctrl.set(Number(e.target.value))}
                  style={{ width: '100%', accentColor: ctrl.color }}
                />
              </div>
            ))}

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12.5px',
                fontWeight: '600',
                paddingTop: '4px',
                cursor: 'pointer'
              }}
            >
              <input
                type="checkbox"
                checked={hasCue}
                onChange={(e) => setHasCue(e.target.checked)}
                style={{ accentColor: '#1d4ed8', width: '16px', height: '16px' }}
              />
              <BellRing size={15} color="#1d4ed8" />
              Cue to Action Present (reminder / visual organizer)
            </label>
          </div>

          {/* Readout Panel */}
          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px'
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '10px' }}>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>PERCEIVED THREAT</div>
                <div style={{ fontSize: '20px', fontWeight: '800', color: '#0369a1' }}>{perceivedThreat}%</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Susceptibility + Severity</div>
              </div>
              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '10px' }}>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>NET GAIN BALANCE</div>
                <div
                  style={{
                    fontSize: '20px',
                    fontWeight: '800',
                    color: netBenefit >= 0 ? '#0d9488' : '#e11d48'
                  }}
                >
                  {netBenefit >= 0 ? `+${netBenefit}` : netBenefit}%
                </div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Benefits − Barriers</div>
              </div>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', fontWeight: '700', marginBottom: '6px' }}>
                <span>Estimated Readiness to Act</span>
                <span style={{ color: actionOutlook.color }}>{actionScore}%</span>
              </div>
              <div style={{ width: '100%', height: '10px', borderRadius: '999px', background: '#e2e8f0', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${actionScore}%`,
                    height: '100%',
                    background: actionOutlook.color,
                    transition: 'width 0.25s ease'
                  }}
                />
              </div>
            </div>

            <div
              style={{
                background: actionOutlook.bg,
                border: `1px solid ${actionOutlook.border}`,
                borderRadius: '10px',
                padding: '12px'
              }}
            >
              <div style={{ fontWeight: '800', fontSize: '13.5px', color: actionOutlook.color, marginBottom: '4px' }}>
                {actionOutlook.label}
              </div>
              <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.45 }}>{actionOutlook.note}</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Barrier Clinic */}
      {activeTab === 'barriers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {BARRIER_CASES.map((c) => {
              const active = c.id === caseId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCaseId(c.id);
                    setChosenOption(null);
                  }}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1px solid #1d4ed8' : '1px solid #e2e8f0',
                    background: active ? '#eff6ff' : '#ffffff',
                    color: active ? '#1d4ed8' : '#334155'
                  }}
                >
                  {c.title}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
              <strong style={{ fontSize: '14.5px' }}>{activeCase.title}</strong>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  background: '#fee2e2',
                  color: '#b91c1c'
                }}
              >
                {activeCase.primaryGap}
              </span>
            </div>

            <blockquote
              style={{
                margin: '0 0 14px',
                padding: '10px 14px',
                background: '#ffffff',
                borderLeft: '3px solid #1d4ed8',
                borderRadius: '6px',
                fontSize: '13px',
                color: '#1e293b',
                fontStyle: 'italic'
              }}
            >
              {activeCase.patientQuote}
            </blockquote>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(190px, 100%), 1fr))', gap: '10px' }}>
              {activeCase.options.map((opt) => {
                const chosen = chosenOption === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChosenOption(opt.id)}
                    style={{
                      textAlign: 'left',
                      padding: '11px 12px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      border: chosen
                        ? opt.good
                          ? '1.5px solid #16a34a'
                          : '1.5px solid #d97706'
                        : '1px solid #cbd5e1',
                      background: chosen ? (opt.good ? '#f0fdf4' : '#fffbeb') : '#ffffff',
                      color: '#0f172a',
                      fontWeight: '700',
                      fontSize: '12.5px'
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {selectedOpt && (
              <div
                style={{
                  marginTop: '14px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: selectedOpt.good ? '#f0fdf4' : '#fffbeb',
                  border: selectedOpt.good ? '1px solid #bbf7d0' : '1px solid #fde68a',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: '#1e293b'
                }}
              >
                {selectedOpt.good ? (
                  <CheckCircle2 size={18} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />
                ) : (
                  <AlertTriangle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                )}
                <span>{selectedOpt.feedback}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: If-Then Plans & Model Limitations */}
      {activeTab === 'plans' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {IF_THEN_TEMPLATES.map((tpl, idx) => {
              const active = tpl.id === planId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setPlanId(tpl.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1px solid #0d9488' : '1px solid #e2e8f0',
                    background: active ? '#0d9488' : '#ffffff',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  If–Then Plan #{idx + 1}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f0fdfa', border: '1px solid #99f6e4', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#0f766e', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} /> GOLLWITZER IMPLEMENTATION INTENTION
            </div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', lineHeight: 1.5 }}>
              <span style={{ color: '#0369a1' }}>{activePlan.cue}</span>,{' '}
              <span style={{ color: '#0f766e' }}>{activePlan.action}</span>
            </div>
            <div style={{ marginTop: '8px', fontSize: '12.5px', color: '#334155' }}>{activePlan.constructs}</div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
              gap: '10px'
            }}
          >
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px' }}>
              <div style={{ fontWeight: '800', fontSize: '12.5px', color: '#1d4ed8', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Users size={14} /> Beyond HBM: Subjective Norms
              </div>
              <div style={{ fontSize: '12px', color: '#334155', lineHeight: 1.45 }}>
                Theory of Planned Behavior (Ajzen) highlights how family, cultural, and community expectations shape decisions beyond individual cost–benefit beliefs.
              </div>
            </div>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px' }}>
              <div style={{ fontWeight: '800', fontSize: '12.5px', color: '#7c3aed', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <ShieldAlert size={14} /> Beyond HBM: Fear & Emotion
              </div>
              <div style={{ fontSize: '12px', color: '#334155', lineHeight: 1.45 }}>
                Protection Motivation Theory notes that fear and threat-related emotions interact with coping confidence—accurate, supportive framing outperforms scare tactics.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
