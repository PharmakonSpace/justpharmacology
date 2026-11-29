import React, { useState } from 'react';
import {
  Activity,
  Brain,
  CheckCircle2,
  Compass,
  HeartHandshake,
  HeartPulse,
  MessageCircle,
  Sparkles
} from 'lucide-react';

const PATHWAYS = [
  {
    id: 'psychophys',
    title: 'Psychophysiological Pathway',
    badge: 'SAM + HPA AXIS',
    steps: [
      'Perceived Threat → Brain activates sympathetic nervous system (SAM) & releases catecholamines (epinephrine/norepinephrine).',
      'HPA Axis Cascade → Hypothalamus (CRH) → Anterior Pituitary (ACTH) → Adrenal Cortex releases cortisol.',
      'Bodily Impact → Faster heart rate, blood pressure rise, altered sleep, metabolism, and immune regulation.'
    ]
  },
  {
    id: 'behavioural',
    title: 'Behavioural Pathway',
    badge: 'BELIEFS → HABITS',
    steps: [
      'Illness Belief → e.g., “Once my headache stops, I do not need blood pressure medicine.”',
      'Daily Decision → Stopping maintenance tablets, skipping screening, or avoiding movement due to fear.',
      'Clinical Impact → Poorly controlled condition despite available effective medication.'
    ]
  }
];

const EMOTION_THEORIES = [
  {
    id: 'james-lange',
    name: 'James–Lange Theory',
    flow: 'Stimulus → Bodily Arousal → Perceived Sensation → Emotion',
    example: 'Heart races and hands tremble first; perceiving those bodily signals generates the feeling of fear.'
  },
  {
    id: 'cannon-bard',
    name: 'Cannon–Bard Theory',
    flow: 'Stimulus → Simultaneous Fear + Physiological Arousal',
    example: 'Seeing a threat triggers conscious fear and autonomic arousal at the same time.'
  },
  {
    id: 'schachter-singer',
    name: 'Schachter–Singer Two-Factor',
    flow: 'Arousal + Cognitive Labelling (Context) → Specific Emotion',
    example: 'A racing heart before an exam can be labelled “normal nervousness,” “excitement,” or “danger” depending on context.'
  }
];

const COHERENCE_CASES = [
  {
    id: 'asthma',
    title: 'Asthma Maintenance Inhaler',
    misconception: '“Asthma is acute—once wheezing stops, my preventer inhaler is no longer needed.”',
    dimension: 'Timeline & Illness Coherence',
    clinicalFix: 'Clarify chronic airway inflammation, contrast preventer vs. reliever inhalers, and use teach-back to verify routine fit.'
  },
  {
    id: 'hypertension',
    title: 'Asymptomatic Hypertension',
    misconception: '“I have no headache or dizziness today, so I do not need my blood pressure tablet.”',
    dimension: 'Identity & Timeline',
    clinicalFix: 'Explain that high blood pressure is usually silent and daily medicine protects long-term heart and stroke risk.'
  },
  {
    id: 'cardiac',
    title: 'Post-Cardiac Event Fear',
    misconception: '“Any rise in heart rate during walking means another heart attack is starting.”',
    dimension: 'Secondary Appraisal & Control',
    clinicalFix: 'Screen symptoms medically, explain supervised cardiac rehab pacing, and set small achievable walking goals.'
  }
];

const NURSE_ITEMS = [
  { key: 'N', title: 'Naming', prompt: '“It sounds as though you are feeling frightened about starting this treatment.”' },
  { key: 'U', title: 'Understanding', prompt: '“I can understand why receiving this news feels overwhelming right now.”' },
  { key: 'R', title: 'Respecting', prompt: '“You have put tremendous effort into managing these appointments.”' },
  { key: 'S', title: 'Supporting', prompt: '“We will work through the next steps together at a pace that feels manageable.”' },
  { key: 'E', title: 'Exploring', prompt: '“Could you share what worries you most about the treatment plan?”' }
];

