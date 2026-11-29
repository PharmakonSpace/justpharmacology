import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  FileWarning,
  Lock,
  ShieldCheck,
  Sparkles,
  Stethoscope
} from 'lucide-react';

const BIAS_REWRITES = [
  {
    id: 'uncooperative',
    avoid: '“Patient is uncooperative.”',
    prefer: '“Patient declined the proposed procedure after the risks, benefits, and alternatives were discussed.”',
    principle: 'Record observable actions and informed refusal rather than attributing motive.'
  },
  {
    id: 'non-compliant',
    avoid: '“Patient is non-compliant.”',
    prefer: '“Patient reports missing approximately three doses per week due to nausea after evening tablets.”',
    principle: 'Identify concrete barriers (e.g., adverse effects) so the team can adapt treatment.'
  },
  {
    id: 'difficult',
    avoid: '“Patient is difficult.”',
    prefer: '“Patient raised voice during consultation and requested to speak with the supervising clinician.”',
    principle: 'Describe behaviour objectively without stigmatising future clinicians’ perceptions.'
  },
  {
    id: 'drug-seeking',
    avoid: '“Patient is drug-seeking.”',
    prefer: '“Patient requested additional analgesia and reported persistent 8/10 pain despite current schedule.”',
    principle: 'Separate verifiable pain reports and requests from unsupported diagnostic assumptions.'
  }
];

const CONSENT_PILLARS = [
  {
    id: 'capacity',
    title: '1. Capacity',
    summary: 'Decision-specific and time-specific ability to Understand, Retain, Use/Weigh, and Communicate a choice.',
    clinicalCheck: 'Check glasses/hearing aids first; assess capacity separately for a simple blood test vs. complex surgery.'
  },
  {
    id: 'disclosure',
    title: '2. Disclosure',
    summary: 'Explain diagnosis, proposed care, benefits, material risks, alternatives, and consequences of declining.',
    clinicalCheck: 'Use plain language rather than relying on dense pamphlets or a rushed signature alone.'
  },
  {
    id: 'understanding',
    title: '3. Understanding',
    summary: 'Confirm comprehension through Teach-Back rather than assuming silence equals agreement.',
    clinicalCheck: '“Just so I know I explained clearly, could you tell me in your own words what this medicine is for?”'
  },
  {
    id: 'voluntariness',
    title: '4. Voluntariness',
    summary: 'Choice made freely without coercion, threats, or undue pressure from clinicians or family.',
    clinicalCheck: 'Involve supportive family only with the capacitated patient’s permission.'
  }
];

const PRIVACY_SCENARIOS = [
  {
    id: 'tpo',
    label: 'HIPAA & TPO Scope',
    rule: 'Treatment, Payment & Operations (US Law)',
    detail: 'Permits sharing relevant PHI for coordinated care, billing, and quality/operations—while applying minimum necessary limits where required. Note: HIPAA is US law; clinicians in India and elsewhere follow local privacy statutes and institutional policies.'
  },
  {
    id: 'exceptions',
    label: 'Legal Exceptions',
    rule: 'Narrow, Jurisdiction-Specific Disclosures',
    detail: 'Includes credible threats to identifiable third parties, imminent serious self-harm, mandatory abuse/neglect reporting, notifiable diseases (e.g., TB, cholera), and valid court orders—always sharing only the minimum necessary information.'
  },
  {
    id: 'everyday',
    label: 'Everyday Privacy Risks',
    rule: 'Corridors, Screens & Voicemails',
    detail: 'Avoid patient identifiers in elevators or waiting areas, lock unattended charts/screens, use only approved digital channels, and leave minimal callbacks without clinical details on voicemail.'
  }
];

