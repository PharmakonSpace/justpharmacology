// Gathers the optional pieces of a lesson file into the four views of the lesson page.

export const safeArray = (value) => (Array.isArray(value) ? value : []);

const stripNumber = (text) => String(text || '').replace(/^\d{1,2}[.)]\s+/, '');

const STEP_TITLES = {
  spikesSteps: 'The six stages of SPIKES',
  solerSteps: 'The five SOLER steps',
  psychologicalFirstAidSteps: 'The four steps of psychological first aid',
  clinicalReflectiveLogSteps: 'The seven stages of a reflective log',
  humanVisionSteps: 'How vision works, step by step',
  clinicalCommunicationSteps: 'The clinical communication loop',
  clinicalQuestioningSteps: 'Taking a history, step by step',
  anatomicalSteps: 'Locating a structure, step by step',
  physiologySteps: 'How hearing works, step by step',
  hearingSteps: 'How hearing works, step by step',
  hearingPhysiologySteps: 'How hearing works, step by step',
  stressSteps: 'From stress appraisal to coping',
  healthBeliefSteps: 'From health belief to action',
  personalitySteps: 'From personality to person-centred care',
};

/** Any lesson key called "steps" or ending in "Steps" becomes a step-by-step chapter. */
function stepChapters(lesson) {
  return Object.keys(lesson)
    .filter((key) => (key === 'steps' || key.endsWith('Steps')) && safeArray(lesson[key]).length > 0)
    .map((key) => ({
      id: `sec-${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`,
      kind: 'steps',
      title: lesson.stepsTitle || STEP_TITLES[key] || 'Step by step',
      steps: lesson[key].map((step, index) => ({
        marker: step.letter || step.step || step.stage || index + 1,
        title: stripNumber(step.title || step.name || `Step ${index + 1}`),
        description: step.action || step.description || step.content || '',
        detail: step.detail || '',
        purpose: step.purpose || '',
        tip: step.clinicalTip || step.tip || '',
      })),
    }));
}

export function getChapters(lesson) {
  const text = safeArray(lesson.sections).map((section, index) => ({
    id: section.id ? `sec-${section.id}` : `sec-section-${index}`,
    kind: 'text',
    title: stripNumber(section.heading),
    content: section.content,
  }));
  const tables = safeArray(lesson.tables || (lesson.comparisonTable && [lesson.comparisonTable]));
  const reference = tables.length
    ? [{ id: 'sec-tables', kind: 'tables', title: 'Reference table', tables }]
    : [];
  const custom = safeArray(lesson.customSections).map((section, index) => ({
    id: section.id ? `sec-${section.id}` : `sec-custom-${index}`,
    kind: 'custom',
    title: section.title || section.heading || 'More',
    content: [section.content, ...safeArray(section.items).map((item) => `- ${typeof item === 'string' ? item : item.label || item.text}`)]
      .filter(Boolean)
      .join('\n'),
  }));
  return [...text, ...stepChapters(lesson), ...reference, ...custom];
}

const REVISE_PARTS = [
  ['keyPoints', 'sec-key-points'],
  ['rapid', 'sec-rapid'],
  ['frameworks', 'sec-frameworks'],
  ['clinicalPearls', 'sec-pearls'],
  ['mnemonics', 'sec-mnemonics'],
  ['drugs', 'sec-drugs'],
  ['selfAssessmentScorecard', 'sec-scorecard'],
];

/** The views this lesson has material for, each with the page anchors found inside it. */
export function getViews(lesson, chapters) {
  const watch = [
    lesson.video?.youtubeId && 'sec-video',
    lesson.animation && 'sec-animation',
    lesson.infographic && 'sec-infographic',
    safeArray(lesson.transcript).length && 'sec-transcript',
  ].filter(Boolean);
  const revise = REVISE_PARTS
    .filter(([key]) => (Array.isArray(lesson[key]) ? lesson[key].length : lesson[key]))
    .map(([, id]) => id);
  const questions = safeArray(lesson.quiz).length;

  return [
    { id: 'read', label: 'Read', anchors: ['sec-objectives', ...chapters.map((c) => c.id)] },
    watch.length && { id: 'watch', label: 'Watch and explore', short: 'Watch', anchors: watch },
    revise.length && { id: 'revise', label: 'Revise', anchors: revise },
    questions && { id: 'quiz', label: 'Quiz', count: questions, anchors: ['sec-quiz'] },
  ].filter(Boolean);
}

const ACRONYMS = new Set(['OCEAN', 'PD', 'PK', 'SOLER', 'NURSE', 'SPIKES', 'PFA', 'HBM', 'TTM']);

/** "BIG-FIVE-OCEAN" becomes "Big five OCEAN"; a long bracketed phrase becomes a subtitle. */
export function frameworkName(raw) {
  let name = String(raw || '').trim();
  let subtitle = '';
  const bracket = name.match(/^(.*?)\s*\(([^()]*(?:\([^()]*\))?[^()]{12,})\)$/);
  if (bracket) [, name, subtitle] = bracket;
  if (/[A-Z]{3}/.test(name) && name === name.toUpperCase()) {
    name = name
      .replace(/-(?=[A-Z0-9])/g, ' ')
      .split(' ')
      .map((word) => (ACRONYMS.has(word) ? word : word === 'VS' ? 'vs' : word.toLowerCase()))
      .join(' ')
      .replace(/^(\d+\.\s+|[a-z]\.\s+)?([a-z])/, (m, lead = '', first) => lead.toUpperCase() + first.toUpperCase());
  }
  return { name, subtitle };
}
