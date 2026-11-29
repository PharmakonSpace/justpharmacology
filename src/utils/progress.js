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
