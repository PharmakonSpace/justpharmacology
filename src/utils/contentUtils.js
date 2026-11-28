import { modules, allLessons } from '../data/pharmacology/module-registry.js';
import { categories } from '../data/categories.js';

/**
 * 1-Month duration threshold in milliseconds (30 days).
 * Any item with a date older than 30 days automatically expires and is removed from 'recently added' & 'new'.
 */
export const ONE_MONTH_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * 1-Week duration threshold in milliseconds (7 days).
 * Used to automatically feature only the last lesson added within the past week.
 */
export const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Determines whether a given date is within the last 30 days (1 month).
 * Older than 30 days automatically returns false.
 *
 * @param {string|number|Date} dateInput - ISO string, date object, or timestamp
 * @param {number} [customNow=Date.now()] - Current timestamp for evaluation
 * @returns {boolean}
 */
export function isWithinOneMonth(dateInput, customNow = Date.now()) {
  if (!dateInput) return false;
  const timestamp = typeof dateInput === 'number' ? dateInput : new Date(dateInput).getTime();
  if (isNaN(timestamp)) return false;

  const diffMs = customNow - timestamp;
  // Valid if added within the last 30 days (allows up to 1-day buffer for timezone variations)
  return diffMs >= -86400000 && diffMs <= ONE_MONTH_MS;
}

/**
 * Determines whether a given date is within the last 7 days (1 week).
 * Older than 7 days automatically returns false.
 *
 * @param {string|number|Date} dateInput - ISO string, date object, or timestamp
 * @param {number} [customNow=Date.now()] - Current timestamp for evaluation
 * @returns {boolean}
 */
export function isWithinOneWeek(dateInput, customNow = Date.now()) {
  if (!dateInput) return false;
  const timestamp = typeof dateInput === 'number' ? dateInput : new Date(dateInput).getTime();
  if (isNaN(timestamp)) return false;

  const diffMs = customNow - timestamp;
  // Valid if added within the last 7 days (allows up to 1-day buffer for timezone variations)
  return diffMs >= -86400000 && diffMs <= ONE_WEEK_MS;
}

/**
 * Resolves the explicit or implicit date added for any lesson.
 *
 * @param {Object} lesson
 * @param {number} [customNow=Date.now()]
 * @returns {string|null}
 */
export function getLessonDateAdded(lesson, customNow = Date.now()) {
  if (!lesson) return null;
  return (
    lesson.dateAdded ||
    (lesson.isNew || lesson.isLatest ? new Date(customNow).toISOString() : null)
  );
}

/**
 * Returns the single latest lesson added to the curriculum within the last 1 week (7 days).
 * Automatically returns null if no lesson was added within the last 7 days.
 * If multiple lessons exist within the week, it picks the latest one (by isLatest, dateAdded, addedOrder).
 *
 * @param {number} [customNow=Date.now()]
 * @returns {Object|null}
 */
export function getLatestLessonWithinWeek(customNow = Date.now()) {
  const eligible = [];

  allLessons.forEach((l) => {
    const dateStr = getLessonDateAdded(l, customNow);
    if (!dateStr) return;

    if (isWithinOneWeek(dateStr, customNow)) {
      eligible.push({
        ...l,
        dateAdded: dateStr,
        _time: new Date(dateStr).getTime(),
        _order: typeof l.addedOrder === 'number' ? l.addedOrder : 0,
        _isLatest: Boolean(l.isLatest),
      });
    }
  });

  if (eligible.length === 0) return null;

  // Sort: most recent at the top
  eligible.sort((a, b) => {
    // 1. Explicitly marked isLatest comes first
    if (a._isLatest && !b._isLatest) return -1;
    if (!a._isLatest && b._isLatest) return 1;

    // 2. Highest timestamp
    if (b._time !== a._time) return b._time - a._time;

    // 3. Highest addedOrder
    if (b._order !== a._order) return b._order - a._order;

    return 0;
  });

  return eligible[0];
}

/**
 * Checks if a lesson is currently considered "NEW" or "RECENT".
 * Automatically returns false if dateAdded is older than 30 days (1 month).
 *
 * @param {Object} lesson
 * @param {number} [customNow=Date.now()]
 * @returns {boolean}
 */
