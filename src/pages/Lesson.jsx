import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { lessons } from '../data/lessons';
import Animation from '../components/animations/Animation';
import Quiz from '../components/quiz/Quiz';
import VideoEmbed from '../components/video/VideoEmbed';
import Breadcrumbs from '../components/navigation/Breadcrumbs';
import SectionContentFormatter from '../components/SectionContentFormatter';
import LessonInfographic from '../components/lessons/LessonInfographic';
import LessonMobileNav from '../components/lessons/LessonMobileNav';
import NotFound from './NotFound';
import { completeLesson } from '../utils/progress';
import { readTime } from '../utils/format';
import { usePageSEO, buildLessonSchema, DEFAULT_SEO } from '../utils/seo';

const safeArray = (v) => (Array.isArray(v) ? v : []);

/**
 * Dynamically extract and normalize any step-by-step clinical protocol or framework
 * from any lesson without requiring manual modifications to App.jsx.
 */
function getLessonStepSections(lesson) {
  if (!lesson) return [];
  const sections = [];

  // Match standard 'steps', 'protocolSteps', 'processSteps', or any key ending in 'Steps'
  const stepKeys = Object.keys(lesson).filter((k) => {
    if (k === 'steps' || k === 'processSteps' || k === 'protocolSteps') return true;
    if (k.endsWith('Steps') && Array.isArray(lesson[k]) && lesson[k].length > 0) return true;
    return false;
  });

  stepKeys.forEach((key) => {
    const rawItems = safeArray(lesson[key]);
    if (rawItems.length === 0) return;

    let title = lesson.stepsTitle;
    let icon = lesson.stepsIcon || '📋';
    const id = `sec-${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`;

    if (!title) {
      if (key === 'spikesSteps') {
        title = 'Six-Stage SPIKES Protocol';
        icon = '🛡️';
      } else if (key === 'solerSteps') {
        title = '5-Step SOLER Framework Breakdown';
        icon = '🧘';
      } else if (key === 'psychologicalFirstAidSteps') {
        title = 'Four-Step Psychological First Aid Sequence';
        icon = '🛡️';
      } else if (key === 'clinicalReflectiveLogSteps') {
        title = 'Seven-Stage Clinical Reflective Protocol';
        icon = '📝';
      } else if (key === 'humanVisionSteps') {
        title = 'Eight-Stage Human Vision Physiological Sequence';
        icon = '👁️';
      } else if (key === 'clinicalCommunicationSteps') {
        title = 'Five-Step Clinical Communication Loop';
        icon = '📡';
      } else if (key === 'clinicalQuestioningSteps') {
        title = 'Eight-Stage Clinical Questioning & History-Taking Protocol';
        icon = '💬';
      } else if (key === 'anatomicalSteps') {
        title = 'Eight-Stage Anatomical Orientation & Localization Protocol';
        icon = '🧭';
      } else if (
        key === 'physiologySteps' ||
        key === 'hearingSteps' ||
        key === 'hearingPhysiologySteps'
      ) {
        title = 'Eight-Stage Auditory Transmission & Mechanotransduction Sequence';
        icon = '👂';
      } else if (key === 'stressSteps') {
        title = 'Eight-Stage Stress Appraisal & Coping Sequence';
        icon = '🧠';
      } else if (key === 'healthBeliefSteps') {
        title = 'Eight-Stage Health Belief to Action Sequence';
        icon = '🎯';
      } else if (key === 'personalitySteps') {
        title = 'Eight-Stage Personality-Informed & Person-Centred Care Sequence';
        icon = '🧩';
      } else if (key === 'biopsychosocialSteps') {
        title =
          lesson.id === 'carl-rogers-client-centered-therapy'
            ? 'Rogerian Client-Centered Process & Key Principles'
            : 'Core Subfields & Process Stages';
        icon = '🧠';
      } else {
        const words = key.replace(/([A-Z])/g, ' $1').trim();
        title = words.charAt(0).toUpperCase() + words.slice(1);
      }
    }

    const items = rawItems.map((st, idx) => ({
      step: st.step || st.letter || st.stage || String(idx + 1),
      title: st.title || st.name || `Step ${idx + 1}`,
      description: st.action || st.description || st.content || '',
      clinicalTip: st.clinicalTip || st.tip || null,
      color: st.color || (key === 'solerSteps' ? '#0f766e' : key === 'psychologicalFirstAidSteps' ? '#0284c7' : '#0f766e'),
      bg: st.bg || '#f8fafc',
    }));

    sections.push({
      id,
      key,
      title,
      icon,
      items,
    });
  });

  return sections;
}