const SOAP_CASE = [
  {
    key: 'S',
    title: 'Subjective',
    badge: 'PATIENT’S VOICE',
    entry: '“Patient reports persistent dry cough for 3 weeks. States lisinopril was stopped 5 days ago due to constant throat tickle.”',
    note: 'Captures reported symptoms, timeline, and adherence reason—without jumping to a final cause.'
  },
  {
    key: 'O',
    title: 'Objective',
    badge: 'MEASURABLE DATA',
    entry: 'BP: 154/98 mmHg | HR: 74 bpm regular | RR: 16/min | Lungs: Clear breath sounds bilaterally.',
    note: 'Records verifiable vital signs and exam findings with exact units, separated from patient reports.'
  },
  {
    key: 'A',
    title: 'Assessment',
    badge: 'CLINICAL SYNTHESIS',
    entry: '1) Elevated BP requiring review; 2) Persistent dry cough—possible ACE-inhibitor (bradykinin) link vs. other causes; 3) Discontinuation due to symptom concern.',
    note: 'Synthesises S + O into a reasoned problem list and differential without overclaiming from one reading.'
  },
  {
    key: 'P',
    title: 'Plan (+ I & E)',
    badge: 'ACTION & EVALUATION',
    entry: 'Review alternative antihypertensive if indicated, counsel on benefits/adverse effects, verify via Teach-Back, and recheck BP & cough at follow-up (SOAPIE adds Intervention & Evaluation).',
    note: 'Specifies concrete next steps, counselling, monitoring, and closes the loop at follow-up.'
  }
];

const DISCHARGE_PILLARS = [
  { key: 'D', label: 'Diagnosis', detail: 'Admission and confirmed final diagnoses, distinguishing unresolved issues.' },
  { key: 'H', label: 'Hospital Course', detail: 'Key tests, procedures, treatments, complications, and clinical response.' },
  { key: 'M', label: 'Med Reconciliation', detail: 'Compare pre-admission vs. discharge list: started, continued, stopped, dose changes, and durations.' },
  { key: 'F', label: 'Follow-Up', detail: 'Exact clinic/provider, pending results, date/time—or clear booking instructions if unconfirmed.' },
  { key: 'R', label: 'Red Flags', detail: 'Specific urgent symptoms (e.g., chest pain, severe breathlessness) and whom to contact—never “return if worse.”' }
];