export function isLessonNew(lesson, customNow = Date.now()) {
  if (!lesson) return false;
  const dateAdded = getLessonDateAdded(lesson, customNow);

  if (dateAdded) {
    return isWithinOneMonth(dateAdded, customNow);
  }

  return false;
}

/**
 * Checks if a module is currently considered "NEW".
 * Automatically returns false if module release date is older than 30 days.
 *
 * @param {Object} moduleOrCategory
 * @param {number} [customNow=Date.now()]
 * @returns {boolean}
 */
export function isModuleNew(mod, customNow = Date.now()) {
  if (!mod) return false;
  const date =
    mod.dateAdded ||
    (mod.id === 'anatomy_physiology'
      ? '2026-09-13T00:00:00'
      : mod.id === 'healthcare_psychology'
      ? '2026-08-31T00:00:00'
      : null);
  if (date) {
    return isWithinOneMonth(date, customNow);
  }
  return false;
}

/**
 * Returns metadata and active counts for all modules in the curriculum.
 * Automatically synchronizes with any new lessons added in any subfolder.
 */
export function getModulesWithStats() {
  return modules.map((m) => {
    const lessons = Array.isArray(m.lessons) ? m.lessons : [];
    const topicsSet = new Set(lessons.map((l) => l.topic).filter(Boolean));
    const isAvailable = lessons.length > 0;
    const cat = categories.find(
      (c) => c.id === m.id || (m.id === 'cardiovascular' && c.id === 'cardio') || (m.id === 'gastrointestinal' && c.id === 'gi')
    );

    // Dynamic recency check: only marked as "NEW" if within 1 month (30 days)
    const isNew = isModuleNew(m);

    return {
      id: m.id,
      title: m.title || m.name || cat?.name || m.id,
      name: m.name || m.title || cat?.name || m.id,
      description: m.description || cat?.description || `Comprehensive lessons and visual mechanisms for ${m.title || m.name}.`,
      icon: m.icon || cat?.icon || '📚',
      status: isAvailable ? 'available' : (m.status || 'coming-soon'),
      lessonsCount: lessons.length,
      topicsCount: topicsSet.size,
      topics: Array.from(topicsSet),
      lessons,
      isNew,
    };
  });
}

/**
 * Returns high-level curriculum statistics dynamically based on all registered files.
 */
export function getCurriculumStats() {
  const activeModules = modules.filter((m) => Array.isArray(m.lessons) && m.lessons.length > 0);
  const allUniqueTopics = new Set(allLessons.map((l) => l.topic).filter(Boolean));
  const animationsCount = allLessons.filter((l) => l.animation).length;
  const quizzesCount = allLessons.reduce((acc, l) => acc + (Array.isArray(l.quiz) ? l.quiz.length : 0), 0);

  return {
    totalLessons: allLessons.length,
    totalTopics: allUniqueTopics.size,
    activeModulesCount: activeModules.length,
    totalModulesCount: modules.length,
    animationsCount,
    quizzesCount,
  };
}

/**
 * Returns all newly added or highlighted lessons across all subfolders that were added within the last 30 days (1 month).
 * Lessons older than 1 month are AUTOMATICALLY excluded.
 * Sorted in strict reverse-chronological order (most recent at the top).
 * If a categoryId is passed, returns new arrivals for that module in recency order.
 */
