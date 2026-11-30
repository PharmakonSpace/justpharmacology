import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { lessons } from '../data/lessons';
import Animation from '../components/animations/Animation';
import Quiz from '../components/quiz/Quiz';
import VideoEmbed from '../components/video/VideoEmbed';
import Breadcrumbs from '../components/navigation/Breadcrumbs';
import LessonCover from '../components/lessons/LessonCover';
import Chapters from '../components/lessons/Chapters';
import RevisePanel from '../components/lessons/RevisePanel';
import LessonInfographic from '../components/lessons/LessonInfographic';
import LessonMobileNav from '../components/lessons/LessonMobileNav';
import NotFound from './NotFound';
import { completeLesson, getReadSections, saveReadSections } from '../utils/progress';
import { getChapters, getViews, safeArray } from '../utils/lessonParts';
import { usePageSEO, buildLessonSchema, DEFAULT_SEO } from '../utils/seo';
import '@fontsource-variable/bricolage-grotesque/index.css';
import '@fontsource-variable/atkinson-hyperlegible-next/index.css';
import '@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css';
import '../styles/lesson.css';

// What the button after the last chapter says, by the view it leads to.
const NEXT_VIEW_LABEL = { watch: 'Watch and explore', revise: 'Revise the lesson', quiz: 'Take the quiz' };

