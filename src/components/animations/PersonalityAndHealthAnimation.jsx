import React, { useState } from 'react';
import {
  UserCheck,
  Compass,
  HeartHandshake,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Shield,
  Sliders
} from 'lucide-react';

const OCEAN_TRAITS = [
  {
    key: 'O',
    name: 'Openness',
    color: '#7c3aed',
    meaning: 'Curiosity, imagination, and openness to ideas or experiences.',
    clinicalConsideration:
      'May enjoy learning about care options and rationale; still evaluate preferences individually rather than assuming acceptance or rejection of standard care.'
  },
  {
    key: 'C',
    name: 'Conscientiousness',
    color: '#0d9488',
    meaning: 'Organization, planning, dependability, and self-regulation.',
    clinicalConsideration:
      'Often supports appointment and medication routines, yet cost, side effects, complexity, and access still require practical attention.'
  },
  {
    key: 'E',
    name: 'Extraversion',
    color: '#d97706',
    meaning: 'Sociability, energy in interaction, and outward engagement.',
    clinicalConsideration:
      'More talkative patients are not automatically more informed, and quieter patients may prefer written takeaways or unhurried prompts.'
  },
  {
    key: 'A',
    name: 'Agreeableness',
    color: '#0284c7',
    meaning: 'Cooperation, warmth, and desire to maintain harmony.',
    clinicalConsideration:
      'May hesitate to disagree or report side effects to avoid seeming difficult—explicitly invite questions and honest feedback.'
  },
  {
    key: 'N',
    name: 'Neuroticism',
    color: '#e11d48',
    meaning: 'Tendency to experience negative emotions such as worry or distress.',
    clinicalConsideration:
      'May notice bodily sensations closely or worry about side effects. Assess every reported symptom on clinical merits rather than dismissing it as anxiety.'
  }
];

const LOCUS_ORIENTATIONS = [
  {
    id: 'internal',
    title: 'Internal Locus of Control',
    color: '#0d9488',
    belief: '"My daily choices and actions can influence my health."',
    strength: 'Supports active self-management, symptom tracking, and collaborative problem-solving.',
    caution: 'Avoid implying patients are solely to blame for medical outcomes beyond their control.'
  },
  {
    id: 'powerful',
    title: 'Powerful-Others Locus',
    color: '#0284c7',
    belief: '"Clinicians and medical experts primarily determine my health outcomes."',
    strength: 'Encourages trust in clinical guidance and attendance at follow-up visits.',
    caution: 'Patients may follow clinic instructions well yet need practical scaffolding for independent home routines.'
  },
  {
    id: 'chance',
    title: 'Chance / Fate Locus',
    color: '#7c3aed',
    belief: '"Luck, genetics, or fate mainly decide what happens to my health."',
    strength: 'Reflects realistic humility about uncertainty when framed gently.',
    caution: 'Explore respectfully what treatment can—and cannot—realistically influence instead of assuming disengagement.'
  }
];

const ROGERS_SCENARIOS = [
  {
    id: 'side-effects',
    patientStatement: '"I stopped taking the evening tablet twice this week—I feel embarrassed admitting it, and I’m worried you’ll think I’m irresponsible."',
    responses: [
      {
        id: 'judgmental',
        label: 'Labeling / Directive Response',
        text: '"You need to be more conscientious and just stick to the schedule if you want to get better."',
        good: false,
        feedback:
          'Reduces the person to a personality judgment and shuts down disclosure about real barriers or side effects.'
      },
      {
        id: 'person-centred',
        label: 'Person-Centred Response (Rogers’ Core Conditions)',
        text: '"Thank you for telling me honestly. There is nothing to be embarrassed about—it sounds like something about that evening dose has been tough. What made it hardest for you?"',
        good: true,
        feedback:
          'Combines unconditional positive regard, genuineness, and empathy to invite honest problem-solving without blame.'
      }
    ]
  },
  {
    id: 'worry',
    patientStatement: '"I keep checking my pulse every hour because the leaflet mentioned dizziness. Maybe I’m just overthinking everything."',
    responses: [
      {
        id: 'dismissive',
        label: 'Trait-Dismissive Response',
        text: '"You tend to worry a lot, so try not to focus on normal sensations."',
        good: false,
        feedback:
          'Dismisses symptom reporting through a personality assumption instead of checking clinically.'
      },
      {
        id: 'person-centred',
        label: 'Empathy + Clinical Clarity',
        text: '"It makes sense you want to stay alert after reading that warning. Let’s check your blood pressure and pulse together and review which signs actually need attention."',
        good: true,
        feedback:
          'Validates the patient’s perspective while maintaining clinical rigor and clear boundaries.'
      }
    ]
  }
];

