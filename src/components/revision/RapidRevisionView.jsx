import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  BookOpen,
  Layers,
  Sparkles,
  RotateCcw,
  Copy,
  Check,
  ExternalLink,
  ChevronDown,
  X,
  ArrowRight,
  Tag,
} from 'lucide-react';
import { modules } from '../../data/pharmacology/module-registry.js';
import { categories } from '../../data/categories.js';

export default function RapidRevisionView() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial filter values from URL query parameters if present
  const initialModule = searchParams.get('module') || 'all';
  const initialChapter = searchParams.get('chapter') || 'all';
  const initialSearch = searchParams.get('q') || '';

  const [selectedModule, setSelectedModule] = useState(initialModule);
  const [selectedChapter, setSelectedChapter] = useState(initialChapter);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [copiedCardId, setCopiedCardId] = useState(null);

  // Sync state changes to URL query parameters
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedModule && selectedModule !== 'all') {
      params.set('module', selectedModule);
    }
    if (selectedChapter && selectedChapter !== 'all') {
      params.set('chapter', selectedChapter);
    }
    if (searchQuery.trim()) {
      params.set('q', searchQuery.trim());
    }
    setSearchParams(params, { replace: true });
  }, [selectedModule, selectedChapter, searchQuery, setSearchParams]);

  // Build category icon map for fast lookup
  const categoryIconMap = useMemo(() => {
    const map = new Map();
    categories.forEach((c) => {
      map.set(c.id, c.icon);
    });
    return map;
  }, []);

  // Extract all cards with module, chapter, and term/definition parsing
  const allCards = useMemo(() => {
    const cards = [];
    modules.forEach((m) => {
      const lessons = m.lessons || [];
      lessons.forEach((l) => {
        const rapidItems = Array.isArray(l.rapid) ? l.rapid : [];
        rapidItems.forEach((r, idx) => {
          let term = null;
          let definition = null;
          let text = '';

          if (typeof r === 'string') {
            text = r;
            if (r.includes('=')) {
              const parts = r.split('=');
              term = parts[0].trim();
              definition = parts.slice(1).join('=').trim();
            }
          } else if (r && typeof r === 'object') {
            term = r.term || null;
            definition = r.definition || r.meaning || null;
            if (term && definition) {
              text = `${term} = ${definition}`;
            } else {
              text = term || definition || JSON.stringify(r);
            }
          }

          const icon = categoryIconMap.get(m.id) || m.icon || '📚';

          cards.push({
            id: `${l.id}-${idx}`,
            moduleId: m.id,
            moduleTitle: m.title || m.name || 'General Pharmacology',
            moduleIcon: icon,
            chapterId: l.id,
            chapterTitle: l.title,
            topic: l.topic || m.title,
            term,
            definition,
            text,
            isNew: l.isNew || false,
            badge: l.badge || null,
          });
        });
      });
    });
    return cards;
  }, [categoryIconMap]);

  // Extract available modules that have cards
  const availableModules = useMemo(() => {
    const moduleCardCounts = new Map();
    allCards.forEach((c) => {
      moduleCardCounts.set(c.moduleId, (moduleCardCounts.get(c.moduleId) || 0) + 1);
    });

    return modules
      .filter((m) => (moduleCardCounts.get(m.id) || 0) > 0)
      .map((m) => ({
        id: m.id,
        title: m.title || m.name,
        icon: categoryIconMap.get(m.id) || m.icon || '📚',
        cardCount: moduleCardCounts.get(m.id) || 0,
      }));
  }, [allCards, categoryIconMap]);

  // Extract available chapters based on selected module
  const availableChapters = useMemo(() => {
    const chapterMap = new Map();

    allCards.forEach((c) => {
      // If a specific module is selected, only gather chapters from that module
      if (selectedModule !== 'all' && c.moduleId !== selectedModule) {
        return;
      }

      if (!chapterMap.has(c.chapterId)) {
        chapterMap.set(c.chapterId, {
          id: c.chapterId,
          title: c.chapterTitle,
          moduleId: c.moduleId,
          moduleTitle: c.moduleTitle,
          cardCount: 0,
        });
      }
      chapterMap.get(c.chapterId).cardCount += 1;
    });

    return Array.from(chapterMap.values());
  }, [allCards, selectedModule]);

  // Handle module change: smoothly reset chapter if it does not belong to new module
  const handleModuleChange = (newModuleId) => {
    setSelectedModule(newModuleId);
    if (newModuleId !== 'all') {
      const isChapterInNewModule = allCards.some(
        (c) => c.moduleId === newModuleId && c.chapterId === selectedChapter
      );
      if (!isChapterInNewModule) {
        setSelectedChapter('all');
      }
    }
  };

  // Reset all filters to default
  const handleResetFilters = () => {
    setSelectedModule('all');
    setSelectedChapter('all');
    setSearchQuery('');
  };

  // Filter cards based on module, chapter, and search query
  const filteredCards = useMemo(() => {
    return allCards.filter((card) => {
      // 1. Module filter
      if (selectedModule !== 'all' && card.moduleId !== selectedModule) {
        return false;
      }

      // 2. Chapter filter
      if (selectedChapter !== 'all' && card.chapterId !== selectedChapter) {
        return false;
      }

      // 3. Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTerm = card.term?.toLowerCase().includes(q);
        const matchDef = card.definition?.toLowerCase().includes(q);
        const matchText = card.text.toLowerCase().includes(q);
        const matchChapter = card.chapterTitle.toLowerCase().includes(q);
        const matchModule = card.moduleTitle.toLowerCase().includes(q);

        if (!matchTerm && !matchDef && !matchText && !matchChapter && !matchModule) {
          return false;
        }
      }

      return true;
    });
  }, [allCards, selectedModule, selectedChapter, searchQuery]);

  // Copy card text to clipboard
  const handleCopyCard = (card) => {
    const copyContent = card.term && card.definition
      ? `${card.term}: ${card.definition} [${card.chapterTitle}]`
      : `${card.text} [${card.chapterTitle}]`;

    navigator.clipboard.writeText(copyContent).then(() => {
      setCopiedCardId(card.id);
      setTimeout(() => setCopiedCardId(null), 2000);
    }).catch(() => {
      // Fallback if clipboard API is restricted
      setCopiedCardId(card.id);
      setTimeout(() => setCopiedCardId(null), 2000);
    });
  };

  // Determine active filter labels for display in the summary bar
  const activeModuleObj = availableModules.find((m) => m.id === selectedModule);
  const activeChapterObj = availableChapters.find((c) => c.id === selectedChapter);
  const hasActiveFilters = selectedModule !== 'all' || selectedChapter !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="rapid-revision-container">
      {/* Search & Filter Control Panel */}
      <div className="rev-filter-panel">
        {/* Row 1: Search Input */}
        <div className="rev-search-wrap">
          <Search size={18} className="rev-search-icon" />
          <input
            type="text"
            className="rev-search-input"
            placeholder="Search revision cards by drug, term, definition, or mechanism..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="rev-search-clear"
              onClick={() => setSearchQuery('')}
              title="Clear search query"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Row 2: Module Filter Tabs */}
        <div className="rev-modules-section">
          <div className="rev-filter-label">
            <Layers size={14} /> Filter by Module:
          </div>
          <div className="rev-module-pills">
            <button
              type="button"
              className={`rev-pill ${selectedModule === 'all' ? 'active' : ''}`}
              onClick={() => handleModuleChange('all')}
            >
              <span>🌐</span>
              <span>All Modules</span>
              <span className="rev-pill-badge">{allCards.length}</span>
            </button>

            {availableModules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className={`rev-pill ${selectedModule === mod.id ? 'active' : ''}`}
                onClick={() => handleModuleChange(mod.id)}
              >
                <span>{mod.icon}</span>
                <span>{mod.title}</span>
                <span className="rev-pill-badge">{mod.cardCount}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Row 3: Chapter Selector & Quick Chips */}
        <div className="rev-chapters-section">
          <div className="rev-chapter-header">
            <div className="rev-filter-label">
              <BookOpen size={14} /> Filter by Chapter:
            </div>

            {/* Chapter Dropdown for Quick Jump */}
            <div className="rev-select-wrap">
              <select
                className="rev-chapter-select"
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                aria-label="Filter by chapter"
              >
                <option value="all">
                  All Chapters {selectedModule !== 'all' ? `in ${activeModuleObj?.title || 'Module'}` : ''} ({availableChapters.reduce((acc, c) => acc + c.cardCount, 0)} cards)
                </option>
                {availableChapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.title} ({ch.cardCount} cards)
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="rev-select-arrow" />
            </div>
          </div>

          {/* Chapter Quick Pills for One-Click Filtering */}
          <div className="rev-chapter-chips">
            <button
              type="button"
              className={`rev-chip ${selectedChapter === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedChapter('all')}
            >
              All Chapters
              <span className="rev-chip-count">
                {availableChapters.reduce((acc, c) => acc + c.cardCount, 0)}
              </span>
            </button>

            {availableChapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className={`rev-chip ${selectedChapter === ch.id ? 'active' : ''}`}
                onClick={() => setSelectedChapter(ch.id)}
              >
                <span className="rev-chip-title">{ch.title}</span>
                <span className="rev-chip-count">{ch.cardCount}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Row 4: Status, Active Filters, and Reset Bar */}
        <div className="rev-status-bar">
          <div className="rev-status-left">
            <span className="rev-count-text">
              Showing <strong>{filteredCards.length}</strong> of <strong>{allCards.length}</strong> revision cards
            </span>

            {/* Active Filter Tags */}
            <div className="rev-active-tags">
              {selectedModule !== 'all' && (
                <span className="rev-active-tag">
                  {activeModuleObj?.icon} {activeModuleObj?.title}
                  <button
                    type="button"
                    onClick={() => handleModuleChange('all')}
                    title="Remove module filter"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              {selectedChapter !== 'all' && (
                <span className="rev-active-tag">
                  📖 {activeChapterObj?.title || selectedChapter}
                  <button
                    type="button"
                    onClick={() => setSelectedChapter('all')}
                    title="Remove chapter filter"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              {searchQuery.trim() && (
                <span className="rev-active-tag">
                  &ldquo;{searchQuery.trim()}&rdquo;
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    title="Clear search filter"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="rev-reset-btn"
              onClick={handleResetFilters}
            >
              <RotateCcw size={13} /> Clear All Filters
            </button>
          )}
        </div>
      </div>

      {/* Cards Grid */}
      {filteredCards.length === 0 ? (
        <div className="rev-empty-state">
          <div className="rev-empty-icon">🔍</div>
          <h3>No revision cards match your filter criteria</h3>
          <p>
            Try selecting &ldquo;All Chapters&rdquo;, picking a different module, or clearing your search keywords.
          </p>
          <button
            type="button"
            className="btn primary"
            onClick={handleResetFilters}
            style={{ marginTop: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <RotateCcw size={15} /> Reset Filters
          </button>
        </div>
      ) : (
        <div className="revision-grid">
          {filteredCards.map((card) => (
            <div className="revision-card rev-enhanced-card" key={card.id}>
              {/* Card Meta Header */}
              <div className="rev-card-top">
                <span className="rev-card-module">
                  {card.moduleIcon} {card.moduleTitle}
                </span>

                <button
                  type="button"
                  className={`rev-copy-btn ${copiedCardId === card.id ? 'copied' : ''}`}
                  onClick={() => handleCopyCard(card)}
                  title="Copy this card for your notes"
                >
                  {copiedCardId === card.id ? (
                    <>
                      <Check size={12} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Chapter Title with Link */}
              <div className="rev-card-chapter-wrap">
                <Link
                  to={`/lesson/${card.chapterId}`}
                  className="rev-card-chapter-link"
                  title={`Go to chapter: ${card.chapterTitle}`}
                >
                  <BookOpen size={13} />
                  <span>{card.chapterTitle}</span>
                </Link>
              </div>

              {/* Card Content: Highlighting Term vs. Definition if separated */}
              <div className="rev-card-content">
                {card.term && card.definition ? (
                  <>
                    <div className="rev-term-badge">
                      <strong>{card.term}</strong>
                    </div>
                    <p className="rev-card-def">{card.definition}</p>
                  </>
                ) : (
                  <p className="rev-card-text">{card.text}</p>
                )}
              </div>

              {/* Card Bottom: Direct Link to Lesson */}
              <div className="rev-card-footer">
                <Link
                  to={`/lesson/${card.chapterId}`}
                  className="rev-jump-link"
                >
                  <span>Study in Lesson</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