export default function MindBodyIllnessPerceptionAnimation() {
  const [activeTab, setActiveTab] = useState('pathways');
  const [selectedPathway, setSelectedPathway] = useState('psychophys');
  const [selectedEmotion, setSelectedEmotion] = useState('schachter-singer');
  const [selectedCase, setSelectedCase] = useState('asthma');
  const [selectedNurse, setSelectedNurse] = useState('N');

  const activePath = PATHWAYS.find((p) => p.id === selectedPathway) || PATHWAYS[0];
  const activeEmotion = EMOTION_THEORIES.find((e) => e.id === selectedEmotion) || EMOTION_THEORIES[0];
  const activeCase = COHERENCE_CASES.find((c) => c.id === selectedCase) || COHERENCE_CASES[0];
  const activeNurse = NURSE_ITEMS.find((n) => n.key === selectedNurse) || NURSE_ITEMS[0];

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
              background: '#f5f3ff',
              border: '1px solid #ddd6fe',
              display: 'grid',
              placeItems: 'center',
              color: '#7c3aed'
            }}
          >
            <Brain size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              Mind–Body Map &amp; Illness Coherence Explorer
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Trace SAM/HPA &amp; behavioural pathways, emotion theories, Leventhal coherence, and NURSE empathy
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'pathways', label: '1. Pathways & Emotion', icon: HeartPulse },
            { id: 'coherence', label: '2. Appraisal & Coherence', icon: Compass },
            { id: 'nurse', label: '3. NURSE & Coping', icon: HeartHandshake }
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
                  border: active ? '1px solid #7c3aed' : '1px solid #e2e8f0',
                  background: active ? '#7c3aed' : '#f8fafc',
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

      {/* TAB 1 */}
      {activeTab === 'pathways' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {PATHWAYS.map((p) => {
              const active = p.id === selectedPathway;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPathway(p.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #7c3aed' : '1px solid #e2e8f0',
                    background: active ? '#7c3aed' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {p.title}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12px', fontWeight: '800', color: '#7c3aed', marginBottom: '8px' }}>
              {activePath.badge}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {activePath.steps.map((s, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    fontSize: '12.5px',
                    color: '#1e293b'
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '12px', padding: '14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#5b21b6', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Activity size={15} /> Emotion &amp; Arousal Theory Comparison
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {EMOTION_THEORIES.map((th) => {
                  const active = th.id === selectedEmotion;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => setSelectedEmotion(th.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: active ? '1px solid #7c3aed' : '1px solid #d8b4fe',
                        background: active ? '#7c3aed' : '#ffffff',
                        color: active ? '#ffffff' : '#5b21b6'
                      }}
                    >
                      {th.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#4c1d95', marginBottom: '4px' }}>
              {activeEmotion.flow}
            </div>
            <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.5 }}>{activeEmotion.example}</div>
          </div>
        </div>
      )}

      {/* TAB 2 */}
      {activeTab === 'coherence' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {COHERENCE_CASES.map((c) => {
              const active = c.id === selectedCase;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCase(c.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                    background: active ? '#0284c7' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {c.title}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: '12px' }}>
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: '800', color: '#b91c1c', marginBottom: '4px' }}>
                PATIENT REPRESENTATION ({activeCase.dimension})
              </div>
              <div style={{ fontSize: '13px', color: '#1e293b', lineHeight: 1.5 }}>{activeCase.misconception}</div>
            </div>
            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: '800', color: '#047857', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={14} /> COHERENCE &amp; TEACH-BACK RESPONSE
              </div>
              <div style={{ fontSize: '13px', color: '#1e293b', lineHeight: 1.5 }}>{activeCase.clinicalFix}</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3 */}
      {activeTab === 'nurse' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {NURSE_ITEMS.map((item) => {
              const active = item.key === selectedNurse;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedNurse(item.key)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #0d9488' : '1px solid #e2e8f0',
                    background: active ? '#0d9488' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {item.key} — {item.title}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f0fdfa', border: '1px solid #99f6e4', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '13px', fontWeight: '800', color: '#0f766e', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <MessageCircle size={15} /> {activeNurse.title}
            </div>
            <div style={{ fontSize: '13.5px', color: '#1e293b', lineHeight: 1.5 }}>{activeNurse.prompt}</div>
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '12px 14px', fontSize: '12.5px', color: '#334155', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={16} color="#7c3aed" style={{ flexShrink: 0 }} />
            <span>
              <strong>Restoring Control:</strong> Pair empathy with problem-focused + emotion-focused coping and small achievable goals to counter learned helplessness.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
