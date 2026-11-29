import React, { useState } from 'react';
import {
  Activity,
  Brain,
  HeartPulse,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Stethoscope
} from 'lucide-react';

const DIFFERENTIAL_CASES = [
  {
    id: 'gad-vs-panic',
    title: 'GAD vs. Panic Attack',
    badge: 'ANXIETY SPECTRUM',
    color: '#0284c7',
    leftTitle: 'Generalised Anxiety Disorder (GAD)',
    leftPoints: [
      'Persistent, excessive worry across multiple life areas',
      'Duration ≥ 6 months (more days than not in adults)',
      'Muscle tension, restlessness, fatigue, poor sleep'
    ],
    rightTitle: 'Panic Attack (Acute Surge)',
    rightPoints: [
      'Abrupt surge of intense fear peaking within minutes',
      'Palpitations, chest discomfort, breathlessness, dizziness',
      'Always rule out cardiac/respiratory emergencies first'
    ],
    clinicalPearl:
      'A single panic attack is not automatically Panic Disorder; chest pain must always be medically evaluated before attributing it to anxiety.'
  },
  {
    id: 'mdd-overlap',
    title: 'MDD in Chronic Illness',
    badge: 'SYMPTOM OVERLAP',
    color: '#7c3aed',
    leftTitle: 'Physical Illness Overlap',
    leftPoints: [
      'Fatigue, appetite shifts, and sleep disruption from cancer or chronic disease',
      'Do not diagnose MDD on fatigue alone',
      'Review medications and underlying medical contributors'
    ],
    rightTitle: 'Core MDD Indicators',
    rightPoints: [
      'Persistent depressed mood or anhedonia (≥ 2 weeks, ≥ 5 symptoms)',
      'Worthlessness, excessive guilt, or hopelessness',
      'Reduced motivation and concentration impacting adherence'
    ],
    clinicalPearl:
      'Depression screening in chronic illness helps uncover hidden barriers to medication adherence and rehabilitation.'
  },
  {
    id: 'somatic-spectrum',
    title: 'Somatic, Illness Anxiety & FND',
    badge: 'MIND–BODY SPECTRUM',
    color: '#0d9488',
    leftTitle: 'Symptom & Health Anxiety Patterns',
    leftPoints: [
      'Somatic Symptom Disorder: genuine distressing symptoms + excessive symptom-focused worry/behaviours',
      'Illness Anxiety Disorder: high illness preoccupation with mild or absent physical symptoms',
      'Both can show care-seeking or care-avoidant patterns'
    ],
    rightTitle: 'Functional Neurological Disorder (FND)',
    rightPoints: [
      'Genuine neurological symptoms (weakness, tremors, functional seizures)',
      'Diagnosed via positive clinical signs of altered nervous system functioning',
      'Trauma may occur in some cases but is NOT required for diagnosis'
    ],
    clinicalPearl:
      'Never say "It is all in your head." Validate symptoms as real experiences while assessing medical causes and explaining nervous system functioning.'
  }
];

const GUT_BRAIN_NODES = [
  {
    id: 'cns',
    title: 'Central Nervous System',
    role: 'Processes stress appraisal, emotional distress, pain perception, and sensory signals.'
  },
  {
    id: 'hpa',
    title: 'Sympathetic & HPA Axis',
    role: 'Activates heart rate, alertness, and cortisol release during stress; chronic activation affects sleep and immune regulation.'
  },
  {
    id: 'vagus',
    title: 'Vagus Nerve Pathway',
    role: 'Bidirectional cranial highway linking brain centres with heart, lungs, and gastrointestinal organs.'
  },
  {
    id: 'ens',
    title: 'Enteric Nervous System',
    role: 'Intrinsic gut neuron network regulating motility, secretion, and visceral sensitivity (stress can flare IBS, though stress is not the sole cause).'
  }
];

