import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  HeartHandshake,
  MessageCircle,
  RefreshCw,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

const TTM_STAGES = [
  {
    id: 'precontemplation',
    title: '1. Precontemplation',
    window: 'No change intended (~6 mo)',
    patientQuote: '“My blood pressure feels completely normal, so I do not need tablets every day.”',
    pitfall: 'Righting reflex / lecturing (“You must take this!”) triggers defensiveness.',
    strategy: 'Ask permission before sharing risk facts, explore beliefs respectfully, and raise awareness without pressure.'
  },
  {
    id: 'contemplation',
    title: '2. Contemplation',
    window: 'Considering change (~6 mo)',
    patientQuote: '“I know insulin could help my diabetes, but I fear injections and weight gain.”',
    pitfall: 'Dismissing perceived cons or labelling the patient as difficult.',
    strategy: 'Explore decisional balance (pros vs. cons) and use open-ended MI questions to resolve ambivalence.'
  },
  {
    id: 'preparation',
    title: '3. Preparation',
    window: 'Intends to act (~30 days)',
    patientQuote: '“I bought a weekly pillbox and want to figure out a realistic evening routine.”',
    pitfall: 'Sending the patient home with a vague goal and no barrier plan.',
    strategy: 'Co-design a SMART action plan, tie cues to existing habits, and troubleshoot travel or side-effect barriers.'
  },
  {
    id: 'action',
    title: '4. Action',
    window: 'Active change (<6 mo)',
    patientQuote: '“I took my evening doses for two weeks, though busy shifts still throw me off.”',
    pitfall: 'Expecting perfection or ignoring early side effects and schedule disruptions.',
    strategy: 'Affirm genuine progress, review practical barriers, encourage non-shaming tracking, and adjust the routine.'
  },
  {
    id: 'maintenance',
    title: '5. Maintenance',
    window: 'Sustained change (>6 mo)',
    patientQuote: '“Taking my tablet after brushing my teeth is part of my day, except when travelling.”',
    pitfall: 'Assuming habits lock in permanently after a fixed 5-week rule (timelines vary widely).',
    strategy: 'Prepare relapse-prevention plans for high-risk triggers (stress, travel, supply gaps) and support recycling if needed.'
  }
];

const OARS_SKILLS = [
  {
    key: 'O',
    title: 'Open-Ended Questions',
    prompt: '“What makes it hardest for you to take your medicine consistently during the week?”',
    purpose: 'Invites reflection and real barriers instead of a yes/no defensive answer.'
  },
  {
    key: 'A',
    title: 'Affirmations',
    prompt: '“You stayed with your evening routine for two busy weeks—that shows real commitment.”',
    purpose: 'Recognises specific strengths and efforts sincerely to build self-efficacy.'
  },
  {
    key: 'R',
    title: 'Reflective Listening',
    prompt: '“By the time work finishes, you feel completely drained and another task feels overwhelming.”',
    purpose: 'Demonstrates accurate empathy, lowers resistance, and encourages change talk.'
  },
  {
    key: 'S',
    title: 'Summarising',
    prompt: '“Staying healthy for your family matters deeply to you, and side effects plus busy shifts are your main hurdles. Did I capture that?”',
    purpose: 'Links personal values (developing discrepancy) with next collaborative steps.'
  }
];

const ABCDE_STEPS = [
  {
    letter: 'A',
    name: 'Activating Event',
    detail: 'Patient receives a new diagnosis of diabetes after an abnormal blood glucose result.'
  },
  {
    letter: 'B',
    name: 'Belief',
    detail: 'Rigid catastrophic thought: “My life is ruined—I will never enjoy food again.”'
  },
  {
    letter: 'C',
    name: 'Consequence',
    detail: 'Hopelessness, distress, and avoidance of follow-up or treatment planning.'
  },
  {
    letter: 'D',
    name: 'Disputation',
    detail: 'Respectful evidence check: “Can diabetes be managed while still enjoying balanced meals?”'
  },
  {
    letter: 'E',
    name: 'Effective New Belief',
    detail: '“Routine adjustments are needed, but with support I can manage my health and enjoy life.”'
  }
];

