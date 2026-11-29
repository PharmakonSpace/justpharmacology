import React, { useState } from 'react';
import {
  Scale,
  Brain,
  Shield,
  Activity,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  HeartPulse,
  Compass,
  RotateCcw
} from 'lucide-react';

const COPING_SCENARIOS = [
  {
    id: 'exam',
    title: 'Upcoming Pharmacology Examination',
    context: 'A student feels overwhelmed 10 days before a major exam covering multiple drug classes.',
    controllability: 'High Controllability',
    recommended: 'combined',
    options: [
      {
        id: 'problem',
        label: 'Problem-Focused Only',
        feedback:
          'Good start! Creating a structured study plan and clarifying weak topics directly targets the stressor, though brief emotion regulation can also help if anxiety blocks focus.'
      },
      {
        id: 'emotion',
        label: 'Emotion-Focused Only',
        feedback:
          'Calming exercises help reduce immediate arousal, but without studying or organizing topics, the academic demand remains unaddressed.'
      },
      {
        id: 'combined',
        label: 'Problem-Focused + Emotion Regulation',
        feedback:
          'Optimal fit! Building a realistic study schedule increases perceived coping resources while brief breathing or cognitive reframing keeps arousal manageable.'
      }
    ]
  },
  {
    id: 'biopsy',
    title: 'Waiting for Diagnostic Test Results',
    context: 'A patient has completed a biopsy and must wait 5 days before the pathology report is ready.',
    controllability: 'Low Immediate Control',
    recommended: 'emotion',
    options: [
      {
        id: 'problem',
        label: 'Problem-Focused Only',
        feedback:
          'The lab timeline cannot be forced by repeated checking. Focusing purely on fixing an uncontrollable wait often increases frustration.'
      },
      {
        id: 'emotion',
        label: 'Emotion-Focused Coping',
        feedback:
          'Best match! Because the waiting window cannot currently be changed, mindful breathing, supportive conversations, and grounding strategies help regulate distress.'
      },
      {
        id: 'combined',
        label: 'Ignore Until Results Arrive',
        feedback:
          'Rigid avoidance does not actively support regulation; gentle emotion-focused tools and practical self-care provide healthier support during uncertainty.'
      }
    ]
  },
  {
    id: 'chronic-care',
    title: 'Newly Diagnosed Chronic Condition',
    context: 'A patient must adapt to daily medication timing alongside uncertainty about long-term prognosis.',
    controllability: 'Mixed Controllability',
    recommended: 'combined',
    options: [
      {
        id: 'problem',
        label: 'Problem-Focused Only',
        feedback:
          'Medication organizers and clinic questions handle practical adherence, but emotional distress about prognosis still needs space and support.'
      },
      {
        id: 'emotion',
        label: 'Emotion-Focused Only',
        feedback:
          'Emotional support helps with acceptance, yet practical treatment routines and health education are also essential.'
      },
      {
        id: 'combined',
        label: 'Combined Approach',
        feedback:
          'Ideal match! Use problem-focused tools (pill routines, clarifying questions) for controllable parts and mindfulness/support for uncertain aspects.'
      }
    ]
  }
];