export default function ClinicalDocumentationEthicsAnimation() {
  const [activeTab, setActiveTab] = useState('charting');
  const [selectedBias, setSelectedBias] = useState('uncooperative');
  const [correctionMode, setCorrectionMode] = useState('paper');
  const [selectedPillar, setSelectedPillar] = useState('capacity');
  const [selectedPrivacy, setSelectedPrivacy] = useState('tpo');
  const [selectedSoap, setSelectedSoap] = useState('S');

  const activeBias = BIAS_REWRITES.find((b) => b.id === selectedBias) || BIAS_REWRITES[0];
  const activePillar = CONSENT_PILLARS.find((p) => p.id === selectedPillar) || CONSENT_PILLARS[0];
  const activePrivacy = PRIVACY_SCENARIOS.find((s) => s.id === selectedPrivacy) || PRIVACY_SCENARIOS[0];
  const activeSoap = SOAP_CASE.find((s) => s.key === selectedSoap) || SOAP_CASE[0];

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
            <Stethoscope size={20} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>
              Clinical Documentation, Consent &amp; SOAP Workbench
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>
              Practice bias-free charting, informed consent &amp; capacity checks, privacy rules, and SOAP/discharge handovers
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'charting', label: '1. Objective Charting', icon: FileCheck2 },
            { id: 'consent', label: '2. Consent & Privacy', icon: ShieldCheck },
            { id: 'soap', label: '3. SOAP & Discharge', icon: ClipboardList }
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

      {/* TAB 1: Objective Charting & Error Repair */}
      {activeTab === 'charting' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {BIAS_REWRITES.map((item) => {
              const active = item.id === selectedBias;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedBias(item.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #1d4ed8' : '1px solid #e2e8f0',
                    background: active ? '#1d4ed8' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {item.avoid.replace(/[“”]/g, '')}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: '12px' }}>
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: '800', color: '#b91c1c', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <FileWarning size={14} /> AVOID PEJORATIVE LABEL
              </div>
              <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#7f1d1d', marginBottom: '6px' }}>{activeBias.avoid}</div>
              <div style={{ fontSize: '12px', color: '#991b1b' }}>Communicates judgement without verifiable clinical facts.</div>
            </div>

            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: '800', color: '#047857', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={14} /> PREFER OBSERVABLE RECORD
              </div>
              <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#065f46', marginBottom: '6px' }}>{activeBias.prefer}</div>
              <div style={{ fontSize: '12px', color: '#047857' }}>{activeBias.principle}</div>
            </div>
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#1e293b' }}>
                Transparent Error Correction Protocol
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {[
                  { id: 'paper', label: 'Paper Record' },
                  { id: 'ehr', label: 'Electronic (EHR)' }
                ].map((m) => {
                  const active = correctionMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setCorrectionMode(m.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: active ? '1px solid #0284c7' : '1px solid #cbd5e1',
                        background: active ? '#0284c7' : '#ffffff',
                        color: active ? '#ffffff' : '#334155'
                      }}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>
            {correctionMode === 'paper' ? (
              <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>
                Draw a <strong>single line</strong> through the error so it remains legible (<span style={{ textDecoration: 'line-through', color: '#b91c1c' }}>500 mg</span> → <strong style={{ color: '#047857' }}>50 mg</strong>), add the correct entry, date, time, and initials/signature. <strong>Never</strong> use correction fluid or erase the original text.
              </div>
            ) : (
              <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>
                Use the authorised <strong>addendum or amendment workflow</strong>. Never backdate or delete entries—EHR audit trails must preserve who entered/modified the note, exact timestamps, and what changed.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Consent, Capacity & Confidentiality */}
      {activeTab === 'consent' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CONSENT_PILLARS.map((p) => {
              const active = p.id === selectedPillar;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPillar(p.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #0d9488' : '1px solid #e2e8f0',
                    background: active ? '#0d9488' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {p.title}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#f0fdfa', border: '1px solid #99f6e4', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '13px', fontWeight: '800', color: '#0f766e', marginBottom: '4px' }}>
              {activePillar.title} — Informed Consent Element
            </div>
            <div style={{ fontSize: '13px', color: '#1e293b', lineHeight: 1.5, marginBottom: '6px' }}>{activePillar.summary}</div>
            <div style={{ fontSize: '12.5px', color: '#0f766e', fontWeight: '600' }}>Bedside Check: {activePillar.clinicalCheck}</div>
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#1e293b', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Lock size={14} color="#1d4ed8" /> Confidentiality &amp; Disclosure Boundaries
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {PRIVACY_SCENARIOS.map((sc) => {
                  const active = sc.id === selectedPrivacy;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedPrivacy(sc.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: active ? '1px solid #1d4ed8' : '1px solid #cbd5e1',
                        background: active ? '#1d4ed8' : '#ffffff',
                        color: active ? '#ffffff' : '#334155'
                      }}
                    >
                      {sc.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#1e40af', marginBottom: '4px' }}>{activePrivacy.rule}</div>
            <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.55 }}>{activePrivacy.detail}</div>
          </div>
        </div>
      )}

      {/* TAB 3: SOAP Note & Discharge Handover */}
      {activeTab === 'soap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SOAP_CASE.map((s) => {
              const active = s.key === selectedSoap;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSelectedSoap(s.key)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    border: active ? '1.5px solid #7c3aed' : '1px solid #e2e8f0',
                    background: active ? '#7c3aed' : '#f8fafc',
                    color: active ? '#ffffff' : '#334155'
                  }}
                >
                  {s.key} — {s.title}
                </button>
              );
            })}
          </div>

          <div style={{ background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#6d28d9', marginBottom: '4px' }}>
              {activeSoap.badge} · LISINOPRIL COUGH &amp; BP CASE
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#1e293b', lineHeight: 1.5, marginBottom: '6px' }}>
              {activeSoap.entry}
            </div>
            <div style={{ fontSize: '12.5px', color: '#4c1d95' }}>{activeSoap.note}</div>
          </div>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
            <div style={{ fontSize: '12.5px', fontWeight: '800', color: '#0f172a', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={15} color="#0284c7" /> Safe Discharge Summary Checklist (5 Essential Handover Pillars)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: '8px' }}>
              {DISCHARGE_PILLARS.map((d) => (
                <div
                  key={d.key}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '9px 11px'
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: '800', color: '#0369a1', marginBottom: '2px' }}>
                    {d.key} — {d.label}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#475569', lineHeight: 1.45 }}>{d.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
