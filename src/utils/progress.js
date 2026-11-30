const KEY = 'jp_progress_v1';

export function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export function completeLesson(id) {
  const progress = { ...getProgress(), [id]: true };
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Storage can be blocked or full; progress is a convenience only.
  }
  return progress;
}

export function isComplete(id) {
  return !!getProgress()[id];
}

// Which chapters of each lesson have been read.
const SECTIONS_KEY = 'jp_sections_v1';

function allReadSections() {
  try {
    return JSON.parse(localStorage.getItem(SECTIONS_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export function getReadSections(lessonId) {
  const saved = allReadSections()[lessonId];
  return Array.isArray(saved) ? saved : [];
}

export function saveReadSections(lessonId, ids) {
  try {
    localStorage.setItem(SECTIONS_KEY, JSON.stringify({ ...allReadSections(), [lessonId]: ids }));
  } catch {
    // Storage can be blocked or full; progress is a convenience only.
  }
}