const INTERVENTIONS = [
  {
    id: 'pmr',
    title: 'Progressive Muscle Relaxation (PMR)',
    badge: 'SOMATIC TENSION RELEASE',
    color: '#0284c7',
    summary:
      'Systematically tense one muscle group gently for a few seconds, then release and notice the contrast between tension and relaxation.',
    steps: [
      'Choose a quiet, comfortable seated or lying position.',
      'Focus on one muscle group (e.g., shoulders or hands).',
      'Gently tense without causing pain or strain for 4–5 seconds.',
      'Release completely and notice the feeling of letting tension go.'
    ],
    caution: 'Adapt or skip muscle groups affected by injury or pain; individual physiological responses vary.'
  },
  {
    id: 'cbt',
    title: 'Cognitive Restructuring',
    badge: 'BALANCED APPRAISAL',
    color: '#7c3aed',
    summary:
      'Examine distressing automatic thoughts against objective evidence to form a more realistic, balanced interpretation.',
    steps: [
      'Notice automatic thought: "I failed one quiz — I am a complete failure."',
      'Examine evidence: "One score reflects one test, not my entire ability."',
      'Generate balanced alternative: "I struggled on this topic and can adjust how I prepare next time."'
    ],
    caution: 'Aim for realistic, evidence-based thinking rather than forced positivity.'
  },
  {
    id: 'mbsr',
    title: 'Mindfulness-Based Stress Reduction',
    badge: 'PRESENT-MOMENT AWARENESS',
    color: '#0d9488',
    summary:
      'Observe breath, body sensations, thoughts, and emotions as they arise without immediate judgment or reactive struggle.',
    steps: [
      'Anchor attention gently on natural breathing or a body scan.',
      'When the mind wanders to worry, notice it without self-criticism.',
      'Return attention to present-moment sensory experience.'
    ],
    caution: 'Supports relating differently to distress; not a replacement for needed medical or psychological care.'
  },
  {
    id: 'biofeedback',
    title: 'Biofeedback Training',
    badge: 'PHYSIOLOGICAL VISIBILITY',
    color: '#d97706',
    summary:
      'Sensors display real-time signals (heart rate variability, muscle activity, or skin conductance) so the person can practise regulation.',
    steps: [
      'Baseline signal is measured and displayed visually on screen.',
      'Practise slow pacing or relaxation while observing signal shifts.',
      'Build awareness of stress arousal cues in everyday situations.'
    ],
    caution: 'Training tool for awareness and practice rather than guaranteed control over every involuntary response.'
  }
];

