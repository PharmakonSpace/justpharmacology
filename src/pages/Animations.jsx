import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, HelpCircle, Search as SearchIcon } from 'lucide-react';
import Animation from '../components/animations/Animation';
import Breadcrumbs from '../components/navigation/Breadcrumbs';
import { getAllAnimations } from '../utils/contentUtils';
import { usePageSEO } from '../utils/seo';

export default function Animations() {
  usePageSEO({
    title: 'Interactive Pharmacology Animations & Mechanism Simulators',
    description:
      'Explore dynamic, step-by-step interactive animations explaining drug receptor binding, GPCR second messengers, pharmacokinetics, and clinical protocols.',
    canonicalPath: '/animations',
    keywords: 'pharmacology animations, drug mechanism animation, GPCR signaling simulation, drug receptor binding interactive',
  });

  const [selectedCat, setSelectedCat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  // Dynamically gathered all animations from across all modules and lessons
  const allAnimations = useMemo(() => getAllAnimations(), []);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = { all: allAnimations.length };
    allAnimations.forEach((a) => {
      counts[a.categoryId] = (counts[a.categoryId] || 0) + 1;
    });
    return counts;
  }, [allAnimations]);

  // Categories list
  const categoryOptions = useMemo(() => {
    const map = new Map();
    allAnimations.forEach((a) => {
      if (!map.has(a.categoryId)) {
        map.set(a.categoryId, a.categoryName);
      }
    });
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [allAnimations]);

  // Filtered animations
  const filteredAnimations = useMemo(() => {
    return allAnimations.filter((anim) => {
      if (selectedCat !== 'all' && anim.categoryId !== selectedCat) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = anim.title.toLowerCase().includes(q);
        const matchSub = anim.subtitle?.toLowerCase().includes(q);
        const matchDesc = anim.description?.toLowerCase().includes(q);
        const matchCat = anim.categoryName?.toLowerCase().includes(q);
        const matchLesson = anim.linkedLessons?.some((l) =>
          l.title.toLowerCase().includes(q) || l.topic?.toLowerCase().includes(q)
        );
        if (!matchTitle && !matchSub && !matchDesc && !matchCat && !matchLesson) {
          return false;
        }
      }
      return true;
    });
  }, [allAnimations, selectedCat, searchQuery]);

  // One simulator is open at a time; its name lives in the address so it can be shared.
  const openAnim = allAnimations.find((a) => a.type === searchParams.get('model'));
  const openRef = useRef(null);
  useEffect(() => {
    if (openAnim) openRef.current?.scrollIntoView({ block: 'start' });
  }, [openAnim]);

  if (openAnim) {
    return (
      <main className="container page">
        <Breadcrumbs />
        <button type="button" className="btn secondary back-btn" onClick={() => setSearchParams({})}>
          <ArrowLeft size={16} /> All animations
        </button>
        <div className="anim-lab-card" ref={openRef}>
          <div className="anim-lab-header">
            <span className="anim-lab-category-tag">{openAnim.categoryName}</span>
            <div className="anim-lab-title-wrap">
              <span className="anim-lab-icon" aria-hidden="true">{openAnim.icon}</span>
              <div>
                <h1 className="anim-lab-title">{openAnim.title}</h1>
                {openAnim.subtitle && <p className="anim-lab-subtitle">{openAnim.subtitle}</p>}
              </div>
            </div>
            <p className="anim-lab-desc">{openAnim.description}</p>
          </div>
          <div className="anim-stage" key={openAnim.type}>
            <Animation type={openAnim.type} />
          </div>
          {openAnim.linkedLessons?.length > 0 && (
            <div className="anim-linked-lessons">
              <span className="anim-linked-label">
                <BookOpen size={14} />
                <span>Used in these lessons:</span>
              </span>
              <div className="anim-linked-pills">
                {openAnim.linkedLessons.map((les) => (
                  <Link key={les.id} to={`/lesson/${les.id}`} className="anim-lesson-chip">
                    <span>{les.title}</span>
                    <ArrowRight size={12} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="container page">
      <Breadcrumbs />
      <div className="page-head">
        <div>
          <div className="eyebrow">VISUAL LEARNING LAB</div>
          <h1>Interactive Animations &amp; Models</h1>
          <p>
            Explore all {allAnimations.length} visual simulations and clinical mechanisms from across the curriculum,
            featuring interactive drug disposition, receptor dynamics, and clinical communication frameworks.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="anim-filter-bar">
        <div className="anim-search-wrap">
          <SearchIcon size={18} className="anim-search-icon" />
          <input
            type="text"
            placeholder="Search animations by concept, mechanism, or topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="anim-search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="anim-search-clear"
              onClick={() => setSearchQuery('')}
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="anim-cat-pills">
          <button
            type="button"
            className={selectedCat === 'all' ? 'anim-filter-pill active' : 'anim-filter-pill'}
            onClick={() => setSelectedCat('all')}
          >
            <span>🧪</span>
            <span>All Models</span>
            <span className="anim-pill-badge">{categoryCounts.all || 0}</span>
          </button>
          {categoryOptions.map((cat) => {
            const icon =
              cat.icon ||
              (cat.id === 'general'
                ? '💊'
                : cat.id === 'anatomy_physiology'
                ? '👁️'
                : cat.id === 'healthcare_psychology'
                ? '🧠'
                : '🧬');
            return (
              <button
                key={cat.id}
                type="button"
                className={selectedCat === cat.id ? 'anim-filter-pill active' : 'anim-filter-pill'}
                onClick={() => setSelectedCat(cat.id)}
              >
                <span>{icon}</span>
                <span>{cat.name}</span>
                <span className="anim-pill-badge">{categoryCounts[cat.id] || 0}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animation catalogue */}
      {filteredAnimations.length === 0 ? (
        <div className="empty-topic-state" style={{ margin: '30px 0' }}>
          <HelpCircle size={40} color="#64748b" />
          <h3>No animation models found</h3>
          <p>Try clearing your search or switching categories.</p>
          <button type="button" className="btn outline" onClick={() => { setSearchQuery(''); setSelectedCat('all'); }}>
            Reset filters
          </button>
        </div>
      ) : (
        <div className="anim-grid">
          {filteredAnimations.map((anim) => (
            <button type="button" className="anim-tile" key={anim.type} onClick={() => setSearchParams({ model: anim.type })}>
              <span className="anim-tile-icon" aria-hidden="true">{anim.icon}</span>
              <span className="anim-tile-cat">{anim.categoryName}</span>
              <strong>{anim.title}</strong>
              <span className="anim-tile-desc">{anim.description}</span>
              <span className="anim-tile-open">Open simulator →</span>
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