const COMM_SCENARIOS = [
  {
    id: 'chest-pain',
    prompt: 'A 46-year-old arrives at urgent care with acute chest tightness, palpitations, sweating, and fear of dying.',
    options: [
      {
        id: 'dismiss',
        label: '"You look anxious—this is just a panic attack, go home and relax."',
        good: false,
        feedback:
          'Unsafe and invalidating! Chest pain must never be automatically attributed to anxiety before assessing cardiac and respiratory causes (MI, PE, arrhythmia).'
      },
      {
        id: 'safe-holistic',
        label: 'Perform ECG/medical workup first; once cleared, validate symptoms & explain panic physiology.',
        good: true,
        feedback:
          'Clinically safe and empathetic! Ruling out serious medical causes first protects patient safety while respectful explanation builds trust.'
      }
    ]
  },
  {
    id: 'fnd-weakness',
    prompt: 'A patient with functional limb weakness asks, "Do you think I am making this up because the MRI was normal?"',
    options: [
      {
        id: 'head',
        label: '"The scan is normal, so physically there is nothing wrong—it is all in your head."',
        good: false,
        feedback:
          'Dismissive language damages the therapeutic alliance and ignores that FND is a genuine condition involving altered nervous system functioning.'
      },
      {
        id: 'validate-fnd',
        label: '"Your symptoms are real. The MRI rules out structural damage, while FND affects how nervous system signals run."',
        good: true,
        feedback:
          'Best practice! Validates genuine suffering, explains normal imaging clearly, and opens the door to rehabilitation.'
      }
    ]
  }
];

