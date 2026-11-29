import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Layers, Search as SearchIcon, Sparkles, Tv } from 'lucide-react';
import Breadcrumbs from '../components/navigation/Breadcrumbs';
import VideoEmbed from '../components/video/VideoEmbed';
import { categories } from '../data/categories';
import { getAllCurriculumVideos } from '../utils/contentUtils';
import { usePageSEO } from '../utils/seo';

export default function Videos() {
  usePageSEO({
    title: 'Video Lectures & Clinical Demonstrations',
    description:
      'Visual pharmacology video tutorials, drug mechanism breakdowns, and healthcare communication demonstrations inspired by Dr. Manoj Goyal.',
    canonicalPath: '/videos',
    keywords: 'pharmacology videos, pharmacology video lectures, drug action video tutorial, Dr. Manoj Goyal YouTube',
  });

  const [selectedCat, setSelectedCat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyNew, setOnlyNew] = useState(false);

  // Automatically gathered all videos from across all lessons/modules
  const allVideos = useMemo(() => getAllCurriculumVideos(), []);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = { all: allVideos.length };
    allVideos.forEach((v) => {
      counts[v.categoryId] = (counts[v.categoryId] || 0) + 1;
    });
    return counts;
  }, [allVideos]);

  // Filtered videos
  const filteredVideos = useMemo(() => {
    return allVideos.filter((v) => {
      if (selectedCat !== 'all' && v.categoryId !== selectedCat) return false;
      if (onlyNew && !v.isNew) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = v.title.toLowerCase().includes(q);
        const matchTopic = v.topic.toLowerCase().includes(q);
        const matchLesson = v.lessonTitle.toLowerCase().includes(q);
        const matchDesc = v.description.toLowerCase().includes(q);
        if (!matchTitle && !matchTopic && !matchLesson && !matchDesc) return false;
      }
      return true;
    });
  }, [allVideos, selectedCat, onlyNew, searchQuery]);

  const newVideosCount = useMemo(() => allVideos.filter((v) => v.isNew).length, [allVideos]);

  return (
    <main className="container page">
      <Breadcrumbs />
      <div className="video-hub-header">
        <div className="page-head" style={{ marginBottom: 0 }}>
          <div className="eyebrow">CURRICULUM VIDEO LIBRARY</div>
          <h1>Video Lectures & Tutorials</h1>
          <p>
            Watch all clinical and mechanistic video tutorials from across every pharmacology topic in one place.
            Newly arrived lectures are automatically prioritized at the top.
          </p>
        </div>

        <div className="video-stats-banner">
          <div className="video-stat-item">
            <strong>{allVideos.length}</strong>
            <span>Lectures Available</span>
          </div>
          <div style={{ width: '1px', height: '24px', background: '#e2e8f0' }} />
          <div className="video-stat-item">
            <strong>{newVideosCount}</strong>
            <span>New Arrivals</span>
          </div>
          <div style={{ width: '1px', height: '24px', background: '#e2e8f0' }} />
          <a
            className="btn outline"
            href="https://www.youtube.com/@JustPharmacology"
            target="_blank"
            rel="noreferrer"
            style={{ padding: '8px 12px', fontSize: '12px' }}
          >
            <ExternalLink size={14} /> YouTube Channel
          </a>
        </div>
      </div>

      <div className="video-controls-bar">
        <div className="video-search-wrap">
          <SearchIcon size={18} className="video-search-icon" />
          <input
            type="text"
            className="video-search-input"
            placeholder="Search videos by title, topic, or keyword (e.g., SPIKES, Absorption, Bioavailability)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="video-filter-chips">
          <button
            className={`video-chip ${selectedCat === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCat('all')}
          >
            <Layers size={14} /> All Modules
            <span className="video-chip-badge">{categoryCounts['all'] || 0}</span>
          </button>

          {categories.map((cat) => {
            const count = categoryCounts[cat.id] || 0;
            if (count === 0) return null;
            return (
              <button
                key={cat.id}
                className={`video-chip ${selectedCat === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCat(cat.id)}
              >
                {cat.name}
                <span className="video-chip-badge">{count}</span>
              </button>
            );
          })}

          {newVideosCount > 0 && (
            <button
              className={`video-chip ${onlyNew ? 'active' : ''}`}
              onClick={() => setOnlyNew(!onlyNew)}
              style={{ marginLeft: 'auto', border: onlyNew ? '1px solid #14b8a6' : '1px dashed #14b8a6' }}
            >
              <Sparkles size={14} style={{ color: onlyNew ? 'white' : '#0f766e' }} />
              New Arrivals Only
              <span className="video-chip-badge">{newVideosCount}</span>
            </button>
          )}
        </div>
      </div>

      {filteredVideos.length === 0 ? (
        <div className="empty">
          <Tv size={36} style={{ color: '#0f766e', marginBottom: '12px' }} />
          <h3>No videos match your filter</h3>
          <p>Try clearing your search query or switching to All Modules.</p>
          <button
            className="btn primary"
            onClick={() => {
              setSelectedCat('all');
              setSearchQuery('');
              setOnlyNew(false);
            }}
            style={{ marginTop: '14px' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="video-grid-layout">
          {filteredVideos.map((vid) => (
            <div
              key={vid.id}
              className={`video-lecture-card ${vid.isNew ? 'is-new-video' : ''}`}
            >
              <div className="video-player-container">
                <VideoEmbed video={{ youtubeId: vid.youtubeId, title: vid.title }} />
              </div>
              <div className="video-content-body">
                <div className="video-tag-row">
                  <span className="video-topic-tag">{vid.topic}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {vid.isNew && <span className="pill-new-pulse">NEW ARRIVAL</span>}
                  </div>
                </div>

                <h3 className="video-title-heading">{vid.title}</h3>
                {vid.description && <p className="video-desc-text">{vid.description}</p>}

                <div className="video-footer-row">
                  <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
                    {vid.categoryName}
                  </span>
                  <Link to={`/lesson/${vid.lessonId}`} className="video-lesson-btn">
                    Lesson & Notes <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
