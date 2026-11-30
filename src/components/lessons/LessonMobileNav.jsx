import { useEffect, useState } from 'react';
import { ArrowUp, Check, List, X } from 'lucide-react';

/** Floating "Chapters" and "Top" buttons for screens without the side list. */
export default function LessonMobileNav({ chapters, read, activeId, onSelect }) {
  const [open, setOpen] = useState(false);
  // Stay out of the way while the cover is on screen.
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!shown) return null;

  return (
    <div className="lesson-fab">
      {open && (
        <nav id="lesson-sheet" className="lesson-sheet" aria-label="Chapters">
          {chapters.map((chapter, i) => (
            <button
              type="button"
              key={chapter.id}
              className={chapter.id === activeId ? 'active' : ''}
              onClick={() => {
                setOpen(false);
                onSelect(chapter.id);
              }}
            >
              <span className="lesson-sheet-num">
                {read.has(chapter.id) ? <Check size={14} aria-label="Read" /> : i + 1}
              </span>
              {chapter.title}
            </button>
          ))}
        </nav>
      )}
      <div className="lesson-fab-row">
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <ArrowUp size={18} />
        </button>
        <button type="button" className="primary" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="lesson-sheet">
          {open ? <X size={18} /> : <List size={18} />} Chapters
        </button>
      </div>
    </div>
  );
}