export function getNewArrivals(categoryId = null) {
  const newLessons = [];
  const seenIds = new Set();
  const now = Date.now();

  // 1. Scan all lessons and include ONLY those added within 1 month (30 days)
  allLessons.forEach((l) => {
    const dateAdded = getLessonDateAdded(l, now);

    // Automatic expiration: only include if dateAdded is within 1 month (<= 30 days old)
    if (dateAdded && isWithinOneMonth(dateAdded, now) && !seenIds.has(l.id)) {
      const isLatest = l.isLatest === true;
      newLessons.push({
        ...l,
        isNew: true,
        isLatest,
        badge: l.badge || (isLatest ? 'LATEST ADDITION' : 'NEW'),
        dateAdded,
        addedOrder: l.addedOrder ?? 0,
      });
      seenIds.add(l.id);
    }
  });

  // 2. Custom designated recent additions (must also have a valid date within 30 days to appear)
  const recentAdvancedIds = [
    // Example format: { id: 'potency-vs-efficacy', order: 5, date: '2026-08-25T00:00:00' },
  ];

  recentAdvancedIds.forEach(({ id, order, date }) => {
    if (date && isWithinOneMonth(date, now)) {
      const l = allLessons.find((item) => item.id === id);
      if (l && !seenIds.has(l.id)) {
        newLessons.push({
          ...l,
          isNew: true,
          badge: 'RECENT',
          dateAdded: l.dateAdded || date,
          addedOrder: l.addedOrder ?? order,
        });
        seenIds.add(l.id);
      }
    }
  });

  // Sort by strict recency: Most recent at the top!
  const sorted = newLessons.sort((a, b) => {
    // 1. isLatest flag always goes first
    if (a.isLatest && !b.isLatest) return -1;
    if (!a.isLatest && b.isLatest) return 1;

    // 2. Date added descending (newest timestamp first)
    const timeA = a.dateAdded ? new Date(a.dateAdded).getTime() : 0;
    const timeB = b.dateAdded ? new Date(b.dateAdded).getTime() : 0;
    if (timeB !== timeA) {
      return timeB - timeA;
    }

    // 3. Explicit addedOrder descending (higher order number first)
    const orderA = Number(a.addedOrder ?? 0);
    const orderB = Number(b.addedOrder ?? 0);
    if (orderB !== orderA) {
      return orderB - orderA;
    }

    return 0;
  });

  if (categoryId && categoryId !== 'all') {
    return sorted.filter(
      (l) =>
        l.categoryId === categoryId ||
        (categoryId === 'general' && l.categoryId === 'general_pharmacology') ||
        (categoryId === 'general_pharmacology' && l.categoryId === 'general') ||
        (categoryId === 'cardio' && l.categoryId === 'cardiovascular') ||
        (categoryId === 'gi' && l.categoryId === 'gastrointestinal')
    );
  }

  return sorted;
}

/**
 * Returns the single latest lesson added to the curriculum within the last 1 month, or null if all are older.
 */
export function getLatestLesson() {
  const arrivals = getNewArrivals();
  return arrivals.find((l) => l.isLatest) || arrivals[0] || null;
}

/**
 * Groups new arrivals by module/category, with lessons in each module
 * sorted in order where the most recent shows at the top.
 */
export function getGroupedNewArrivalsByModule() {
  const arrivals = getNewArrivals();
  const map = new Map();

  arrivals.forEach((lesson) => {
    const rawCatId = lesson.categoryId || 'general';
    const catId = rawCatId === 'general_pharmacology' ? 'general' : rawCatId;
    const cat = categories.find((c) => c.id === catId || (c.id === 'general' && catId === 'general_pharmacology'));
    const mod = modules.find((m) => m.id === catId || (m.id === 'general' && catId === 'general_pharmacology'));
    const moduleName = mod?.title || mod?.name || cat?.name || catId;
    const icon = mod?.icon || cat?.icon || '📚';
    const isNewMod = isModuleNew(mod || cat);

    if (!map.has(catId)) {
      map.set(catId, {
        categoryId: catId,
        moduleName,
        icon,
        isNewModule: isNewMod,
        lessons: [],
      });
    }

    map.get(catId).lessons.push(lesson);
  });

  // Ensure lessons in each module are sorted newest first
  const grouped = Array.from(map.values()).map((group) => {
    const sortedLessons = [...group.lessons].sort((a, b) => {
      if (a.isLatest && !b.isLatest) return -1;
      if (!a.isLatest && b.isLatest) return 1;
      const timeA = a.dateAdded ? new Date(a.dateAdded).getTime() : 0;
      const timeB = b.dateAdded ? new Date(b.dateAdded).getTime() : 0;
      if (timeB !== timeA) return timeB - timeA;
      return (b.addedOrder || 0) - (a.addedOrder || 0);
    });

    return {
      ...group,
      lessons: sortedLessons,
      latestLesson: sortedLessons[0],
    };
  });

  // Modules with newest additions or isNewModule appear first
  return grouped.sort((a, b) => {
    if (a.isNewModule && !b.isNewModule) return -1;
    if (!a.isNewModule && b.isNewModule) return 1;
    return b.lessons.length - a.lessons.length;
  });
}

