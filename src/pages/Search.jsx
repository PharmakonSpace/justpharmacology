import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/navigation/Breadcrumbs';
import LessonCard from '../components/lessons/LessonCard';
import { lessons } from '../data/lessons';
import { usePageSEO } from '../utils/seo';

const SUGGESTIONS = ['pharmacokinetics', 'absorption', 'hearing', 'vision', 'consent', 'stress'];

// Gather every readable string in a lesson so search covers the full text.
function collectText(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => collectText(v, out));
  return out;
}

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const term = q.trim().toLowerCase();

  usePageSEO({
    title: term ? `Search: "${q.trim()}"` : 'Search Lessons & Topics',
    description: 'Search every lesson, topic and key concept on Just Pharmacology.',
    canonicalPath: '/search',
    noindex: Boolean(term),
  });

  const index = useMemo(
    () =>
      lessons.map((lesson) => ({
        lesson,
        heading: `${lesson.title} ${lesson.topic || ''}`.toLowerCase(),
        body: collectText([lesson.description, lesson.sections, lesson.keyPoints, lesson.rapid, lesson.frameworks])
          .join(' ')
          .toLowerCase(),
      })),
    []
  );

  // Title and topic matches come first, then matches anywhere in the lesson.
  const results = term
    ? [
        ...index.filter((e) => e.heading.includes(term)),
        ...index.filter((e) => !e.heading.includes(term) && e.body.includes(term)),
      ].map((e) => e.lesson)
    : [];

  const setQuery = (value) => setSearchParams(value ? { q: value } : {}, { replace: true });

  return (
    <main className="container page">
      <Breadcrumbs />
      <div className="page-head">
        <div>
          <div className="eyebrow">FIND ANYTHING</div>
          <h1>Search</h1>
          <p>Search lessons, topics and key concepts.</p>
        </div>
      </div>
      <input
        type="search"
        className="searchbox"
        value={q}
        autoFocus
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search lessons"
        placeholder="Try: absorption, receptors, consent…"
      />
      {!term && (
        <div className="suggestions">
          <span>Popular:</span>
          {SUGGESTIONS.map((s) => <button type="button" key={s} onClick={() => setQuery(s)}>{s}</button>)}
        </div>
      )}
      {term && (
        <>
          <p className="result-count" role="status">{results.length} {results.length === 1 ? 'lesson' : 'lessons'} found</p>
          <div className="search-results">
            {results.map((l) => <LessonCard lesson={l} key={l.id} />)}
            {!results.length && <div className="empty">No matching lessons. Try a shorter word.</div>}
          </div>
        </>
      )}
    </main>
  );
}