export default function PersonalityAndHealthAnimation() {
  const [activeTab, setActiveTab] = useState('ocean');
  const [selectedTrait, setSelectedTrait] = useState('C');
  const [locusId, setLocusId] = useState('internal');
  const [scenarioId, setScenarioId] = useState('side-effects');
  const [chosenReply, setChosenReply] = useState(null);

  const traitObj = OCEAN_TRAITS.find((t) => t.key === selectedTrait) || OCEAN_TRAITS[0];
  const locusObj = LOCUS_ORIENTATIONS.find((l) => l.id === locusId) || LOCUS_ORIENTATIONS[0];
  const activeScenario = ROGERS_SCENARIOS.find((s) => s.id === scenarioId) || ROGERS_SCENARIOS[0];
  const replyObj = activeScenario.responses.find((r) => r.id === chosenReply);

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
            <UserCheck size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              Personality, Health Beliefs & Person-Centred Care Explorer
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Explore Big Five dimensions, locus of control nuances, and Rogers’ core conditions
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'ocean', label: '1. Big Five (OCEAN)', icon: Sliders },
            { id: 'locus', label: '2. Locus & Patterns', icon: Compass },
            { id: 'rogers', label: '3. Person-Centred Care', icon: HeartHandshake }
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

      {/* TAB 1: Big Five OCEAN */}
      {activeTab === 'ocean' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {OCEAN_TRAITS.map((tr) => {
              const active = tr.key === selectedTrait;
              return (
                <button
                  key={tr.key}
                  type="button"
                  onClick={() => setSelectedTrait(tr.key)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? `1.5px solid ${tr.color}` : '1px solid #e2e8f0',
                    background: active ? tr.color : '#ffffff',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '6px',
                      background: active ? 'rgba(255,255,255,0.22)' : '#f1f5f9',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: '800'
                    }}
                  >
                    {tr.key}
                  </span>
                  {tr.name}
                </button>
              );
            })}
          </div>

          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderLeft: `4px solid ${traitObj.color}`,
              borderRadius: '12px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <div style={{ fontSize: '15px', fontWeight: '800', color: traitObj.color }}>
              {traitObj.key} — {traitObj.name}
            </div>
            <div style={{ fontSize: '13px', color: '#1e293b', lineHeight: 1.5 }}>
              <strong>Dimension Focus:</strong> {traitObj.meaning}
            </div>
            <div
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '12px',
                fontSize: '13px',
                color: '#334155',
                lineHeight: 1.5
              }}
            >
              <strong>Clinical Care Consideration:</strong> {traitObj.clinicalConsideration}
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Shield size={14} color={traitObj.color} />
              Dimensions describe broad tendencies—not fixed diagnostic categories or guarantees of behavior.
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Locus of Control & Type A-D Nuance */}
      {activeTab === 'locus' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {LOCUS_ORIENTATIONS.map((loc) => {
              const active = loc.id === locusId;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setLocusId(loc.id)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? `1.5px solid ${loc.color}` : '1px solid #e2e8f0',
                    background: active ? loc.color : '#ffffff',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {loc.title}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontWeight: '800', fontSize: '14.5px', color: locusObj.color, marginBottom: '6px' }}>
              {locusObj.title}
            </div>
            <div style={{ fontStyle: 'italic', fontSize: '13px', color: '#1e293b', marginBottom: '12px' }}>
              {locusObj.belief}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '10px' }}>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '10px', fontSize: '12.5px', color: '#1e293b' }}>
                <strong style={{ color: '#15803d' }}>Clinical Strength:</strong> {locusObj.strength}
              </div>
              <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '8px', padding: '10px', fontSize: '12.5px', color: '#1e293b' }}>
                <strong style={{ color: '#b45309' }}>Avoid Stereotyping:</strong> {locusObj.caution}
              </div>
            </div>
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontWeight: '800', fontSize: '12.5px', color: '#0f172a', marginBottom: '6px' }}>
              Historical Type A–D Behavior Concepts (Evidence & Limits)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: '8px', fontSize: '12px', color: '#334155' }}>
              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px' }}>
                <strong>Type A / B:</strong> Historical time-urgency vs. relaxed patterns; not diagnoses or guaranteed predictors.
              </div>
              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px' }}>
                <strong>Type C:</strong> Popular conflict-avoidant concept; not a clinical category or proven disease cause.
              </div>
              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '9px' }}>
                <strong>Type D:</strong> Research construct (negative affectivity + social inhibition); not a fixed risk multiplier.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Rogers' Person-Centred Dialogue */}
      {activeTab === 'rogers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {ROGERS_SCENARIOS.map((sc, idx) => {
              const active = sc.id === scenarioId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setScenarioId(sc.id);
                    setChosenReply(null);
                  }}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1px solid #0d9488' : '1px solid #e2e8f0',
                    background: active ? '#f0fdfa' : '#ffffff',
                    color: active ? '#0f766e' : '#334155'
                  }}
                >
                  Clinical Moment #{idx + 1}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11.5px', fontWeight: '700', color: '#64748b', marginBottom: '6px' }}>
              PATIENT STATEMENT
            </div>
            <blockquote
              style={{
                margin: '0 0 14px',
                padding: '10px 14px',
                background: '#ffffff',
                borderLeft: '3px solid #7c3aed',
                borderRadius: '6px',
                fontSize: '13px',
                color: '#1e293b',
                fontStyle: 'italic'
              }}
            >
              {activeScenario.patientStatement}
            </blockquote>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: '10px' }}>
              {activeScenario.responses.map((resp) => {
                const chosen = chosenReply === resp.id;
                return (
                  <button
                    key={resp.id}
                    type="button"
                    onClick={() => setChosenReply(resp.id)}
                    style={{
                      textAlign: 'left',
                      padding: '12px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      border: chosen
                        ? resp.good
                          ? '1.5px solid #16a34a'
                          : '1.5px solid #d97706'
                        : '1px solid #cbd5e1',
                      background: chosen ? (resp.good ? '#f0fdf4' : '#fffbeb') : '#ffffff',
                      color: '#0f172a'
                    }}
                  >
                    <div style={{ fontSize: '11.5px', fontWeight: '800', color: resp.good ? '#0f766e' : '#b45309', marginBottom: '4px' }}>
                      {resp.label}
                    </div>
                    <div style={{ fontSize: '12.5px', lineHeight: 1.45, color: '#334155' }}>{resp.text}</div>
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
                  background: replyObj.good ? '#f0fdf4' : '#fffbeb',
                  border: replyObj.good ? '1px solid #bbf7d0' : '1px solid #fde68a',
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
                  <AlertTriangle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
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
