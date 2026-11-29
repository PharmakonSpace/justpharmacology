import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/navigation/Breadcrumbs';
import LessonCard from '../components/lessons/LessonCard';
import { categories } from '../data/categories';
import { lessons } from '../data/lessons';
import { isLessonNew } from '../utils/contentUtils';
import { isComplete } from '../utils/progress';
import { usePageSEO } from '../utils/seo';

const byNewest = (a, b) => new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0);

export default function Learn() {
  const [searchParams, setSearchParams] = useSearchParams();
  // The address bar is the single source of truth, so menu links always reset the filter.
  const filter = searchParams.get('category') || 'all';
  const current = categories.find((c) => c.id === filter);

  usePageSEO({
    title: current ? `${current.name} — Lessons` : 'Pharmacology Curriculum & Modules',
    description:
      current?.description ||
      'Explore structured modules in General Pharmacology, Anatomy & Physiology and Healthcare Psychology.',
    canonicalPath: '/learn',
  });

  const withLessons = useMemo(
    () => categories.map((c) => ({ ...c, count: lessons.filter((l) => l.categoryId === c.id).length })),
    []
  );
  const live = withLessons.filter((c) => c.count > 0);
  const soon = withLessons.filter((c) => c.count === 0);

  const shown = filter === 'all' ? lessons : lessons.filter((l) => l.categoryId === filter);
  const completed = shown.filter((l) => isComplete(l.id)).length;
  const recent = useMemo(() => [...lessons].filter((l) => isLessonNew(l)).sort(byNewest).slice(0, 3), []);

  // Group by topic, keeping the curriculum order (pharmacology first).
  const groups = Object.entries(
    shown.reduce((acc, l) => {
      (acc[l.topic || 'General Topics'] ??= []).push(l);
      return acc;
    }, {})
  );

  const choose = (id) => setSearchParams(id === 'all' ? {} : { category: id });

  return (
    <main className="container page">
      <Breadcrumbs />
      <div className="page-head">
        <div>
          <div className="eyebrow">{current ? 'MODULE' : 'FULL CURRICULUM'}</div>
          <h1>{current?.name || 'All Lessons'}</h1>
          <p>{current?.description || 'Pick a module, or browse every lesson by topic.'}</p>
        </div>
      </div>

      <div className="filterbar" role="group" aria-label="Filter by module">
        <button type="button" aria-pressed={filter === 'all'} className={filter === 'all' ? 'selected' : ''} onClick={() => choose('all')}>
          All ({lessons.length})
        </button>
        {live.map((c) => (
          <button type="button" key={c.id} aria-pressed={filter === c.id} className={filter === c.id ? 'selected' : ''} onClick={() => choose(c.id)}>
            {c.icon} {c.name} ({c.count})
          </button>
        ))}
      </div>

      {shown.length > 0 && (
        <div className="module-strip">
          <div>
            <b>Your progress</b>
            <span>{completed} of {shown.length} completed</span>
            <progress value={completed} max={shown.length} />
          </div>
          <Link className="btn secondary" to="/revision">Rapid Revision <ArrowRight size={16} /></Link>
        </div>
      )}

      {filter === 'all' && recent.length > 0 && (
        <nav className="recent-links" aria-label="Recently added lessons">
          <strong>Recently added:</strong>
          {recent.map((l) => <Link key={l.id} to={`/lesson/${l.id}`}>{l.title}</Link>)}
        </nav>
      )}

      {shown.length === 0 ? (
        <div className="empty">
          <h2>Lessons for this module are coming soon</h2>
          <p>This module is on the Just Pharmacology roadmap.</p>
          <button type="button" className="btn primary" onClick={() => choose('all')}>View available lessons</button>
        </div>
      ) : (
        <div className="topic-groups">
          {groups.map(([topic, items]) => (
            <section className="topic-group" key={topic}>
              <div className="topic-group-head">
                <h2>{topic}</h2>
                <span>{items.length} {items.length === 1 ? 'lesson' : 'lessons'}</span>
              </div>
              <div className="lesson-grid">
                {items.map((l) => <LessonCard lesson={l} key={l.id} />)}
              </div>
            </section>
          ))}
        </div>
      )}

      {filter === 'all' && (
        <div className="soon-strip">
          <strong>Coming soon</strong>
          <ul>{soon.map((c) => <li key={c.id}>{c.name}</li>)}</ul>
        </div>
      )}
    </main>
  );
}