/**
 * Returns list of distinct topics with parent module info and lesson counts.
 */
export function getAvailableTopics() {
  const topicsMap = new Map();

  allLessons.forEach((l) => {
    if (!l.topic) return;
    const cat = categories.find((c) => c.id === l.categoryId || (c.id === 'general' && l.categoryId === 'general_pharmacology'));
    const mod = modules.find((m) => m.id === l.categoryId || (m.id === 'general' && l.categoryId === 'general_pharmacology'));
    const moduleName = mod?.title || mod?.name || cat?.name || l.categoryId;
    const icon = cat?.icon || '🧬';

    if (!topicsMap.has(l.topic)) {
      topicsMap.set(l.topic, {
        topic: l.topic,
        categoryId: l.categoryId,
        moduleName,
        icon,
        lessons: [],
        isNew: false,
      });
    }

    const entry = topicsMap.get(l.topic);
    entry.lessons.push(l);
    if (isLessonNew(l)) {
      entry.isNew = true;
    }
  });

  return Array.from(topicsMap.values());
}

/**
 * Checks if a specific lesson ID is considered a new arrival within the last 1 month.
 */
export function isNewArrival(lessonId) {
  const newArrivals = getNewArrivals();
  return newArrivals.some((l) => l.id === lessonId);
}

/**
 * Automatically gathers all video lectures from across all lessons/modules.
 * Automatically synchronizes with any new lessons added in any subfolder.
 * Prioritizes newly added lessons (added within last month) at the top,
 * followed by all other lessons with videos.
 */
export function getAllCurriculumVideos() {
  const videoList = [];
  const seenVideoIds = new Set();

  allLessons.forEach((lesson) => {
    if (!lesson.video) return;

    let youtubeId = '';
    let title = lesson.title;

    if (typeof lesson.video === 'string' && lesson.video.trim() !== '') {
      youtubeId = lesson.video.trim();
    } else if (typeof lesson.video === 'object' && lesson.video.youtubeId && lesson.video.youtubeId.trim() !== '') {
      youtubeId = lesson.video.youtubeId.trim();
      title = lesson.video.title || lesson.title;
    }

    if (youtubeId && !seenVideoIds.has(youtubeId)) {
      seenVideoIds.add(youtubeId);
      const cat = categories.find((c) => c.id === lesson.categoryId);
      const isNew = isLessonNew(lesson);

      videoList.push({
        id: `${lesson.id}-vid`,
        lessonId: lesson.id,
        title,
        lessonTitle: lesson.title,
        topic: lesson.topic || 'Pharmacology',
        categoryId: lesson.categoryId,
        categoryName: cat?.name || lesson.categoryId,
        youtubeId,
        duration: `${lesson.time || 10}m`,
        level: lesson.level || 'Intermediate',
        isNew,
        badge: isNew ? (lesson.badge || 'NEW') : null,
        description: lesson.description || '',
      });
    }
  });

  // Sort so newly added / updated lesson videos appear first!
  return videoList.sort((a, b) => {
    if (a.isNew && !b.isNew) return -1;
    if (!a.isNew && b.isNew) return 1;
    return 0;
  });
}

/**
 * Returns recent videos for the home page.
 * Gathers all automatic lesson videos first, and complements with channel signature lectures if needed.
 */

/**
 * Returns all interactive visual animations available across all curriculum modules.
 * Automatically synchronizes with any new animations declared in any lesson file.
 */