function Lesson({ id }) {
  const nav = useNavigate();
  const l = lessons.find((x) => x.id === id);
  const index = lessons.findIndex((x) => x.id === id);

  // Build Schema.org LearningResource & MedicalWebPage JSON-LD
  const lessonSchema = useMemo(() => {
    if (!l) return null;
    return buildLessonSchema(l, `${DEFAULT_SEO.siteUrl}/lesson/${l.id}`);
  }, [l]);

  usePageSEO({
    title: l ? `${l.title} — Pharmacology Lesson` : 'Lesson Not Found',
    description:
      l?.description ||
      (l ? `${l.title}: comprehensive pharmacology lesson with clinical applications, diagrams, and quiz.` : ''),
    keywords: l
      ? `${l.title}, ${l.topic || 'pharmacology'}, pharmacology lesson, mechanism of action, clinical pearls, Dr. Manoj Goyal, pharmacy study`
      : '',
    canonicalPath: l ? `/lesson/${l.id}` : undefined,
    ogType: 'article',
    jsonLd: lessonSchema,
  });

  // Dynamic table of contents based on present lesson sections
  const tocItems = useMemo(() => {
    if (!l) return [];
    const items = [];
    if (safeArray(l.objectives).length > 0) {
      items.push({ id: 'sec-objectives', label: 'Objectives', icon: '🎯' });
    }
    if (l.infographic) {
      items.push({ id: 'sec-infographic', label: 'Master Infographic', icon: '🖼️' });
    }
    safeArray(l.sections).forEach((s, idx) => {
      items.push({
        id: s.id ? `sec-${s.id}` : `sec-section-${idx}`,
        label: s.heading,
        icon: '📄',
      });
    });
    // Automatically register ANY steps / clinical protocols without manual App.jsx changes
    const stepSections = getLessonStepSections(l);
    stepSections.forEach((sec) => {
      items.push({ id: sec.id, label: sec.title, icon: sec.icon });
    });

    if (safeArray(l.frameworks).length > 0) {
      items.push({ id: 'sec-frameworks', label: 'Clinical Frameworks', icon: '🩺' });
    }
    if (safeArray(l.tables).length > 0 || l.comparisonTable) {
      items.push({ id: 'sec-tables', label: 'Comparison & Data Tables', icon: '📊' });
    }
    if (safeArray(l.customSections).length > 0) {
      safeArray(l.customSections).forEach((cs, idx) => {
        items.push({
          id: cs.id ? `sec-${cs.id}` : `sec-custom-${idx}`,
          label: cs.title || cs.heading || 'Additional Section',
          icon: cs.icon || '📌',
        });
      });
    }
    if (l.animation) {
      items.push({ id: 'sec-animation', label: 'Interactive explanation', icon: '🧬' });
    }
    if (l.video?.youtubeId) {
      items.push({ id: 'sec-video', label: 'Video', icon: '🎥' });
    }
    if (safeArray(l.transcript).length > 0) {
      items.push({ id: 'sec-transcript', label: 'Video Transcript', icon: '📝' });
    }
    if (safeArray(l.drugs).length > 0) {
      items.push({ id: 'sec-drugs', label: 'Drug cards', icon: '💊' });
    }
    if (safeArray(l.clinicalPearls).length > 0) {
      items.push({ id: 'sec-pearls', label: 'Clinical pearls', icon: '🩺' });
    }
    if (safeArray(l.mnemonics).length > 0) {
      items.push({ id: 'sec-mnemonics', label: 'Mnemonics', icon: '🧠' });
    }
    if (safeArray(l.keyPoints).length > 0) {
      items.push({ id: 'sec-key-points', label: 'Key points', icon: '⚡' });
    }
    if (safeArray(l.rapid).length > 0) {
      items.push({ id: 'sec-rapid', label: 'Rapid revision', icon: '⚡' });
    }
    if (l.selfAssessmentScorecard) {
      items.push({ id: 'sec-scorecard', label: 'Self-Assessment Scorecard', icon: '📊' });
    }
    if (safeArray(l.quiz).length > 0) {
      items.push({ id: 'sec-quiz', label: 'Quiz', icon: '📝' });
    }
    return items;
  }, [l]);

  const [activeSectionId, setActiveSectionId] = useState(tocItems[0]?.id || '');

  // Track active section as user scrolls
  useEffect(() => {
    if (tocItems.length === 0) return;
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 130;
      for (let i = tocItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(tocItems[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSectionId(tocItems[i].id);
          return;
        }
      }
      setActiveSectionId(tocItems[0]?.id || '');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocItems]);

  // Smooth scroll with sticky navbar offset
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      const navHeaderOffset = 85;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeaderOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSectionId(sectionId);
      try {
        window.history.replaceState(null, '', `#${sectionId}`);
      } catch {
        // ignore
      }
    }
  };

  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <main className="container lesson-page">
      <Breadcrumbs />

      <div className="lesson-hero">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <span className="pill">{l.level}</span>
          {l.topic && (
            <span
              style={{
                fontSize: '12px',
                fontWeight: '700',
                color: '#0f766e',
                background: '#f0fdfa',
                padding: '3px 10px',
                borderRadius: '999px',
                border: '1px solid #ccfbf1',
              }}
            >
              {l.topic}
            </span>
          )}
        </div>
        <h1>{l.title}</h1>
        <p>{l.description}</p>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginTop: '14px',
            paddingTop: '12px',
            borderTop: '1px solid #e2e8f0',
          }}
        >
          <span className="meta">
            ⏱ {readTime(l.time)} read · Lesson {index + 1} of {lessons.length}
          </span>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {l.infographic && (
              <button
                type="button"
                onClick={(e) => scrollToSection(e, 'sec-infographic')}
                style={{
                  background: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  padding: '5px 11px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#1d4ed8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                🖼️ Infographic
              </button>
            )}
            {safeArray(l.sections).length > 0 && (
              <button
                type="button"
                onClick={(e) => scrollToSection(e, l.sections[0].id ? `sec-${l.sections[0].id}` : 'sec-section-0')}
                style={{
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  padding: '5px 11px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#334155',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
                }}
              >
                📖 Start Guide
              </button>
            )}
            {l.animation && (
              <button
                type="button"
                onClick={(e) => scrollToSection(e, 'sec-animation')}
                style={{
                  background: '#f0fdfa',
                  border: '1px solid #99f6e4',
                  padding: '5px 11px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#0f766e',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                🧬 Simulator
              </button>
            )}
            {safeArray(l.frameworks).length > 0 && (
              <button
                type="button"
                onClick={(e) => scrollToSection(e, 'sec-frameworks')}
                style={{
                  background: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  padding: '5px 11px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#1d4ed8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                🩺 Frameworks
              </button>
            )}
            {(safeArray(l.tables).length > 0 || l.comparisonTable) && (
              <button
                type="button"
                onClick={(e) => scrollToSection(e, 'sec-tables')}
                style={{
                  background: '#f5f3ff',
                  border: '1px solid #ddd6fe',
                  padding: '5px 11px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#6d28d9',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                📊 Clinical Tables
              </button>
            )}
            {safeArray(l.keyPoints).length > 0 && (
              <button
                type="button"
                onClick={(e) => scrollToSection(e, 'sec-key-points')}
                style={{
                  background: '#fefce8',
                  border: '1px solid #fef08a',
                  padding: '5px 11px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#a16207',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                ⚡ Key Points
              </button>
            )}
            {safeArray(l.quiz).length > 0 && (
              <button
                type="button"
                onClick={(e) => scrollToSection(e, 'sec-quiz')}
                style={{
                  background: '#fdf2f8',
                  border: '1px solid #fbcfe8',
                  padding: '5px 11px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#be185d',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                📝 Quiz
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="lesson-layout">
        <article>
          {safeArray(l.objectives).length > 0 && (
            <section id="sec-objectives" className="content-card">
              <h2>🎯 Learning Objectives</h2>
              <ul>
                {safeArray(l.objectives).map((x, idx) => (
                  <li key={typeof x === 'string' ? `${idx}-${x}` : idx}>{typeof x === 'string' ? x : JSON.stringify(x)}</li>
                ))}
              </ul>
            </section>
          )}

          {l.infographic && (
            <LessonInfographic infographic={l.infographic} lessonTitle={l.title} />
          )}

          {safeArray(l.sections).map((s, idx) => (
            <section
              id={s.id ? `sec-${s.id}` : `sec-section-${idx}`}
              className="content-card"
              key={s.heading || idx}
            >
              <h2>
                <span className="section-num-badge">{String(idx + 1).padStart(2, '0')}</span>
                <span>{s.heading}</span>
              </h2>
              <SectionContentFormatter content={s.content} />
            </section>
          ))}

          {/* Dynamic Step-by-Step Protocols & Frameworks (renders any steps array automatically) */}
          {getLessonStepSections(l).map((sec) => (
            <section id={sec.id} className="content-card" key={sec.id}>
              <h2>{sec.icon} {sec.title}</h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    sec.items.length > 3
                      ? 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))'
                      : '1fr',
                  gap: '12px',
                  marginTop: '14px',
                }}
              >
                {sec.items.map((st, i) => (
                  <div
                    key={st.step + '-' + i}
                    style={{
                      padding: '14px 16px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '8px',
                      }}
                    >
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: st.color || '#0f766e',
                          color: '#fff',
                          display: 'grid',
                          placeItems: 'center',
                          fontWeight: 'bold',
                          fontSize: '12.5px',
                          flexShrink: 0,
                        }}
                      >
                        {st.step}
                      </span>
                      <strong style={{ fontSize: '14.5px', color: '#0f172a' }}>
                        {st.title}
                      </strong>
                    </div>
                    <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#334155', lineHeight: '1.5' }}>
                      {st.description}
                    </p>
                    {st.clinicalTip && (
                      <div style={{ fontSize: '12.5px', color: '#0f766e', fontWeight: '600', marginTop: '6px' }}>
                        💡 Clinical Tip: {st.clinicalTip}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Optional Comparison & Data Tables */}
          {(safeArray(l.tables).length > 0 || l.comparisonTable) && (
            <section id="sec-tables" className="content-card">
              <h2>📊 Clinical Comparison &amp; Reference Data</h2>
              {safeArray(l.tables || [l.comparisonTable]).map((tbl, idx) => (
                <div key={idx} style={{ marginTop: '12px', overflowX: 'auto' }}>
                  {tbl.title && <h3 style={{ fontSize: '14px', marginBottom: '8px', color: '#0f172a' }}>{tbl.title}</h3>}
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    {tbl.headers && (
                      <thead>
                        <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
                          {tbl.headers.map((h, hi) => (
                            <th key={hi} style={{ padding: '8px 12px', border: '1px solid #e2e8f0', fontWeight: 'bold' }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody>
                      {safeArray(tbl.rows).map((row, ri) => (
                        <tr key={ri} style={{ background: ri % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                          {row.map((cell, ci) => (
                            <td key={ci} style={{ padding: '8px 12px', border: '1px solid #e2e8f0', color: '#334155' }}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </section>
          )}

          {/* Optional Generic Custom Sections */}
          {safeArray(l.customSections).map((cs, idx) => (
            <section
              id={cs.id ? `sec-${cs.id}` : `sec-custom-${idx}`}
              className="content-card"
              key={cs.id || idx}
            >
              <h2>{cs.icon || '📌'} {cs.title || cs.heading}</h2>
              {cs.content && <p>{cs.content}</p>}
              {safeArray(cs.items).length > 0 && (
                <ul style={{ paddingLeft: '20px', marginTop: '8px', color: '#334155' }}>
                  {cs.items.map((it, iti) => (
                    <li key={iti}>{typeof it === 'string' ? it : it.label || it.text}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {safeArray(l.frameworks).length > 0 && (
            <section id="sec-frameworks" className="content-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    🩺 Clinical &amp; Physiological Sub-Frameworks
                  </h2>
                  <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>
                    Structured diagnostic models and functional sequential cascades
                  </p>
                </div>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#0f766e', background: '#f0fdfa', border: '1px solid #ccfbf1', padding: '4px 10px', borderRadius: '20px' }}>
                  {l.frameworks.length} Framework Panels
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(290px, 100%), 1fr))', gap: '16px', marginTop: '12px' }}>
                {l.frameworks.map((fw, idx) => {
                  const themePalette = [
                    { border: '#bae6fd', headerBg: '#f0f9ff', accent: '#0284c7', badgeBg: '#e0f2fe', badgeText: '#0369a1', icon: '🎧' },
                    { border: '#fde68a', headerBg: '#fffbeb', accent: '#d97706', badgeBg: '#fef3c7', badgeText: '#b45309', icon: '⚡' },
                    { border: '#bbf7d0', headerBg: '#f0fdf4', accent: '#16a34a', badgeBg: '#dcfce7', badgeText: '#15803d', icon: '👂' },
                    { border: '#ddd6fe', headerBg: '#f5f3ff', accent: '#7c3aed', badgeBg: '#ede9fe', badgeText: '#6d28d9', icon: '📊' },
                    { border: '#fbcfe8', headerBg: '#fdf2f8', accent: '#db2777', badgeBg: '#fce7f3', badgeText: '#be185d', icon: '🩺' },
                    { border: '#fed7aa', headerBg: '#fff7ed', accent: '#ea580c', badgeBg: '#ffedd5', badgeText: '#c2410c', icon: '🔬' },
                  ];
                  const theme = themePalette[idx % themePalette.length];

                  return (
                    <div
                      key={idx}
                      style={{
                        background: '#ffffff',
                        border: `1px solid ${theme.border}`,
                        borderRadius: '14px',
                        overflow: 'hidden',
                        boxShadow: '0 2px 8px rgba(15, 23, 42, 0.03)',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <div
                        style={{
                          padding: '12px 14px',
                          background: theme.headerBg,
                          borderBottom: `1px solid ${theme.border}`,
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                        }}
                      >
                        <span style={{ fontSize: '18px', flexShrink: 0, marginTop: '1px' }}>
                          {fw.icon || theme.icon}
                        </span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '800', fontSize: '13.5px', color: '#0f172a', lineHeight: 1.3 }}>
                            {fw.name || fw.title}
                          </div>
                          {(fw.context || fw.description) && (
                            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '3px', lineHeight: 1.4 }}>
                              {fw.context || fw.description}
                            </div>
                          )}
                        </div>
                      </div>

                      <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, background: '#fafafa' }}>
                        {safeArray(fw.items).length > 0
                          ? safeArray(fw.items).map((item, itemIdx) => (
                              <div
                                key={itemIdx}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px',
                                  padding: '8px 12px',
                                  background: '#ffffff',
                                  border: '1px solid #e2e8f0',
                                  borderRadius: '8px',
                                  fontSize: '12.5px',
                                  boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
                                }}
                              >
                                <span
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '3px 9px',
                                    borderRadius: '6px',
                                    background: theme.badgeBg,
                                    color: theme.badgeText,
                                    border: `1px solid ${theme.border}`,
                                    fontWeight: '800',
                                    fontSize: '12px',
                                    letterSpacing: '0.03em',
                                    whiteSpace: 'nowrap',
                                    minWidth: '32px',
                                    flexShrink: 0,
                                  }}
                                >
                                  {item.init || item.title}
                                </span>
                                <span style={{ color: '#334155', fontWeight: '500', lineHeight: 1.4 }}>
                                  {item.label || item.description}
                                </span>
                              </div>
                            ))
                          : safeArray(fw.points).map((point, ptIdx) => {
                              const colonIdx = typeof point === 'string' ? point.indexOf(':') : -1;
                              const hasLabel = colonIdx > 0 && colonIdx < 42;
                              const badgeText = hasLabel ? point.slice(0, colonIdx).trim() : `${ptIdx + 1}`;
                              const bodyText = hasLabel ? point.slice(colonIdx + 1).trim() : point;
                              return (
                                <div
                                  key={ptIdx}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '8px 12px',
                                    background: '#ffffff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '12.5px',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
                                  }}
                                >
                                  <span
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      padding: '3px 9px',
                                      borderRadius: '6px',
                                      background: theme.badgeBg,
                                      color: theme.badgeText,
                                      border: `1px solid ${theme.border}`,
                                      fontWeight: '800',
                                      fontSize: '12px',
                                      letterSpacing: '0.03em',
                                      whiteSpace: 'nowrap',
                                      minWidth: '32px',
                                      flexShrink: 0,
                                    }}
                                  >
                                    {badgeText}
                                  </span>
                                  <span style={{ color: '#334155', fontWeight: '500', lineHeight: 1.4 }}>
                                    {bodyText}
                                  </span>
                                </div>
                              );
                            })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {l.animation && (
            <section id="sec-animation" className="content-card">
              <h2>🧬 Interactive Explanation</h2>
              <Animation type={l.animation} />
            </section>
          )}

          {l.video?.youtubeId && (
            <section id="sec-video" className="content-card">
              <h2>🎥 Short Video</h2>
              <VideoEmbed video={l.video} />
            </section>
          )}

          {safeArray(l.transcript).length > 0 && (
            <section id="sec-transcript" className="content-card">
              <h2>📝 Video Transcript &amp; Key Dialogue</h2>
              <div
                style={{
                  maxHeight: '300px',
                  overflowY: 'auto',
                  padding: '14px',
                  background: '#f8fafc',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                {l.transcript.map((t, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      fontSize: '13px',
                      lineHeight: '1.5',
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 'bold',
                        color: '#0f766e',
                        flexShrink: 0,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {t.time}
                    </span>
                    <span style={{ color: '#334155' }}>{t.text}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {safeArray(l.drugs).length > 0 && (
            <section id="sec-drugs" className="content-card">
              <h2>💊 Drug/Class Cards</h2>
              <div className="clinical-grid">
                {safeArray(l.drugs).map((d, i) => (
                  <div className="drug-mini" key={d.name || i}>
                    <b>{d.name}</b>
                    <span>{d.className || d.class || ''}</span>
                    <span>{d.mechanism || ''}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {safeArray(l.clinicalPearls).length > 0 && (
            <section id="sec-pearls" className="content-card">
              <h2>🩺 Clinical Pearls</h2>
              <ul>
                {safeArray(l.clinicalPearls).map((x, idx) => (
                  <li key={typeof x === 'string' ? `${idx}-${x}` : idx}>{typeof x === 'string' ? x : JSON.stringify(x)}</li>
                ))}
              </ul>
            </section>
          )}

          {safeArray(l.mnemonics).length > 0 && (
            <section id="sec-mnemonics" className="content-card">
              <h2>🧠 Mnemonics</h2>
              {safeArray(l.mnemonics).map((x, idx) => {
                const key = typeof x === 'string' ? `${idx}-${x}` : `mnemonic-${idx}`;
                return (
                  <div className="rapid" key={key}>
                    <div>{typeof x === 'string' ? x : JSON.stringify(x)}</div>
                  </div>
                );
              })}
            </section>
          )}

          {safeArray(l.keyPoints).length > 0 && (
            <section id="sec-key-points" className="content-card">
              <h2>⚡ Key Points</h2>
              <div className="key-grid">
                {safeArray(l.keyPoints).map((x, idx) => {
                  const key = typeof x === 'string' ? `${idx}-${x}` : `kp-${idx}`;
                  return (
                    <div key={key}>
                      <CheckCircle2 size={18} />
                      <span>{typeof x === 'string' ? x : JSON.stringify(x)}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {safeArray(l.rapid).length > 0 && (
            <section id="sec-rapid" className="content-card rapid">
              <h2>⚡ Rapid Revision</h2>
              {safeArray(l.rapid).map((x, idx) => {
                const key =
                  typeof x === 'string'
                    ? `${idx}-${x}`
                    : x && x.term
                    ? `${idx}-${x.term}`
                    : `rapid-${idx}`;
                if (typeof x === 'object' && x !== null) {
                  return (
                    <div key={key}>
                      {x.term && <strong>{x.term}: </strong>}
                      {x.definition || x.meaning || (typeof x === 'string' ? x : JSON.stringify(x))}
                    </div>
                  );
                }
                return <div key={key}>{x}</div>;
              })}
            </section>
          )}

          {l.selfAssessmentScorecard && (
            <section id="sec-scorecard" className="content-card">
              <h2>📊 Self-Assessment Clinical Scorecard</h2>
              <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px' }}>
                <strong>Scoring Scale:</strong> {l.selfAssessmentScorecard.scale}
              </p>
              <ul style={{ paddingLeft: '20px', color: '#334155', lineHeight: '1.7' }}>
                {safeArray(l.selfAssessmentScorecard.criteria).map((crit, idx) => (
                  <li key={idx}>
                    <strong>Criterion {idx + 1}:</strong> {crit}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {safeArray(l.quiz).length > 0 && (
            <section id="sec-quiz" className="content-card">
              <h2>📝 Test Yourself</h2>
              <Quiz questions={safeArray(l.quiz)} />
            </section>
          )}

          <div className="lesson-nav">
            <button
              type="button"
              disabled={!previous}
              onClick={() => previous && nav('/lesson/' + previous.id)}
            >
              ← Previous
            </button>
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                completeLesson(l.id);
                nav(next ? '/lesson/' + next.id : '/learn');
              }}
            >
              {next ? 'Complete & Next →' : 'Complete Module ✓'}
            </button>
          </div>
        </article>

        <aside className="toc">
          <div className="toc-head">
            <BookOpen size={15} className="toc-head-icon" />
            <span>Lesson contents</span>
          </div>
          <nav className="toc-list" aria-label="Lesson Contents">
            {tocItems.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={isActive ? 'toc-link active' : 'toc-link'}
                  onClick={(e) => scrollToSection(e, item.id)}
                >
                  <span className="toc-link-text">{item.label}</span>
                  {isActive && <span className="toc-active-dot" />}
                </button>
              );
            })}
          </nav>
        </aside>
      </div>
      <LessonMobileNav items={tocItems} activeId={activeSectionId} onSelect={scrollToSection} />
    </main>
  );
}

// Keyed by id so quiz answers, animations and scroll tracking reset on every lesson.
export default function LessonRoute() {
  const { id } = useParams();
  if (!lessons.some((l) => l.id === id)) return <NotFound />;
  return <Lesson key={id} id={id} />;
}
