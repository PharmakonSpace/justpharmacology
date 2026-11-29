import React, { useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  Compass,
  Layers,
  ShieldAlert,
  Sparkles,
  Target,
  Zap
} from 'lucide-react';

const SDT_NEEDS = [
  {
    id: 'autonomy',
    label: 'Autonomy',
    desc: 'Co-designing realistic exercise or diet choices rather than issuing rigid commands.'
  },
  {
    id: 'competence',
    label: 'Competence',
    desc: 'Supervised practice (e.g., inhaler or glucose meter check) until skills feel natural.'
  },
  {
    id: 'relatedness',
    label: 'Relatedness',
    desc: 'Empathetic listening and respectful partnership without blame or criticism.'
  }
];

const EFFICACY_SOURCES = [
  { id: 'mastery', label: 'Mastery Experience (Successful practice)' },
  { id: 'vicarious', label: 'Vicarious Experience (Observing a peer succeed)' },
  { id: 'verbal', label: 'Verbal Persuasion (Credible, specific feedback)' },
  { id: 'physio', label: 'Physiological Reinterpretation (Normalising mild exertion)' }
];

const HAPA_PHASES = [
  {
    id: 'motivational',
    phase: 'Phase 1 · Motivational',
    title: 'Forming an Intention',
    detail: 'Risk perception, positive outcome expectancies, and action self-efficacy help a patient decide to change.'
  },
  {
    id: 'action-plan',
    phase: 'Phase 2 · Volitional',
    title: 'Action Planning',
    detail: 'Specifies exact details: WHAT behaviour, WHEN, WHERE, and HOW it will happen.'
  },
  {
    id: 'coping-plan',
    phase: 'Phase 2 · Volitional',
    title: 'Coping Planning',
    detail: 'Anticipates predictable barriers (rain, travel, busy shift) and prepares backup responses.'
  },
  {
    id: 'maintenance',
    phase: 'Phase 2 · Volitional',
    title: 'Action Control & Recovery',
    detail: 'Self-monitoring plus recovery self-efficacy to restart smoothly after missed days.'
  }
];

const IF_THEN_TEMPLATES = [
  {
    id: 'medication',
    label: 'Medication Adherence',
    cue: 'IF I finish brushing my teeth at 8:00 AM,',
    action: 'THEN I will take my prescribed morning medication beside my toothbrush.',
    note: 'Habit stacking acts as a reminder cue while keeping the prescribed dose and timing unchanged.'
  },
  {
    id: 'walking',
    label: 'Physical Activity',
    cue: 'IF it is 7:00 AM on Mon / Wed / Fri (or raining outside),',
    action: 'THEN I will walk 20 minutes in the park—or 20 minutes indoors if raining.',
    note: 'Combines Action Planning + Coping Planning so weather never breaks momentum.'
  },
  {
    id: 'followup',
    label: 'Clinic Follow-Up',
    cue: 'IF I receive my clinic reminder text,',
    action: 'THEN I will confirm the slot immediately and note one question to ask.',
    note: 'Eliminates repeated decision fatigue and reduces missed appointments.'
  }
];

