import { useEffect, useRef } from 'react';
import { Check, Clock, HelpCircle, Layers } from 'lucide-react';
import { readTime } from '../../utils/format';

/**
 * The top of a lesson. The strip of tablets is the reader's progress:
 * one tablet per chapter, emptied from its blister once that chapter is read.
 */
export default function LessonCover({ lesson, number, total, chapters, read, questions, onResume, onPick }) {
  const done = chapters.filter((c) => read.has(c.id)).length;
  const next = chapters.find((c) => !read.has(c.id));
  const action = !next ? (questions ? 'Take the quiz' : 'Read again') : done ? 'Continue reading' : 'Start reading';
  const strip = useRef(null);

  // On phones the strip scrolls sideways: bring the next unread tablet into it.
  useEffect(() => {
    const tablet = strip.current?.querySelector('.is-next');
    if (tablet) strip.current.scrollLeft = tablet.parentElement.offsetLeft - strip.current.offsetLeft - 60;
  }, [next?.id]);

  return (
    <header className="lx-cover">
      <div className="lx-cover-text">
        <p className="lx-cover-place">{lesson.topic || 'Lesson'}, lesson {number} of {total}</p>
        <h1>{lesson.title}</h1>
        {lesson.subtitle && <p className="lx-cover-subtitle">{lesson.subtitle}</p>}
        <p className="lx-cover-description">{lesson.description}</p>
        <ul className="lx-facts">
          <li><Clock size={16} aria-hidden="true" /> {readTime(lesson.time)}</li>
          <li><Layers size={16} aria-hidden="true" /> {chapters.length} chapters</li>
          {questions > 0 && <li><HelpCircle size={16} aria-hidden="true" /> {questions} questions</li>}
          <li>{lesson.level}</li>
        </ul>
      </div>

      <div className="lx-pack">
        <p className="lx-pack-status" aria-live="polite">
          <strong>{done}</strong> of {chapters.length} chapters read
        </p>
        <ol className="lx-blister" ref={strip}>
          {chapters.map((chapter, i) => {
            const isRead = read.has(chapter.id);
            return (
              <li key={chapter.id}>
                <button
                  type="button"
                  className={isRead ? 'is-read' : chapter === next ? 'is-next' : ''}
                  onClick={() => onPick(chapter.id)}
                  aria-label={`Chapter ${i + 1}: ${chapter.title}${isRead ? ', read' : ''}`}
                  title={chapter.title}
                >
                  {isRead ? <Check size={14} aria-hidden="true" /> : i + 1}
                </button>
              </li>
            );
          })}
        </ol>
        <button type="button" className="lx-button is-solid" onClick={() => onResume(next?.id)}>{action}</button>
      </div>
    </header>
  );
}