export default function StressAppraisalCopingAnimation() {
  const [activeTab, setActiveTab] = useState('appraisal');
  const [demands, setDemands] = useState(70);
  const [resources, setResources] = useState(45);
  const [primaryFrame, setPrimaryFrame] = useState('threat');
  const [scenarioId, setScenarioId] = useState('exam');
  const [selectedCoping, setSelectedCoping] = useState(null);
  const [interventionId, setInterventionId] = useState('pmr');

  const stressGap = demands - resources;
  const stressLevel =
    stressGap > 25
      ? { label: 'High Strain (Demands > Resources)', color: '#dc2626', bg: '#fef2f2', border: '#fecaca' }
      : stressGap > 0
      ? { label: 'Moderate Tension (Manageable with Support)', color: '#d97706', bg: '#fffbeb', border: '#fde68a' }
      : { label: 'Balanced / Adaptive Load', color: '#0d9488', bg: '#f0fdfa', border: '#99f6e4' };

  const activeScenario = COPING_SCENARIOS.find((s) => s.id === scenarioId) || COPING_SCENARIOS[0];
  const activeOption = activeScenario.options.find((o) => o.id === selectedCoping);
  const activeIntervention = INTERVENTIONS.find((i) => i.id === interventionId) || INTERVENTIONS[0];

  const tiltDeg = Math.max(-14, Math.min(14, (demands - resources) * 0.22));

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
              background: '#f0fdfa',
              border: '1px solid #99f6e4',
              display: 'grid',
              placeItems: 'center',
              color: '#0d9488'
            }}
          >
            <Scale size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              Transactional Stress, Appraisal & Coping Simulator
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Explore how demands, resources, cognitive appraisal, and evidence-based tools interact
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'appraisal', label: '1. Appraisal Balance', icon: Scale },
            { id: 'coping', label: '2. Coping Matcher', icon: Compass },
            { id: 'interventions', label: '3. Hardiness & Tools', icon: HeartPulse }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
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
                  border: isActive ? '1px solid #0d9488' : '1px solid #e2e8f0',
                  background: isActive ? '#0d9488' : '#f8fafc',
                  color: isActive ? '#ffffff' : '#334155',
                  transition: 'all 0.15s ease'
                }}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: Transactional Balance & Appraisal */}
      {activeTab === 'appraisal' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
              gap: '16px'
            }}
          >
            {/* Sliders */}
            <div
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '13px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sliders size={15} color="#0d9488" /> Adjust Interaction Variables
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDemands(70);
                    setResources(45);
                    setPrimaryFrame('threat');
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

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '4px' }}>
                  <strong style={{ color: '#be123c' }}>Environmental Demands</strong>
                  <span>{demands}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={demands}
                  onChange={(e) => setDemands(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#e11d48' }}
                />
                <div style={{ fontSize: '11.5px', color: '#64748b' }}>Deadlines, exams, illness uncertainty</div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '4px' }}>
                  <strong style={{ color: '#0f766e' }}>Perceived Coping Resources</strong>
                  <span>{resources}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={resources}
                  onChange={(e) => setResources(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#0d9488' }}
                />
                <div style={{ fontSize: '11.5px', color: '#64748b' }}>Time, study plan, support, information, rest</div>
              </div>

              <div>
                <div style={{ fontSize: '12.5px', fontWeight: '700', marginBottom: '6px' }}>
                  Primary Appraisal Lens ("What does this mean?")
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {[
                    { id: 'benign', label: 'Benign / Irrelevant' },
                    { id: 'challenge', label: 'Manageable Challenge' },
                    { id: 'threat', label: 'Threat / Overload' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setPrimaryFrame(f.id)}
                      style={{
                        padding: '6px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        border: primaryFrame === f.id ? '1px solid #0284c7' : '1px solid #cbd5e1',
                        background: primaryFrame === f.id ? '#e0f2fe' : '#ffffff',
                        color: primaryFrame === f.id ? '#0369a1' : '#334155'
                      }}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual Balance Scale Readout */}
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
              <div style={{ textAlign: 'center', fontSize: '12.5px', fontWeight: '700', color: '#475569' }}>
                Transactional Balance Metaphor (Lazarus & Folkman)
              </div>

              {/* Balance Beam Visual */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 0' }}>
                <div
                  style={{
                    width: '86%',
                    height: '8px',
                    borderRadius: '999px',
                    background: 'linear-gradient(90deg, #fb7185, #94a3b8, #2dd4bf)',
                    transform: `rotate(${-tiltDeg}deg)`,
                    transition: 'transform 0.3s ease',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    position: 'relative'
                  }}
                >
                  <div
                    style={{
                      transform: `translateY(-22px) rotate(${tiltDeg}deg)`,
                      transition: 'transform 0.3s ease',
                      background: '#fff1f2',
                      border: '1px solid #fecdd3',
                      color: '#be123c',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      fontSize: '11.5px',
                      fontWeight: '700'
                    }}
                  >
                    Demands {demands}%
                  </div>
                  <div
                    style={{
                      transform: `translateY(-22px) rotate(${tiltDeg}deg)`,
                      transition: 'transform 0.3s ease',
                      background: '#f0fdfa',
                      border: '1px solid #99f6e4',
                      color: '#0f766e',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      fontSize: '11.5px',
                      fontWeight: '700'
                    }}
                  >
                    Resources {resources}%
                  </div>
                </div>
                <div
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: '14px solid transparent',
                    borderRight: '14px solid transparent',
                    borderBottom: '22px solid #475569',
                    marginTop: '4px'
                  }}
                />
              </div>

              <div
                style={{
                  background: stressLevel.bg,
                  border: `1px solid ${stressLevel.border}`,
                  borderRadius: '10px',
                  padding: '12px',
                  fontSize: '12.5px'
                }}
              >
                <div style={{ fontWeight: '800', color: stressLevel.color, marginBottom: '4px' }}>
                  {stressLevel.label}
                </div>
                <div style={{ color: '#334155', lineHeight: 1.45 }}>
                  {primaryFrame === 'benign'
                    ? 'Primary appraisal views the event as low-stakes. Sympathetic arousal remains minimal unless new information changes the appraisal.'
                    : primaryFrame === 'challenge'
                    ? 'Viewed as a challenge: mobilizing study plans, support, or problem-solving increases secondary appraisal confidence.'
                    : 'Viewed as a threat: when demands exceed perceived resources, sympathetic activation rises. Reappraising controllable steps or adding support helps shift the balance.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Coping Strategy Matcher */}
      {activeTab === 'coping' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {COPING_SCENARIOS.map((sc) => {
              const active = sc.id === scenarioId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setScenarioId(sc.id);
                    setSelectedCoping(null);
                  }}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1px solid #0284c7' : '1px solid #e2e8f0',
                    background: active ? '#f0f9ff' : '#ffffff',
                    color: active ? '#0369a1' : '#334155'
                  }}
                >
                  {sc.title}
                </button>
              );
            })}
          </div>

          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '16px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
              <strong style={{ fontSize: '14.5px', color: '#0f172a' }}>{activeScenario.title}</strong>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  background: '#e0f2fe',
                  color: '#0369a1'
                }}
              >
                {activeScenario.controllability}
              </span>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '13px', color: '#334155', lineHeight: 1.5 }}>
              {activeScenario.context}
            </p>

            <div style={{ fontSize: '12px', fontWeight: '700', color: '#475569', marginBottom: '8px' }}>
              Select the best-fit coping strategy:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(190px, 100%), 1fr))', gap: '10px' }}>
              {activeScenario.options.map((opt) => {
                const chosen = selectedCoping === opt.id;
                const isBest = opt.id === activeScenario.recommended;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedCoping(opt.id)}
                    style={{
                      textAlign: 'left',
                      padding: '11px 12px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      border: chosen
                        ? isBest
                          ? '1.5px solid #16a34a'
                          : '1.5px solid #d97706'
                        : '1px solid #cbd5e1',
                      background: chosen ? (isBest ? '#f0fdf4' : '#fffbeb') : '#ffffff',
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

            {activeOption && (
              <div
                style={{
                  marginTop: '14px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: activeOption.id === activeScenario.recommended ? '#f0fdf4' : '#fffbeb',
                  border:
                    activeOption.id === activeScenario.recommended
                      ? '1px solid #bbf7d0'
                      : '1px solid #fde68a',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: '#1e293b'
                }}
              >
                {activeOption.id === activeScenario.recommended ? (
                  <CheckCircle2 size={18} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />
                ) : (
                  <AlertTriangle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                )}
                <span>{activeOption.feedback}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Hardiness 3 Cs & Clinical Interventions */}
      {activeTab === 'interventions' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Hardiness 3 Cs */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
              gap: '10px'
            }}
          >
            {[
              {
                c: 'Control',
                desc: 'Focus on parts of the situation where actions and choices can make a meaningful difference.',
                color: '#0d9488'
              },
              {
                c: 'Commitment',
                desc: 'Stay connected with purposeful routines, values, and supportive relationships.',
                color: '#0284c7'
              },
              {
                c: 'Challenge',
                desc: 'Approach manageable change as an opportunity to learn without denying real difficulty.',
                color: '#7c3aed'
              }
            ].map((item) => (
              <div
                key={item.c}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderTop: `3px solid ${item.color}`,
                  borderRadius: '10px',
                  padding: '12px'
                }}
              >
                <div style={{ fontWeight: '800', fontSize: '13.5px', color: item.color, marginBottom: '4px' }}>
                  Hardiness: {item.c}
                </div>
                <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.45 }}>{item.desc}</div>
              </div>
            ))}
          </div>

          {/* Intervention Selector */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {INTERVENTIONS.map((tool) => {
              const active = tool.id === interventionId;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setInterventionId(tool.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? `1px solid ${tool.color}` : '1px solid #e2e8f0',
                    background: active ? tool.color : '#ffffff',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {tool.title}
                </button>
              );
            })}
          </div>

          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              padding: '16px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
              <strong style={{ fontSize: '14.5px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={16} color={activeIntervention.color} /> {activeIntervention.title}
              </strong>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: activeIntervention.color
                }}
              >
                {activeIntervention.badge}
              </span>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: '13px', color: '#334155', lineHeight: 1.5 }}>
              {activeIntervention.summary}
            </p>
            <ol style={{ margin: '0 0 12px', paddingLeft: '20px', fontSize: '12.5px', color: '#1e293b', lineHeight: 1.6 }}>
              {activeIntervention.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <div
              style={{
                padding: '9px 12px',
                borderRadius: '8px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                fontSize: '12px',
                color: '#475569',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Shield size={15} color={activeIntervention.color} style={{ flexShrink: 0 }} />
              <span>{activeIntervention.caution}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
