import { useEffect, useState } from 'react';
import { ArrowUp, List, X } from 'lucide-react';

/** Floating "Contents" and "Top" buttons for screens without the sidebar. */
export default function LessonMobileNav({ items, activeId, onSelect }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="lesson-fab">
      {open && (
        <nav id="lesson-sheet" className="lesson-sheet" aria-label="Lesson contents">
          {items.map((item) => (
            <button
              type="button"
              key={item.id}
              className={item.id === activeId ? 'active' : ''}
              onClick={(e) => {
                setOpen(false);
                onSelect(e, item.id);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
      <div className="lesson-fab-row">
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <ArrowUp size={18} />
        </button>
        <button type="button" className="primary" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="lesson-sheet">
          {open ? <X size={18} /> : <List size={18} />} Contents
        </button>
      </div>
    </div>
  );
}
