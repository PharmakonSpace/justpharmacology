import React, { useState } from 'react';
import {
  Activity,
  Brain,
  CheckCircle2,
  Compass,
  Flame,
  Hand,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Sparkles
} from 'lucide-react';

const ILLNESS_DIMENSIONS = [
  {
    id: 'identity',
    label: '1. Identity',
    patientA: 'Views lower back discomfort as a temporary mechanical strain alongside intact nerve function.',
    patientB: 'Labels every twinge as a “crumbling spine” and attributes unrelated fatigue to spinal damage.'
  },
  {
    id: 'cause',
    label: '2. Cause',
    patientA: 'Recognises lifting mechanics, deconditioning, and temporary muscle guarding as manageable triggers.',
    patientB: 'Believes permanent irreversible structural wear makes any movement dangerous.'
  },
  {
    id: 'timeline',
    label: '3. Timeline',
    patientA: 'Expects gradual recovery over weeks with pacing and rehabilitation.',
    patientB: 'Assumes pain is permanent and will inevitably worsen year after year.'
  },
  {
    id: 'consequences',
    label: '4. Consequences',
    patientA: 'Adjusts tasks temporarily while maintaining work, family roles, and social routines.',
    patientB: 'Anticipates total disability, job loss, and complete dependence on others.'
  },
  {
    id: 'controllability',
    label: '5. Controllability',
    patientA: 'Feels empowered by graded movement, pacing, physiotherapy, and sleep hygiene.',
    patientB: 'Feels helpless (“Nothing works; only complete rest or surgery can fix this”).'
  }
];

const FEAR_CYCLE_STEPS = [
  {
    title: 'Pain Experience',
    desc: 'Initial musculoskeletal discomfort after lifting or strain.'
  },
  {
    title: 'Threat Interpretation',
    desc: 'Catastrophizing: rumination, magnification, and helplessness.'
  },
  {
    title: 'Fear & Avoidance',
    desc: 'Avoiding bending, walking, exercise, and work to prevent harm.'
  },
  {
    title: 'Physical Deconditioning',
    desc: 'Loss of strength, stamina, joint mobility, and physical confidence.'
  },
  {
    title: 'Increased Disability',
    desc: 'Social withdrawal and distress reinforce fear of movement.'
  }
];

const ADAPTIVE_STEPS = [
  {
    title: 'Accurate Illness Map',
    desc: 'Understand imaging findings vs. real pain biology and safe limits.'
  },
  {
    title: 'Cognitive Reframing',
    desc: 'Challenge catastrophic assumptions and reduce perceived threat.'
  },
  {
    title: 'Graded Activity',
    desc: 'Progressive walking, mobility, and strengthening matched to tolerance.'
  },
  {
    title: 'Descending Inhibition',
    desc: 'Lower threat and confident engagement calm spinal sensitivity.'
  },
  {
    title: 'Restored Function',
    desc: 'Improved endurance, mood, work participation, and quality of life.'
  }
];

const CATASTROPHIZING_CARDS = [
  {
    id: 'rumination',
    title: 'Rumination',
    quote: '“Why is this pain still here? I cannot stop checking my back.”',
    clinicalResponse: 'Acknowledge distress, shift from passive symptom monitoring toward structured pacing and meaningful activity.'
  },
  {
    id: 'magnification',
    title: 'Magnification',
    quote: '“Any twinge means my disc is rupturing and I will end up unable to walk.”',
    clinicalResponse: 'Clarify what MRI findings do and do not mean; distinguish hurt from structural harm.'
  },
  {
    id: 'helplessness',
    title: 'Helplessness',
    quote: '“Nothing I do helps—I have zero control over my body.”',
    clinicalResponse: 'Co-create small, achievable movement goals so the patient experiences personal agency.'
  }
];