export default function PsychologicalDisordersInHealthcareAnimation() {
  const [activeTab, setActiveTab] = useState('differential');
  const [diffId, setDiffId] = useState('gad-vs-panic');
  const [stressActive, setStressActive] = useState(true);
  const [selectedNode, setSelectedNode] = useState('cns');
  const [commId, setCommId] = useState('chest-pain');
  const [chosenReply, setChosenReply] = useState(null);

  const activeDiff = DIFFERENTIAL_CASES.find((d) => d.id === diffId) || DIFFERENTIAL_CASES[0];
  const activeNode = GUT_BRAIN_NODES.find((n) => n.id === selectedNode) || GUT_BRAIN_NODES[0];
  const activeComm = COMM_SCENARIOS.find((c) => c.id === commId) || COMM_SCENARIOS[0];
  const replyObj = activeComm.options.find((o) => o.id === chosenReply);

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
              background: '#fef2f2',
              border: '1px solid #fecaca',
              display: 'grid',
              placeItems: 'center',
              color: '#dc2626'
            }}
          >
            <HeartPulse size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              Psychological Comorbidity & Mind–Body Clinical Simulator
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Compare anxiety, depression, somatic/FND presentations, gut–brain pathways, and safe clinical communication
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'differential', label: '1. Clinical Differentials', icon: Stethoscope },
            { id: 'mindbody', label: '2. Mind–Body & Gut–Brain', icon: Brain },
            { id: 'communication', label: '3. Safe Communication', icon: ShieldAlert }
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
                  border: active ? '1px solid #0284c7' : '1px solid #e2e8f0',
                  background: active ? '#0284c7' : '#f8fafc',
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

      {/* TAB 1: Differentials */}
      {activeTab === 'differential' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {DIFFERENTIAL_CASES.map((dc) => {
              const active = dc.id === diffId;
              return (
                <button
                  key={dc.id}
                  type="button"
                  onClick={() => setDiffId(dc.id)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? `1.5px solid ${dc.color}` : '1px solid #e2e8f0',
                    background: active ? dc.color : '#ffffff',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {dc.title}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: '12px' }}>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontWeight: '800', fontSize: '13.5px', color: activeDiff.color, marginBottom: '8px' }}>
                {activeDiff.leftTitle}
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: '#334155', lineHeight: 1.55 }}>
                {activeDiff.leftPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontWeight: '800', fontSize: '13.5px', color: activeDiff.color, marginBottom: '8px' }}>
                {activeDiff.rightTitle}
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: '#334155', lineHeight: 1.55 }}>
                {activeDiff.rightPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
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
              <strong>Clinical Pearl:</strong> {activeDiff.clinicalPearl}
            </span>
          </div>
        </div>
      )}

      {/* TAB 2: Mind-Body & Gut-Brain Axis */}
      {activeTab === 'mindbody' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#334155' }}>
              Click each biological node to trace bidirectional communication:
            </span>
            <button
              type="button"
              onClick={() => setStressActive((s) => !s)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer',
                border: stressActive ? '1px solid #dc2626' : '1px solid #0d9488',
                background: stressActive ? '#fef2f2' : '#f0fdfa',
                color: stressActive ? '#dc2626' : '#0f766e'
              }}
            >
              State: {stressActive ? 'Active Pain / Stress Cycle' : 'Regulated / Holistic Support'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(170px, 100%), 1fr))', gap: '10px' }}>
            {GUT_BRAIN_NODES.map((node) => {
              const active = node.id === selectedNode;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNode(node.id)}
                  style={{
                    textAlign: 'left',
                    padding: '12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                    background: active ? '#f0f9ff' : '#f8fafc',
                    color: '#0f172a'
                  }}
                >
                  <div style={{ fontSize: '12.5px', fontWeight: '800', color: active ? '#0369a1' : '#0f172a' }}>
                    {node.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontWeight: '800', fontSize: '14px', color: '#0369a1', marginBottom: '4px' }}>
              {activeNode.title}
            </div>
            <div style={{ fontSize: '13px', color: '#334155', lineHeight: 1.5, marginBottom: '10px' }}>
              {activeNode.role}
            </div>
            <div
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                background: stressActive ? '#fff7ed' : '#f0fdf4',
                border: stressActive ? '1px solid #fed7aa' : '1px solid #bbf7d0',
                fontSize: '12.5px',
                color: '#1e293b',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Activity size={16} color={stressActive ? '#ea580c' : '#16a34a'} style={{ flexShrink: 0 }} />
              <span>
                {stressActive
                  ? 'Chronic pain or stress amplifies autonomic arousal, visceral sensitivity, sleep disruption, and adherence difficulty.'
                  : 'Coordinated medical care, psychological support, and barrier reduction help calm bidirectional amplification.'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Safe Clinical Communication */}
      {activeTab === 'communication' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {COMM_SCENARIOS.map((sc, idx) => {
              const active = sc.id === commId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setCommId(sc.id);
                    setChosenReply(null);
                  }}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1px solid #0284c7' : '1px solid #e2e8f0',
                    background: active ? '#f0f9ff' : '#ffffff',
                    color: active ? '#0369a1' : '#334155'
                  }}
                >
                  Clinical Scenario #{idx + 1}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
            <p style={{ margin: '0 0 12px', fontSize: '13.5px', fontWeight: '700', color: '#0f172a' }}>
              {activeComm.prompt}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: '10px' }}>
              {activeComm.options.map((opt) => {
                const chosen = chosenReply === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChosenReply(opt.id)}
                    style={{
                      textAlign: 'left',
                      padding: '12px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      border: chosen
                        ? opt.good
                          ? '1.5px solid #16a34a'
                          : '1.5px solid #dc2626'
                        : '1px solid #cbd5e1',
                      background: chosen ? (opt.good ? '#f0fdf4' : '#fef2f2') : '#ffffff',
                      color: '#1e293b',
                      fontSize: '12.5px',
                      lineHeight: 1.45,
                      fontWeight: '600'
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {replyObj && (
              <div
                style={{
                  marginTop: '14px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: replyObj.good ? '#f0fdf4' : '#fef2f2',
                  border: replyObj.good ? '1px solid #bbf7d0' : '1px solid #fecaca',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: '#1e293b'
                }}
              >
                {replyObj.good ? (
                  <CheckCircle2 size={18} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />
                ) : (
                  <AlertTriangle size={18} color="#dc2626" style={{ flexShrink: 0, marginTop: '2px' }} />
                )}
                <span>{replyObj.feedback}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