export default function TranstheoreticalModelAdherenceAnimation() {
  const [activeTab, setActiveTab] = useState('ttm');
  const [selectedStage, setSelectedStage] = useState('precontemplation');
  const [selectedOars, setSelectedOars] = useState('O');
  const [lapseMode, setLapseMode] = useState('reframe');

  const stage = TTM_STAGES.find((s) => s.id === selectedStage) || TTM_STAGES[0];
  const oars = OARS_SKILLS.find((o) => o.key === selectedOars) || OARS_SKILLS[0];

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
              background: '#ecfeff',
              border: '1px solid #a5f3fc',
              display: 'grid',
              placeItems: 'center',
              color: '#0e7490'
            }}
          >
            <RefreshCw size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              TTM Readiness, Motivational Interviewing &amp; Relapse Prevention
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Match care to stage of change, practise PACE + OARS, and counter the Abstinence Violation Effect
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'ttm', label: '1. TTM Stages', icon: Compass },
            { id: 'mi', label: '2. MI & OARS', icon: MessageCircle },
            { id: 'relapse', label: '3. Relapse & ABCDE', icon: ShieldAlert }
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
                  border: active ? '1px solid #0e7490' : '1px solid #e2e8f0',
                  background: active ? '#0e7490' : '#f8fafc',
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

      {/* TAB 1: TTM Stages */}
      {activeTab === 'ttm' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {TTM_STAGES.map((s) => {
              const active = s.id === selectedStage;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedStage(s.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #0e7490' : '1px solid #e2e8f0',
                    background: active ? '#0e7490' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {s.title}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#0e7490', marginBottom: '4px' }}>
              STAGE GUIDE · {stage.window.toUpperCase()}
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>
              Patient Voice: {stage.patientQuote}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '10px' }}>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '11px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#b91c1c', marginBottom: '3px' }}>
                  CLINICAL PITFALL
                </div>
                <div style={{ fontSize: '12.5px', color: '#7f1d1d', lineHeight: 1.45 }}>{stage.pitfall}</div>
              </div>
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '10px', padding: '11px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#047857', marginBottom: '3px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <CheckCircle2 size={13} /> STAGE-MATCHED STRATEGY
                </div>
                <div style={{ fontSize: '12.5px', color: '#065f46', lineHeight: 1.45 }}>{stage.strategy}</div>
              </div>
            </div>
          </div>

          <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '10px 14px', fontSize: '12.5px', color: '#0c4a6e' }}>
            <strong>Nonlinear Recycling:</strong> Patients can move backward or revisit earlier stages without losing everything learned. Treat stage windows as flexible guides, not rigid labels.
          </div>
        </div>
      )}

      {/* TAB 2: Motivational Interviewing & OARS */}
      {activeTab === 'mi' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(145px, 100%), 1fr))', gap: '8px' }}>
            {[
              { k: 'P', t: 'Partnership', d: 'Collaborate rather than dictate' },
              { k: 'A', t: 'Acceptance', d: 'Respect autonomy & choice' },
              { k: 'C', t: 'Compassion', d: 'Prioritise patient wellbeing' },
              { k: 'E', t: 'Evocation', d: 'Draw out patient’s own motives' }
            ].map((p) => (
              <div key={p.k} style={{ background: '#f0fdfa', border: '1px solid #99f6e4', borderRadius: '10px', padding: '10px' }}>
                <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#0f766e' }}>
                  {p.k} — {p.t}
                </div>
                <div style={{ fontSize: '11.5px', color: '#334155', marginTop: '2px' }}>{p.d}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {OARS_SKILLS.map((item) => {
              const active = item.key === selectedOars;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedOars(item.key)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                    background: active ? '#0284c7' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {item.key} — {item.title}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12px', fontWeight: '800', color: '#0369a1', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <HeartHandshake size={14} /> OARS IN ACTION — {oars.title.toUpperCase()}
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#0f172a', marginBottom: '6px' }}>{oars.prompt}</div>
            <div style={{ fontSize: '12.5px', color: '#475569' }}>{oars.purpose}</div>
          </div>
        </div>
      )}

      {/* TAB 3: Relapse Prevention & Ellis ABCDE */}
      {activeTab === 'relapse' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#0f172a' }}>
                After a Lapse (One Missed Session or Dose): Two Pathways
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {[
                  { id: 'ave', label: 'AVE (Self-Blame)' },
                  { id: 'reframe', label: 'Cognitive Reframing' }
                ].map((m) => {
                  const active = lapseMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setLapseMode(m.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: active ? '1px solid #7c3aed' : '1px solid #cbd5e1',
                        background: active ? '#7c3aed' : '#ffffff',
                        color: active ? '#ffffff' : '#334155'
                      }}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {lapseMode === 'ave' ? (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '12px', fontSize: '12.5px', color: '#7f1d1d', lineHeight: 1.55 }}>
                <strong>Abstinence Violation Effect (AVE):</strong> “I missed once, so I have zero discipline—why bother?” Guilt and all-or-nothing thinking erode self-efficacy and turn an isolated lapse into full relapse.
              </div>
            ) : (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '10px', padding: '12px', fontSize: '12.5px', color: '#065f46', lineHeight: 1.55 }}>
                <strong>Cognitive Reframing + Coping Plan:</strong> “Travel disrupted my routine. Let’s review the trigger, adjust reminders, and follow medicine-specific missed-dose advice (never blindly double a dose).”
              </div>
            )}
          </div>

          <div style={{ background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#5b21b6', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={15} /> Ellis’s REBT ABCDE Framework (Distinguish from OARS)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(175px, 100%), 1fr))', gap: '8px' }}>
              {ABCDE_STEPS.map((st) => (
                <div key={st.letter} style={{ background: '#ffffff', border: '1px solid #e9d5ff', borderRadius: '8px', padding: '9px 11px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '800', color: '#6d28d9', marginBottom: '2px' }}>
                    {st.letter} — {st.name}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#475569', lineHeight: 1.45 }}>{st.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