function Lesson({ lesson }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const index = lessons.indexOf(lesson);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  const chapters = useMemo(() => getChapters(lesson), [lesson]);
  const views = useMemo(() => getViews(lesson, chapters), [lesson, chapters]);
  const questions = useMemo(() => safeArray(lesson.quiz), [lesson]);
  const view = views.find((v) => v.id === searchParams.get('view'))?.id || 'read';

  const [read, setRead] = useState(() => new Set(getReadSections(lesson.id)));
  const [open, setOpen] = useState(() => {
    const linked = chapters.find((c) => `#${c.id}` === location.hash);
    const start = linked || chapters.find((c) => !read.has(c.id)) || chapters[0];
    return new Set(start ? [start.id] : []);
  });
  const [activeId, setActiveId] = useState(chapters[0]?.id);
  const [target, setTarget] = useState(null);
  // A view is built the first time it is opened, then kept so quiz answers survive.
  const [visited, setVisited] = useState(() => new Set([view]));
  const body = useRef(null);

  if (!visited.has(view)) setVisited(new Set([...visited, view]));

  usePageSEO({
    title: `${lesson.title} — Lesson`,
    description: lesson.description || `${lesson.title}: lesson notes, revision cards and quiz.`,
    keywords: `${lesson.title}, ${lesson.topic || 'pharmacology'}, lesson, revision, quiz, pharmacy study`,
    canonicalPath: `/lesson/${lesson.id}`,
    ogType: 'article',
    jsonLd: useMemo(() => buildLessonSchema(lesson, `${DEFAULT_SEO.siteUrl}/lesson/${lesson.id}`), [lesson]),
  });

  const goToView = (id, anchor) => {
    navigate(
      { search: id === 'read' ? '' : `?view=${id}`, hash: anchor ? `#${anchor}` : '' },
      { replace: true },
    );
  };

  /** Opens whichever view holds the anchor, then scrolls to it. */
  const show = (anchor) => {
    const holder = views.find((v) => v.anchors.includes(anchor));
    if (!holder) return;
    if (chapters.some((c) => c.id === anchor)) setOpen((current) => new Set([...current, anchor]));
    goToView(holder.id, anchor);
    setTarget({ anchor });
  };

  const selectView = (id) => {
    goToView(id);
    // If the reader is far down the page, start the new view from its top.
    if (body.current && body.current.getBoundingClientRect().top < 0) setTarget({ anchor: 'lesson-body' });
  };

  // Links such as /lesson/x#sec-quiz open the right view.
  useEffect(() => {
    if (location.hash) show(decodeURIComponent(location.hash.slice(1)));
  }, []);

  // The router may switch views a moment later, so wait until the anchor is visible.
  useEffect(() => {
    if (!target) return undefined;
    const frame = requestAnimationFrame(() => {
      const element = document.getElementById(target.anchor);
      if (!element?.getClientRects().length) return;
      element.scrollIntoView({ block: 'start' });
      setTarget(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, view, visited]);

  // The chapter list highlights the chapter at the top of the screen.
  useEffect(() => {
    const onScroll = () => {
      let current = chapters[0]?.id;
      chapters.forEach((chapter) => {
        const element = document.getElementById(chapter.id);
        if (element && element.getBoundingClientRect().top <= 180) current = chapter.id;
      });
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapters, open, view]);

  const updateRead = (ids) => {
    setRead(ids);
    saveReadSections(lesson.id, [...ids]);
  };

  const toggle = (id) =>
    setOpen((current) => {
      const ids = new Set(current);
      if (!ids.delete(id)) ids.add(id);
      return ids;
    });

  const toggleRead = (id) => {
    const ids = new Set(read);
    if (!ids.delete(id)) ids.add(id);
    updateRead(ids);
  };

  const allOpen = open.size >= chapters.length;
  const afterRead = views[1]?.id;

  const finishChapter = (id) => {
    updateRead(new Set([...read, id]));
    const following = chapters[chapters.findIndex((c) => c.id === id) + 1];
    if (!following) {
      if (afterRead) selectView(afterRead);
      return;
    }
    setOpen((current) => {
      const ids = new Set(current);
      if (!allOpen) ids.delete(id);
      return ids.add(following.id);
    });
    setTarget({ anchor: following.id });
  };

  const resume = (chapterId) => {
    if (chapterId) show(chapterId);
    else if (questions.length) show('sec-quiz');
    else show(chapters[0]?.id);
  };

  const onTabKey = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const at = views.findIndex((v) => v.id === view);
    const chosen = views[(at + step + views.length) % views.length];
    selectView(chosen.id);
    document.getElementById(`tab-${chosen.id}`)?.focus();
  };

  const panel = (id, children) =>
    visited.has(id) && (
      <div id={`panel-${id}`} role="tabpanel" aria-labelledby={`tab-${id}`} hidden={view !== id} className="lx-panel">
        {children}
      </div>
    );

  return (
    <main className={`container lesson-page lx lx-${lesson.categoryId}`}>
      <Breadcrumbs />

      <LessonCover
        lesson={lesson}
        number={index + 1}
        total={lessons.length}
        chapters={chapters}
        read={read}
        questions={questions.length}
        onResume={resume}
        onPick={show}
      />

      <div id="lesson-body" ref={body} />
      <div className="lx-tabs" role="tablist" aria-label="Ways to study this lesson" onKeyDown={onTabKey}>
        {views.map((v) => (
          <button
            key={v.id}
            id={`tab-${v.id}`}
            type="button"
            role="tab"
            aria-selected={view === v.id}
            aria-controls={`panel-${v.id}`}
            tabIndex={view === v.id ? 0 : -1}
            onClick={() => selectView(v.id)}
          >
            {v.short ? (
              <>
                <span className="lx-long">{v.label}</span>
                <span className="lx-short">{v.short}</span>
              </>
            ) : v.label}
            {v.count && <span className="lx-count">{v.count}</span>}
          </button>
        ))}
      </div>

      {panel('read', (
        <div className="lx-read">
          <nav className="lx-rail" aria-label="Chapters">
            <div className="lx-rail-head">
              <strong>Chapters</strong>
              <button type="button" onClick={() => setOpen(new Set(allOpen ? [] : chapters.map((c) => c.id)))}>
                {allOpen ? 'Close all' : 'Open all'}
              </button>
            </div>
            <ol>
              {chapters.map((chapter, i) => (
                <li key={chapter.id}>
                  <button
                    type="button"
                    className={`${activeId === chapter.id ? 'is-active' : ''}${read.has(chapter.id) ? ' is-read' : ''}`}
                    aria-current={activeId === chapter.id ? 'location' : undefined}
                    onClick={() => show(chapter.id)}
                  >
                    <span>{i + 1}</span>
                    {chapter.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <article>
            {safeArray(lesson.objectives).length > 0 && (
              <section id="sec-objectives" className="lx-objectives">
                <h2>What you will learn</h2>
                <ul>
                  {lesson.objectives.map((objective, i) => <li key={i}>{objective}</li>)}
                </ul>
              </section>
            )}
            <button
              type="button"
              className="lx-button lx-open-all"
              onClick={() => setOpen(new Set(allOpen ? [] : chapters.map((c) => c.id)))}
            >
              {allOpen ? 'Close all chapters' : 'Open all chapters'}
            </button>
            <Chapters
              chapters={chapters}
              open={open}
              read={read}
              onToggle={toggle}
              onToggleRead={toggleRead}
              onFinish={finishChapter}
              lastLabel={NEXT_VIEW_LABEL[afterRead] || 'Finish reading'}
            />
          </article>
        </div>
      ))}

      {panel('watch', (
        <div className="lx-single">
          {lesson.video?.youtubeId && (
            <section id="sec-video" className="lx-block">
              <h2>Watch</h2>
              {/* The player stops when the reader moves to another view. */}
              {view === 'watch' && <VideoEmbed video={lesson.video} />}
            </section>
          )}
          {lesson.animation && (
            <section id="sec-animation" className="lx-block">
              <h2>Explore the interactive model</h2>
              <Animation type={lesson.animation} />
            </section>
          )}
          {lesson.infographic && <LessonInfographic infographic={lesson.infographic} lessonTitle={lesson.title} />}
          {safeArray(lesson.transcript).length > 0 && (
            <section id="sec-transcript" className="lx-block">
              <h2>Video transcript</h2>
              <ol className="lx-transcript" tabIndex={0}>
                {lesson.transcript.map((line, i) => (
                  <li key={i}><span>{line.time}</span> {line.text}</li>
                ))}
              </ol>
            </section>
          )}
        </div>
      ))}

      {panel('revise', <div className="lx-single"><RevisePanel lesson={lesson} /></div>)}

      {panel('quiz', (
        <div className="lx-single">
          <section id="sec-quiz" className="lx-quiz">
            <h2>Test yourself</h2>
            <Quiz questions={questions} />
          </section>
        </div>
      ))}

      <nav className="lx-pager" aria-label="Other lessons">
        {previous ? (
          <Link to={`/lesson/${previous.id}`} className="lx-pager-previous">
            <span><ArrowLeft size={16} aria-hidden="true" /> Previous lesson</span>
            <strong>{previous.title}</strong>
          </Link>
        ) : <span />}
        <button
          type="button"
          className="lx-pager-next"
          onClick={() => {
            completeLesson(lesson.id);
            navigate(next ? `/lesson/${next.id}` : '/learn');
          }}
        >
          <span>{next ? 'Complete and open next lesson' : 'Complete lesson'} <ArrowRight size={16} aria-hidden="true" /></span>
          <strong>{next ? next.title : 'Back to all lessons'}</strong>
        </button>
      </nav>

      {view === 'read' && (
        <LessonMobileNav chapters={chapters} read={read} activeId={activeId} onSelect={show} />
      )}
    </main>
  );
}

// Keyed by id so quiz answers, animations and open chapters reset on every lesson.
export default function LessonRoute() {
  const { id } = useParams();
  const lesson = lessons.find((item) => item.id === id);
  if (!lesson) return <NotFound />;
  return <Lesson key={id} lesson={lesson} />;
}