export default function HealthMotivationAndBehaviorChangeAnimation() {
  const [activeTab, setActiveTab] = useState('sdt-efficacy');
  const [selectedNeeds, setSelectedNeeds] = useState(['autonomy', 'competence']);
  const [selectedSource, setSelectedSource] = useState('mastery');
  const [basicNeedsMet, setBasicNeedsMet] = useState(true);
  const [threatScore, setThreatScore] = useState(70);
  const [copingScore, setCopingScore] = useState(65);
  const [responseCost, setResponseCost] = useState(30);
  const [activeHapa, setActiveHapa] = useState('action-plan');
  const [selectedPlan, setSelectedPlan] = useState('medication');

  const toggleNeed = (id) => {
    setSelectedNeeds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readinessScore = Math.min(
    100,
    (basicNeedsMet ? 28 : 8) + selectedNeeds.length * 18 + (selectedSource ? 18 : 0)
  );

  const netProtection = copingScore - responseCost * 0.5;
  const pmtOutcome =
    threatScore >= 55 && netProtection < 35
      ? {
          title: 'Maladaptive Response (Avoidance / Denial)',
          color: '#dc2626',
          bg: '#fef2f2',
          border: '#fecaca',
          summary:
            'High fear without adequate coping confidence or affordable access triggers anxiety, denial, or disengagement.'
        }
      : threatScore >= 45 && netProtection >= 35
        ? {
            title: 'Adaptive Protection Motivation',
            color: '#059669',
            bg: '#ecfdf5',
            border: '#a7f3d0',
            summary:
              'Balanced risk awareness paired with strong response efficacy, self-efficacy, and manageable response costs drives protective action.'
          }
        : {
            title: 'Low Perceived Urgency',
            color: '#d97706',
            bg: '#fffbeb',
            border: '#fde68a',
            summary:
              'When perceived severity or vulnerability is low, patients see little reason to prioritise preventive changes yet.'
          };

  const currentHapa = HAPA_PHASES.find((h) => h.id === activeHapa) || HAPA_PHASES[0];
  const currentPlan = IF_THEN_TEMPLATES.find((p) => p.id === selectedPlan) || IF_THEN_TEMPLATES[0];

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
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              display: 'grid',
              placeItems: 'center',
              color: '#16a34a'
            }}
          >
            <Target size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              Health Motivation &amp; Intention–Action Simulator
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Explore Maslow, SDT, Bandura’s Self-Efficacy, Protection Motivation Theory, HAPA, and If–Then planning
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'sdt-efficacy', label: '1. Needs, SDT & Efficacy', icon: Award },
            { id: 'pmt', label: '2. Fear & Protection Lab', icon: ShieldAlert },
            { id: 'hapa', label: '3. HAPA & If–Then Plans', icon: Zap }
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
                  border: active ? '1px solid #16a34a' : '1px solid #e2e8f0',
                  background: active ? '#16a34a' : '#f8fafc',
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

      {/* TAB 1: Maslow + SDT + Self-Efficacy */}
      {activeTab === 'sdt-efficacy' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#334155' }}>
              Toggle Social Determinants (Maslow) &amp; SDT Psychological Needs:
            </span>
            <button
              type="button"
              onClick={() => setBasicNeedsMet((v) => !v)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer',
                border: basicNeedsMet ? '1px solid #16a34a' : '1px solid #dc2626',
                background: basicNeedsMet ? '#f0fdf4' : '#fef2f2',
                color: basicNeedsMet ? '#15803d' : '#b91c1c'
              }}
            >
              Maslow Context: {basicNeedsMet ? 'Food, Housing & Access Supported' : 'Food / Financial Instability Present'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))', gap: '10px' }}>
            {SDT_NEEDS.map((need) => {
              const active = selectedNeeds.includes(need.id);
              return (
                <button
                  key={need.id}
                  type="button"
                  onClick={() => toggleNeed(need.id)}
                  style={{
                    textAlign: 'left',
                    padding: '12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #16a34a' : '1px solid #e2e8f0',
                    background: active ? '#f0fdf4' : '#f8fafc',
                    color: '#0f172a'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '800', color: active ? '#15803d' : '#334155' }}>
                      {need.label}
                    </span>
                    <CheckCircle2 size={15} color={active ? '#16a34a' : '#cbd5e1'} />
                  </div>
                  <div style={{ fontSize: '12px', color: '#475569', lineHeight: 1.45 }}>{need.desc}</div>
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
              Bandura’s Primary Self-Efficacy Source Selected:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              {EFFICACY_SOURCES.map((src) => {
                const active = selectedSource === src.id;
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => setSelectedSource(src.id)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      border: active ? '1px solid #0284c7' : '1px solid #cbd5e1',
                      background: active ? '#e0f2fe' : '#ffffff',
                      color: active ? '#0369a1' : '#334155'
                    }}
                  >
                    {src.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', fontWeight: '800', marginBottom: '6px' }}>
              <span>Autonomous Motivation &amp; Self-Efficacy Readiness</span>
              <span style={{ color: readinessScore >= 70 ? '#16a34a' : '#d97706' }}>{readinessScore}%</span>
            </div>
            <div style={{ height: '10px', borderRadius: '999px', background: '#e2e8f0', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${readinessScore}%`,
                  height: '100%',
                  background: readinessScore >= 70 ? '#16a34a' : '#f59e0b',
                  transition: 'width 240ms ease'
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Protection Motivation Theory */}
      {activeTab === 'pmt' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '12px' }}>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '800', color: '#dc2626', marginBottom: '6px' }}>
                <span>Threat Appraisal (Severity &amp; Vulnerability)</span>
                <span>{threatScore}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={95}
                value={threatScore}
                onChange={(e) => setThreatScore(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#dc2626', cursor: 'pointer' }}
              />
              <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#475569' }}>
                How serious and personally likely the health complication feels.
              </p>
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '800', color: '#059669', marginBottom: '6px' }}>
                <span>Coping Appraisal (Response &amp; Self-Efficacy)</span>
                <span>{copingScore}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={95}
                value={copingScore}
                onChange={(e) => setCopingScore(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#059669', cursor: 'pointer' }}
              />
              <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#475569' }}>
                Belief that the recommended action works and that the patient can do it.
              </p>
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '800', color: '#d97706', marginBottom: '6px' }}>
                <span>Response Costs (Money, Effort, Side Effects)</span>
                <span>{responseCost}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={90}
                value={responseCost}
                onChange={(e) => setResponseCost(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#d97706', cursor: 'pointer' }}
              />
              <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#475569' }}>
                Practical costs, inconvenience, or barriers opposing the protective step.
              </p>
            </div>
          </div>

          <div
            style={{
              background: pmtOutcome.bg,
              border: `1px solid ${pmtOutcome.border}`,
              borderRadius: '12px',
              padding: '14px 16px'
            }}
          >
            <div style={{ fontSize: '14px', fontWeight: '800', color: pmtOutcome.color, marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Activity size={16} /> {pmtOutcome.title}
            </div>
            <p style={{ margin: 0, fontSize: '13px', color: '#1e293b', lineHeight: 1.5 }}>{pmtOutcome.summary}</p>
          </div>
        </div>
      )}

      {/* TAB 3: HAPA & Implementation Intentions */}
      {activeTab === 'hapa' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(175px, 100%), 1fr))', gap: '8px' }}>
            {HAPA_PHASES.map((step) => {
              const active = step.id === activeHapa;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveHapa(step.id)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                    background: active ? '#f0f9ff' : '#f8fafc',
                    color: '#0f172a'
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: '800', color: '#0284c7', marginBottom: '2px' }}>
                    {step.phase}
                  </div>
                  <div style={{ fontSize: '12.5px', fontWeight: '800' }}>{step.title}</div>
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '12px 14px', fontSize: '13px', color: '#0c4a6e' }}>
            <strong>{currentHapa.title}:</strong> {currentHapa.detail}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#0f172a', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Layers size={15} color="#16a34a" /> Gollwitzer’s If–Then Implementation Intention Builder
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {IF_THEN_TEMPLATES.map((tpl) => {
                  const active = tpl.id === selectedPlan;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setSelectedPlan(tpl.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: active ? '1px solid #16a34a' : '1px solid #cbd5e1',
                        background: active ? '#16a34a' : '#ffffff',
                        color: active ? '#ffffff' : '#334155'
                      }}
                    >
                      {tpl.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '10px', marginBottom: '8px' }}>
              <div style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '10px 12px', fontSize: '12.5px' }}>
                <strong style={{ color: '#0284c7' }}>CUE:</strong> {currentPlan.cue}
              </div>
              <div style={{ background: '#ffffff', border: '1px solid #86efac', borderRadius: '8px', padding: '10px 12px', fontSize: '12.5px' }}>
                <strong style={{ color: '#16a34a' }}>ACTION:</strong> {currentPlan.action}
              </div>
            </div>

            <div style={{ fontSize: '12px', color: '#475569', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} color="#16a34a" /> {currentPlan.note}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