export function getAllAnimations() {
  const baseCatalog = [
    {
      type: 'drug-receptor',
      title: 'Drug → Receptor → Response Cascade',
      subtitle: 'Molecular Target Interaction & Signal Transduction',
      categoryId: 'general',
      categoryName: 'General Pharmacology',
      icon: '💊🎯',
      badge: 'FUNDAMENTAL',
      description:
        'Interactive 3-stage model demonstrating drug approach, stereospecific receptor binding, and subsequent biological response cascade.',
    },
    {
      type: 'adme',
      title: 'ADME Pharmacokinetic Transit Journey',
      subtitle: 'Absorption, Distribution, Metabolism & Excretion',
      categoryId: 'general',
      categoryName: 'General Pharmacology',
      icon: '🔄',
      badge: 'CORE PK',
      description:
        'Interactive 4-stage exploration of Absorption, Distribution, Metabolism, and Excretion governing drug disposition in the human body.',
    },
    {
      type: 'absorption',
      title: 'Drug Absorption & Bioavailability Model',
      subtitle: 'Membrane Permeation & Systemic Circulation Transit',
      categoryId: 'general',
      categoryName: 'General Pharmacology',
      icon: '🧬🩸',
      badge: 'HIGH-YIELD',
      description:
        'Visual transit model demonstrating how drug formulations cross biological lipid barriers, enter systemic bloodstream, and achieve target bioavailability.',
    },
    {
      type: 'agonist-antagonist',
      title: 'Agonist vs Antagonist Receptor Dynamics',
      subtitle: 'Receptor Occupancy, Activation & Blockade',
      categoryId: 'general',
      categoryName: 'General Pharmacology',
      icon: '⚡⛔',
      badge: 'CORE PD',
      description:
        'Dynamic receptor simulator contrasting full receptor activation by agonists with competitive blockade and response inhibition by antagonists.',
    },
    {
      type: 'spikes',
      title: 'The SPIKES Protocol Interactive Simulation',
      subtitle: '6-Stage Clinical Empathy & Communication Simulator',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '📋🩺',
      badge: 'CLINICAL SKILL',
      dateAdded: '2026-08-29T00:00:00',
      isNew: isWithinOneMonth('2026-08-29T00:00:00'),
      description:
        'Step-by-step clinical communication simulator for delivering difficult diagnostic news (Setting, Perception, Invitation, Knowledge, Empathy, Strategy).',
    },
    {
      type: 'soler',
      title: "Gerard Egan's SOLER Posture Framework",
      subtitle: 'Nonverbal Active Listening & Somatic Coregulation',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🧘👁️',
      badge: 'NEW MODEL',
      dateAdded: '2026-08-30T00:00:00',
      isNew: isWithinOneMonth('2026-08-30T00:00:00'),
      description:
        '5-step evidence-based physical blueprint (Square, Open, Lean, Eye Contact, Relax) for nonverbal active listening and soothing patient anxiety.',
    },
    {
      type: 'biopsychosocial',
      title: 'Neuroendocrine Cascade & Behavioral Intervention',
      subtitle: 'Stress Trigger → Cortisol Surge → Hypertension & Behavioral Reset',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🧠⚡',
      badge: 'NEW MODEL',
      dateAdded: '2026-08-31T00:00:00',
      isNew: isWithinOneMonth('2026-08-31T00:00:00'),
      description:
        '4-stage dynamic model illustrating cognitive stress triggers, HPA axis cortisol release, sustained hypertension, and Skinnerian behavioral modification loops.',
    },
    {
      type: 'carl-rogers-client-centered',
      title: 'Carl Rogers & Client-Centered Humanistic Model',
      subtitle: 'Self-Actualization, The Incongruence Gap & The 3 Core Conditions',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🌱🤝',
      badge: 'NEW CHAPTER',
      dateAdded: '2026-09-05T00:00:00',
      isNew: isWithinOneMonth('2026-09-05T00:00:00'),
      description:
        'Interactive dynamic model demonstrating real vs. ideal self incongruence gaps, the 3 core therapeutic conditions, and non-directive reflective listening.',
    },
    {
      type: 'psychological-first-aid',
      title: 'Psychological First Aid (PFA) Protocol Simulator',
      subtitle: 'Clear Noise → Physical Safety → Listen & Validate → Comfort & Empower',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🛡️🕊️',
      badge: 'NEW CHAPTER',
      dateAdded: '2026-09-05T00:00:00',
      isNew: isWithinOneMonth('2026-09-05T00:00:00'),
      description:
        'Dynamic clinical stabilization simulator for acute distress: cognitive channel noise modeling, eye-level safety positioning, and empathetic validation.',
    },
    {
      type: 'clinical-communication-frameworks',
      title: 'Clinical Communication & Transactional Simulator',
      subtitle: 'Linear vs Circular Bateson Models, Noise Filters, Teach-Back & Proxemics',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '💬🔄',
      badge: 'NEW CHAPTER',
      dateAdded: '2026-09-08T00:00:00',
      isNew: isWithinOneMonth('2026-09-08T00:00:00'),
      description:
        'Interactive systems-based simulator covering linear vs circular models, clinical noise & message degradation, teach-back feedback loops, proxemics, and telehealth bandwidth.',
    },
    {
      type: 'clinical-reflective-log',
      title: 'Clinical Reflective Log & 5-Part Analysis Simulator',
      subtitle: 'Description, Emotional Self-Awareness, Theoretical Integration, Evaluation & Action Plan',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '📝🧠',
      badge: 'NEW CHAPTER',
      dateAdded: '2026-09-13T00:00:00',
      isNew: isWithinOneMonth('2026-09-13T00:00:00'),
      description:
        'Interactive structured reflection workbench demonstrating the five-part anatomy of clinical logs, objective vs subjective filtering, theoretical models, counterfactual evaluation, and SMART action planning.',
    },
    {
      type: 'human-vision',
      title: 'Human Vision: Optomechanics, Phototransduction & Neural Pathway',
      subtitle: 'Corneal Refraction, Ciliary Accommodation, Photoreceptor Transduction & Chiasma Mapping',
      categoryId: 'anatomy_physiology',
      categoryName: 'Anatomy & Physiology',
      icon: '👁️🧠',
      badge: 'NEW CHAPTER',
      dateAdded: '2026-09-13T00:00:00',
      isNew: isWithinOneMonth('2026-09-13T00:00:00'),
      description:
        'Interactive physiological pipeline simulator covering optomechanical refraction, ciliary muscle accommodation, rod vs cone phototransduction, retinal cellular relays, optic chiasma decussation, and 3D binocular stereopsis.',
    },
    {
      type: 'clinical-communication-noise',
      title: 'Clinical Communication Noise & Systems Safety Simulator',
      subtitle: 'Diagnosing 6 Noise Vectors, Signal-to-Noise Ratio & Teach-Back Remediation',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '📡⚠️',
      badge: 'NEW CHAPTER',
      dateAdded: '2026-09-15T00:00:00',
      isNew: isWithinOneMonth('2026-09-15T00:00:00'),
      description:
        'Interactive systems-engineering simulator exploring how language encryption, environmental distraction, patient overload, clinician bias, and organizational stress degrade the clinical signal, with real-time SNR meter and teach-back repair.',
    },
    {
      type: 'clinical-questioning-traps',
      title: 'Clinical Questioning Traps & Collaborative Intake Simulator',
      subtitle: 'Interrogation, Leading Questions & Why Traps vs. Ask–Tell–Ask Architecture',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '💬🛡️',
      badge: 'NEW CHAPTER',
      dateAdded: '2026-09-16T00:00:00',
      isNew: isWithinOneMonth('2026-09-16T00:00:00'),
      description:
        'Interactive intake dialogue simulator comparing the 3 clinical questioning traps against collaborative inquiry, displaying real-time psychological safety and accurate data disclosure metrics.',
    },
    {
      type: 'anatomical-position-planes',
      title: 'Anatomical Position, Body Planes & Directional Coordinates',
      subtitle: 'Sagittal, Coronal & Transverse Slicing, Limb Axes & Abdominal Quadrants',
      categoryId: 'anatomy_physiology',
      categoryName: 'Anatomy & Physiology',
      icon: '🧭📐',
      badge: 'NEW CHAPTER',
      dateAdded: '2026-09-17T00:00:00',
      isNew: isWithinOneMonth('2026-09-17T00:00:00'),
      description:
        'Interactive anatomical coordinate simulator exploring the standard anatomical position, sagittal, coronal, and axial CT slicing, proximal/distal limb axes, and clinical abdominal quadrant pathology mapping.',
    },
    {
      type: 'hearing-structure-and-physiology',
      title: 'Anatomy of Ear & Physiology of Hearing',
      subtitle: 'Middle-Ear 20x Amplification, Cochlear Tonotopy, Hair Cell Transduction & Weber/Rinne',
      categoryId: 'anatomy_physiology',
      categoryName: 'Anatomy & Physiology',
      icon: '👂⚡',
      badge: 'NEW LESSON',
      dateAdded: '2026-09-18T00:00:00',
      isNew: isWithinOneMonth('2026-09-18T00:00:00'),
      description:
        'Interactive auditory physiology simulator tracing sound from airborne vibration through middle-ear impedance matching, tonotopic basilar membrane frequency gradients, hair cell tip-link mechanotransduction, and bedside tuning fork diagnostics.',
    },
    {
      type: 'stress-appraisal-coping',
      title: 'Transactional Stress, Appraisal & Coping Simulator',
      subtitle: 'Demands vs Resources, Cognitive Appraisal, Coping Matcher & Clinical Tools',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '⚖️🧠',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive simulator modeling Lazarus & Folkman’s transactional stress balance, primary/secondary appraisal, problem- vs emotion-focused coping matching, hardiness 3 Cs, and clinical interventions.',
    },
    {
      type: 'health-belief-model',
      title: 'Health Belief Model: Belief-to-Action Simulator',
      subtitle: 'Six HBM Constructs, Barrier Clinic & If–Then Implementation Intentions',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🎯🛡️',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive health behavior simulator exploring perceived susceptibility, severity, benefits, barriers, cues to action, self-efficacy, and Gollwitzer’s if–then planning.',
    },
    {
      type: 'personality-and-health',
      title: 'Personality, Health Beliefs & Person-Centred Care Explorer',
      subtitle: 'Big Five (OCEAN), Health Locus of Control, Type A–D Nuances & Rogers’ Core Conditions',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🧩🤝',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive clinical communication explorer covering Big Five dimensions, internal/powerful-others/chance locus of control, historical Type A–D limits, and person-centred dialogue.',
    },
    {
      type: 'psychological-disorders-in-healthcare',
      title: 'Psychological Comorbidity & Mind–Body Clinical Simulator',
      subtitle: 'GAD vs. Panic, MDD Overlap, Somatic/FND Spectrum & Gut–Brain Axis',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🩺🧠',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive clinical simulator comparing anxiety/panic triage, depression in physical illness, somatic and FND care, and bidirectional HPA/gut–brain communication.',
    },
    {
      type: 'illness-perception-and-pain',
      title: 'Illness Perception & Pain Modulation Simulator',
      subtitle: 'Gate Control Theory, Leventhal’s 5 Dimensions, Catastrophizing & Fear-Avoidance',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🩹🧠',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive simulator demonstrating spinal dorsal horn Gate Control modulation, Leventhal’s five illness perception dimensions, catastrophizing coaching, and fear-avoidance recovery.',
    },
    {
      type: 'health-motivation-and-behavior-change',
      title: 'Health Motivation & Intention–Action Simulator',
      subtitle: 'Maslow, Self-Determination Theory, Self-Efficacy, PMT, HAPA & If–Then Plans',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🚀🎯',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive simulator exploring basic needs, intrinsic motivation, Bandura’s self-efficacy sources, threat vs. coping appraisal, HAPA stages, and if–then implementation intentions.',
    },
    {
      type: 'mind-body-illness-perception',
      title: 'Mind–Body Map & Illness Coherence Explorer',
      subtitle: 'SAM/HPA Pathways, Emotion Theories, Illness Coherence & NURSE Empathy',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🧠❤️',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive explorer demonstrating psychophysiological vs. behavioural mind–body pathways, emotion theories, Leventhal illness coherence, and NURSE communication.',
    },
    {
      type: 'clinical-documentation-and-ethics',
      title: 'Clinical Documentation, Consent & SOAP Workbench',
      subtitle: 'Bias-Free Charting, Informed Consent & Capacity, Privacy & Safe Discharge',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '📋⚖️',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive clinical safety workbench covering objective charting, paper/EHR error correction, informed consent & capacity, HIPAA/privacy exceptions, SOAP notes, and discharge summaries.',
    },
    {
      type: 'transtheoretical-model',
      title: 'TTM Readiness, Motivational Interviewing & Relapse Prevention',
      subtitle: 'Stages of Change, PACE & OARS, Abstinence Violation Effect & Ellis ABCDE',
      categoryId: 'healthcare_psychology',
      categoryName: 'Healthcare Psychology & Communication Skills',
      icon: '🔄💬',
      badge: 'NEW LESSON',
      dateAdded: '2026-11-28T00:00:00',
      isNew: isWithinOneMonth('2026-11-28T00:00:00'),
      description:
        'Interactive simulator matching clinical care to the five Transtheoretical Model stages, practising PACE and OARS motivational interviewing, and reframing lapses with Marlatt and Ellis ABCDE models.',
    },
  ];

  // Dynamically find any additional animation types registered in allLessons
  const registeredTypes = new Set(baseCatalog.map((a) => a.type));
  allLessons.forEach((l) => {
    if (l.animation && !registeredTypes.has(l.animation.toLowerCase().trim())) {
      const typeKey = l.animation.toLowerCase().trim();
      const cat = categories.find((c) => c.id === l.categoryId || (c.id === 'general' && l.categoryId === 'general_pharmacology'));
      const mod = modules.find((m) => m.id === l.categoryId || (m.id === 'general' && l.categoryId === 'general_pharmacology'));
      baseCatalog.push({
        type: typeKey,
        title: `${l.title} Interactive Model`,
        subtitle: l.subtitle || l.topic || 'Visual Mechanism',
        categoryId: l.categoryId || 'general',
        categoryName: mod?.title || cat?.name || l.categoryId || 'Pharmacology',
        icon: '🧬',
        badge: l.badge || 'INTERACTIVE',
        dateAdded: l.dateAdded,
        isNew: isLessonNew(l),
        description: l.description || 'Interactive visual learning model for clinical pharmacology concepts.',
      });
      registeredTypes.add(typeKey);
    }
  });

  // Attach linked lessons to each animation
  return baseCatalog.map((anim) => {
    const linkedLessons = allLessons.filter(
      (l) => l.animation && l.animation.toLowerCase().trim() === anim.type
    );
    return {
      ...anim,
      linkedLessons,
    };
  });
}