export default function IllnessPerceptionAndPainAnimation() {
  const [activeTab, setActiveTab] = useState('gate-control');
  const [nociceptiveInput, setNociceptiveInput] = useState(65);
  const [aBetaInput, setABetaInput] = useState(35);
  const [descendingMode, setDescendingMode] = useState('threat');
  const [selectedDimension, setSelectedDimension] = useState('identity');
  const [pathwayMode, setPathwayMode] = useState('fear');
  const [activeCycleIdx, setActiveCycleIdx] = useState(1);
  const [selectedCatastrophizing, setSelectedCatastrophizing] = useState('rumination');

  const descendingEffect =
    descendingMode === 'calm' ? -24 : descendingMode === 'neutral' ? 0 : 22;
  const netPainSignal = Math.max(
    8,
    Math.min(100, Math.round(nociceptiveInput - aBetaInput * 0.45 + descendingEffect))
  );

  const gateTone =
    netPainSignal >= 70
      ? { label: 'Amplified Dorsal Horn Transmission', color: '#dc2626', bg: '#fef2f2', border: '#fecaca' }
      : netPainSignal >= 40
        ? { label: 'Moderate Modulated Transmission', color: '#d97706', bg: '#fffbeb', border: '#fde68a' }
        : { label: 'Inhibited / Down-Regulated Signal', color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' };

  const activeDim =
    ILLNESS_DIMENSIONS.find((d) => d.id === selectedDimension) || ILLNESS_DIMENSIONS[0];
  const cycleSteps = pathwayMode === 'fear' ? FEAR_CYCLE_STEPS : ADAPTIVE_STEPS;
  const activeCat =
    CATASTROPHIZING_CARDS.find((c) => c.id === selectedCatastrophizing) || CATASTROPHIZING_CARDS[0];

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
              color: '#2563eb'
            }}
          >
            <Brain size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              Illness Perception &amp; Pain Modulation Simulator
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Explore Gate Control modulation, Leventhal’s 5 illness dimensions, catastrophizing, and fear-avoidance recovery
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'gate-control', label: '1. Gate Control Lab', icon: Sliders },
            { id: 'illness-map', label: '2. Leventhal 5 Dimensions', icon: Compass },
            { id: 'fear-avoidance', label: '3. Catastrophizing & Cycle', icon: RefreshCw }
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
                  border: active ? '1px solid #2563eb' : '1px solid #e2e8f0',
                  background: active ? '#2563eb' : '#f8fafc',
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

      {/* TAB 1: Gate Control & Descending Modulation */}
      {activeTab === 'gate-control' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: '12px' }}>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '13px', fontWeight: '800', color: '#b91c1c', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Flame size={15} /> Small Fibres (A-delta / C)
                </span>
                <span style={{ fontSize: '12.5px', fontWeight: '800', color: '#0f172a' }}>{nociceptiveInput}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={95}
                value={nociceptiveInput}
                onChange={(e) => setNociceptiveInput(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#dc2626', cursor: 'pointer' }}
              />
              <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#475569', lineHeight: 1.45 }}>
                Nociceptive signals from peripheral tissue: fast sharp A-delta and slow aching C fibres.
              </p>
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '13px', fontWeight: '800', color: '#0369a1', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Hand size={15} /> Large Fibres (A-beta Touch)
                </span>
                <span style={{ fontSize: '12.5px', fontWeight: '800', color: '#0f172a' }}>{aBetaInput}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                value={aBetaInput}
                onChange={(e) => setABetaInput(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#0284c7', cursor: 'pointer' }}
              />
              <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#475569', lineHeight: 1.45 }}>
                Touch, pressure, or gentle rubbing stimulates A-beta fibres and dampens dorsal horn transmission.
              </p>
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontSize: '13px', fontWeight: '800', color: '#4338ca', marginBottom: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Brain size={15} /> Descending Brain Modulation
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { id: 'threat', label: 'Fear / Threat Vigilance (+Facilitatory)' },
                  { id: 'neutral', label: 'Neutral Attention (Baseline)' },
                  { id: 'calm', label: 'Safety / Adaptive Reappraisal (-Inhibitory)' }
                ].map((mode) => {
                  const selected = descendingMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setDescendingMode(mode.id)}
                      style={{
                        textAlign: 'left',
                        padding: '6px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: selected ? '1.5px solid #4f46e5' : '1px solid #cbd5e1',
                        background: selected ? '#eef2ff' : '#ffffff',
                        color: selected ? '#3730a3' : '#334155'
                      }}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dorsal Horn Output Meter */}
          <div
            style={{
              background: gateTone.bg,
              border: `1px solid ${gateTone.border}`,
              borderRadius: '12px',
              padding: '14px 16px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div style={{ fontSize: '13.5px', fontWeight: '800', color: gateTone.color, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Activity size={16} /> Dorsal Horn Ascending Pain Signal: {gateTone.label}
              </div>
              <span style={{ fontSize: '14px', fontWeight: '900', color: gateTone.color }}>
                {netPainSignal} / 100
              </span>
            </div>
            <div style={{ height: '12px', borderRadius: '999px', background: '#e2e8f0', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${netPainSignal}%`,
                  height: '100%',
                  background: gateTone.color,
                  transition: 'width 240ms ease'
                }}
              />
            </div>
            <p style={{ margin: '8px 0 0', fontSize: '12.5px', color: '#334155', lineHeight: 1.5 }}>
              <strong>Scientific Note:</strong> The dorsal horn gate is a physiological neural network, not a literal door—ascending signals reflect real excitatory and inhibitory balance across peripheral fibres and descending brain pathways.
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: Leventhal's 5 Dimensions */}
      {activeTab === 'illness-map' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ fontSize: '13px', color: '#475569' }}>
            Both patients share the <strong>same lumbar MRI disc bulge (Pathology)</strong>, yet their mental representations shape very different daily functioning (Illness Experience):
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {ILLNESS_DIMENSIONS.map((dim) => {
              const active = dim.id === selectedDimension;
              return (
                <button
                  key={dim.id}
                  type="button"
                  onClick={() => setSelectedDimension(dim.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #2563eb' : '1px solid #e2e8f0',
                    background: active ? '#2563eb' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {dim.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: '12px' }}>
            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontSize: '13.5px', fontWeight: '800', color: '#065f46', marginBottom: '6px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={16} /> Patient A — Adaptive Representation
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: '#1e293b', lineHeight: 1.5 }}>
                {activeDim.patientA}
              </p>
            </div>

            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontSize: '13.5px', fontWeight: '800', color: '#991b1b', marginBottom: '6px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Flame size={16} /> Patient B — Threat-Driven Representation
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: '#1e293b', lineHeight: 1.5 }}>
                {activeDim.patientB}
              </p>
            </div>
          </div>

          <div
            style={{
              background: '#f0f9ff',
              border: '1px solid #bae6fd',
              borderRadius: '10px',
              padding: '12px 14px',
              fontSize: '12.5px',
              color: '#0c4a6e',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Sparkles size={16} color="#0284c7" style={{ flexShrink: 0 }} />
            <span>
              <strong>Clinical Question:</strong> Ask “What do you think is causing this, how long will it last, and what control do you feel you have?” to uncover hidden illness beliefs early.
            </span>
          </div>
        </div>
      )}

      {/* TAB 3: Pain Catastrophizing & Fear-Avoidance vs Adaptive Recovery */}
      {activeTab === 'fear-avoidance' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#334155' }}>
              Compare pathway stages step by step:
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setPathwayMode('fear')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  border: pathwayMode === 'fear' ? '1.5px solid #dc2626' : '1px solid #e2e8f0',
                  background: pathwayMode === 'fear' ? '#fef2f2' : '#ffffff',
                  color: pathwayMode === 'fear' ? '#b91c1c' : '#475569'
                }}
              >
                Fear-Avoidance Cycle
              </button>
              <button
                type="button"
                onClick={() => setPathwayMode('adaptive')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  border: pathwayMode === 'adaptive' ? '1.5px solid #059669' : '1px solid #e2e8f0',
                  background: pathwayMode === 'adaptive' ? '#ecfdf5' : '#ffffff',
                  color: pathwayMode === 'adaptive' ? '#047857' : '#475569'
                }}
              >
                Adaptive Rehabilitation
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', gap: '8px' }}>
            {cycleSteps.map((step, idx) => {
              const selected = activeCycleIdx === idx;
              const accent = pathwayMode === 'fear' ? '#dc2626' : '#059669';
              const lightBg = pathwayMode === 'fear' ? '#fef2f2' : '#ecfdf5';
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveCycleIdx(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: selected ? `1.5px solid ${accent}` : '1px solid #e2e8f0',
                    background: selected ? lightBg : '#f8fafc',
                    color: '#0f172a'
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: '800', color: accent, marginBottom: '2px' }}>
                    STAGE {idx + 1}
                  </div>
                  <div style={{ fontSize: '12.5px', fontWeight: '800', marginBottom: '4px' }}>{step.title}</div>
                  <div style={{ fontSize: '11.5px', color: '#475569', lineHeight: 1.4 }}>{step.desc}</div>
                </button>
              );
            })}
          </div>

          {/* Catastrophizing triad */}
          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#0f172a', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={16} color="#2563eb" /> Pain Catastrophizing Triad &amp; Clinical Coaching
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {CATASTROPHIZING_CARDS.map((card) => {
                  const active = card.id === selectedCatastrophizing;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setSelectedCatastrophizing(card.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: active ? '1px solid #2563eb' : '1px solid #cbd5e1',
                        background: active ? '#2563eb' : '#ffffff',
                        color: active ? '#ffffff' : '#334155'
                      }}
                    >
                      {card.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ fontSize: '13px', fontWeight: '700', color: '#991b1b', marginBottom: '4px' }}>
              Patient Thought ({activeCat.title}): {activeCat.quote}
            </div>
            <div style={{ fontSize: '12.5px', color: '#1e293b', lineHeight: 1.5 }}>
              <strong>Supportive Strategy:</strong> {activeCat.clinicalResponse}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
