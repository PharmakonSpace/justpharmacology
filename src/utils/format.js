// Lesson "time" is written as 8 or "18–22 min"; always print the unit exactly once.
export function readTime(time) {
  const value = String(time || 10).replace(/\s*min(ute)?s?(\s*read)?\s*$/i, '').trim();
  return `${value} min`;
}

export function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Options such as "All of the above" only make sense in their written position.
const POSITIONAL = /\b(above|below|both [a-d]\b|options? [a-d]\b|[a-d] and [a-d]\b)/i;

/** Returns the question with its options in random order and "answer" updated to match. */
export function shuffleOptions(question) {
  if (!Array.isArray(question.options) || question.options.some((o) => POSITIONAL.test(o))) return question;
  if (/\boptions? [A-D]\b/.test(question.explanation || '')) return question;
  const order = shuffle(question.options.map((_, i) => i));
  return {
    ...question,
    options: order.map((i) => question.options[i]),
    answer: order.indexOf(question.answer),
  };
}
