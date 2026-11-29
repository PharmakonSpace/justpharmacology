import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import Animation from '../components/animations/Animation';
import LessonCard from '../components/lessons/LessonCard';
import VideoEmbed from '../components/video/VideoEmbed';
import { categories } from '../data/categories';
import { lessons } from '../data/lessons';
import { getAllAnimations, getAllCurriculumVideos } from '../utils/contentUtils';
import { getProgress } from '../utils/progress';
import { usePageSEO } from '../utils/seo';

const byNewest = (a, b) => new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0);

export default function Home() {
  usePageSEO({
    title: 'Just Pharmacology — Interactive Pharmacology Learning & Mechanism Animations',
    description:
      'Learn pharmacology and healthcare psychology with clear lessons, interactive animations, rapid revision and quizzes.',
    canonicalPath: '/',
  });

  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const countIn = (id) => lessons.filter((l) => l.categoryId === id).length;
    const modules = categories.map((c) => ({ ...c, count: countIn(c.id) }));
    const newest = [...lessons].sort(byNewest);
    const videoIds = new Map(getAllCurriculumVideos().map((v) => [v.lessonId, v]));
    return {
      live: modules.filter((m) => m.count > 0),
      soon: modules.filter((m) => m.count === 0),
      recent: newest.slice(0, 3),
      videos: newest.map((l) => videoIds.get(l.id)).filter(Boolean).slice(0, 3),
      questions: lessons.reduce((n, l) => n + (l.quiz?.length || 0), 0),
      animations: getAllAnimations().length,
    };
  }, []);

  const progress = getProgress();
  const doneCount = lessons.filter((l) => progress[l.id]).length;
  const lastDone = lessons.reduce((last, l, i) => (progress[l.id] ? i : last), -1);
  const nextLesson =
    doneCount > 0
      ? lessons.slice(lastDone + 1).find((l) => !progress[l.id]) || lessons.find((l) => !progress[l.id])
      : null;

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search');
  };

  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">INTERACTIVE PHARMACOLOGY LEARNING</div>
            <h1>
              Understand Pharmacology.
              <br />
              <span>Don&apos;t Just Memorize It.</span>
            </h1>
            <p>
              Clear lessons, interactive animations, rapid revision and quizzes, inspired by the teaching of{' '}
              <strong>Dr. Manoj Goyal</strong>.
            </p>
            <form className="hero-search" role="search" onSubmit={submitSearch}>
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a topic or concept"
                aria-label="Search lessons"
              />
              <button type="submit">Search</button>
            </form>
            <div className="actions">
              <Link className="btn primary" to="/learn">
                Start Learning <ArrowRight size={18} />
              </Link>
              <Link className="btn secondary" to="/revision">Rapid Revision</Link>
            </div>
            <ul className="hero-stats">
              <li><strong>{lessons.length}</strong> lessons</li>
              <li><strong>{data.animations}</strong> animations</li>
              <li><strong>{data.questions}</strong> quiz questions</li>
            </ul>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="molecule-card">
              <div className="molecule-orb">💊</div>
              <div className="connector">↓</div>
              <div className="target">🎯</div>
              <div className="connector">↓</div>
              <div className="response">⚡ Biological Response</div>
            </div>
          </div>
        </div>
      </section>

      {nextLesson && (
        <section className="container continue-card" aria-label="Continue learning">
          <div>
            <div className="eyebrow">CONTINUE LEARNING · {doneCount} OF {lessons.length} COMPLETE</div>
            <h2>{nextLesson.title}</h2>
            <progress value={doneCount} max={lessons.length} />
          </div>
          <Link className="btn primary" to={`/lesson/${nextLesson.id}`}>
            Continue <ArrowRight size={18} />
          </Link>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">CURRICULUM MODULES</div>
              <h2>Choose where to start</h2>
            </div>
            <Link to="/learn">All lessons <ArrowRight size={16} /></Link>
          </div>
          <div className="category-grid">
            {data.live.map((m) => (
              <Link className="category-card" to={`/learn?category=${m.id}`} key={m.id}>
                <div className="cat-badge-wrap">
                  <div className="cat-icon" aria-hidden="true">{m.icon}</div>
                  <span className="status-pill-avail">{m.count} {m.count === 1 ? 'lesson' : 'lessons'}</span>
                </div>
                <h3>{m.name}</h3>
                <p>{m.description}</p>
                <span>Explore lessons →</span>
              </Link>
            ))}
          </div>
          <div className="soon-strip">
            <strong>Coming soon</strong>
            <ul>
              {data.soon.map((m) => <li key={m.id}>{m.name}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section tinted" id="new-arrivals">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">RECENTLY ADDED</div>
              <h2>Latest lessons</h2>
            </div>
            <Link to="/learn">View all <ArrowRight size={16} /></Link>
          </div>
          <div className="lesson-grid">
            {data.recent.map((l) => <LessonCard lesson={l} key={l.id} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container feature-grid">
          <div>
            <div className="eyebrow">VISUAL LEARNING</div>
            <h2>See the mechanism, not just the paragraph.</h2>
            <p>Interactive models turn difficult concepts into steps you can see, click and revise.</p>
            <Link className="btn primary" to="/animations">Explore all animations</Link>
          </div>
          <Animation type="drug-receptor" />
        </div>
      </section>

      {data.videos.length > 0 && (
        <section className="section tinted">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">VIDEO LECTURES</div>
                <h2>Watch and revise</h2>
              </div>
              <Link to="/videos">All videos <ArrowRight size={16} /></Link>
            </div>
            <div className="home-videos">
              {data.videos.map((v) => (
                <article className="home-video" key={v.id}>
                  <VideoEmbed video={{ youtubeId: v.youtubeId, title: v.title }} />
                  <h3>{v.title}</h3>
                  <Link to={`/lesson/${v.lessonId}`}>Lesson notes <ArrowRight size={14} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container mentor-card">
          <div className="profile-badge" aria-hidden="true">MG</div>
          <div>
            <div className="eyebrow">IN HONOUR OF</div>
            <h2>Dr. Manoj Goyal</h2>
            <p>
              Associate Professor, Department of Pharmaceutical Sciences, Hemvati Nandan Bahuguna Garhwal
              University. His teaching inspired this student-built project.
            </p>
          </div>
          <Link className="btn secondary" to="/about">Read more <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