/**
 * Returns recent videos for the home page.
 * Gathers all automatic lesson videos first, and complements with channel signature lectures if needed.
 */
export function getRecentCurriculumVideos(limit = 6) {
  const curriculumVideos = getAllCurriculumVideos();
  
  // High quality signature videos from @JustPharmacology to supplement if needed
  const fallbackSignatureVideos = [
    {
      id: 'sig-1',
      title: 'Adrenergic & Cholinergic Receptors: Fast Visual Mechanisms',
      topic: 'Autonomic Nervous System',
      youtubeId: '0XbGRhGVVDY',
      duration: '12m',
      categoryName: 'Autonomic Pharmacology',
      isNew: false,
    },
    {
      id: 'sig-2',
      title: 'GPCR Signaling Pathways: Gs, Gi, Gq Cascades',
      topic: 'Pharmacodynamics',
      youtubeId: 'KRKvPxiVTmw',
      duration: '14m',
      categoryName: 'General Pharmacology',
      isNew: false,
    },
    {
      id: 'sig-3',
      title: 'Renin-Angiotensin-Aldosterone System (RAAS) Blockade',
      topic: 'Cardiovascular',
      youtubeId: '7MUrNkgzjkU',
      duration: '15m',
      categoryName: 'Cardiovascular Pharmacology',
      isNew: false,
    },
  ];

  // Combine: lesson videos first, then signature channel lectures if unique
  const combined = [...curriculumVideos];
  const seenIds = new Set(curriculumVideos.map((v) => v.youtubeId));

  fallbackSignatureVideos.forEach((sig) => {
    if (!seenIds.has(sig.youtubeId)) {
      combined.push(sig);
      seenIds.add(sig.youtubeId);
    }
  });

  return combined.slice(0, limit);
}


