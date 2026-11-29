import { useMemo, useState } from 'react';
import { Layers, Shuffle as ShuffleIcon, Sparkles } from 'lucide-react';
import Breadcrumbs from '../components/navigation/Breadcrumbs';
import Quiz from '../components/quiz/Quiz';
import { lessons } from '../data/lessons';
import { categories } from '../data/categories';
import { isLessonNew } from '../utils/contentUtils';
import { shuffle } from '../utils/format';
import { usePageSEO } from '../utils/seo';

const safeArray = (v) => (Array.isArray(v) ? v : []);

export default function QuizPage() {
  usePageSEO({
    title: 'Pharmacology Practice Quizzes & MCQs',
    description:
      'Self-assessment multiple-choice quizzes across General Pharmacology and Healthcare Psychology with instant rationale explanations.',
    canonicalPath: '/quiz',
    keywords: 'pharmacology quiz, pharmacology MCQs, GPAT practice questions, pharmacology self-assessment, clinical pharmacology test',
  });

  const [selectedFilter, setSelectedFilter] = useState('all');
  // Start with a short set; the full question bank is one click away.
  const [randomMode, setRandomMode] = useState(true);
  const [quizSessionKey, setQuizSessionKey] = useState(0);

  // Aggregate all quiz questions across all lessons
  const allAggregatedQuestions = useMemo(() => {
    const items = [];
    lessons.forEach((lesson) => {
      const qArray = safeArray(lesson.quiz);
      const catObj = categories.find((c) => c.id === lesson.categoryId || (c.id === 'general' && lesson.categoryId === 'general_pharmacology'));
      qArray.forEach((q, idx) => {
        items.push({
          ...q,
          uniqueKey: `${lesson.id}-q-${idx}`,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          topic: lesson.topic || 'Pharmacology',
          categoryId: lesson.categoryId,
          categoryName: catObj ? catObj.name : lesson.categoryId,
          level: lesson.level || 'Intermediate',
          isNew: isLessonNew(lesson),
        });
      });
    });
    return items;
  }, []);

  // Distinct topics and categories for filter options
  const filterOptions = useMemo(() => {
    const topicMap = new Map();
    allAggregatedQuestions.forEach((q) => {
      if (!topicMap.has(q.topic)) {
        topicMap.set(q.topic, {
          topic: q.topic,
          categoryId: q.categoryId,
          categoryName: q.categoryName,
          count: 0,
        });
      }
      topicMap.get(q.topic).count++;
    });
    return Array.from(topicMap.values());
  }, [allAggregatedQuestions]);

  const newQuestionsCount = useMemo(
    () => allAggregatedQuestions.filter((q) => q.isNew).length,
    [allAggregatedQuestions]
  );

  // Active question set based on filter / mode
  const activeQuestions = useMemo(() => {
    let list = [...allAggregatedQuestions];

    if (selectedFilter === 'new') {
      list = list.filter((q) => q.isNew);
    } else if (selectedFilter !== 'all') {
      list = list.filter(
        (q) =>
          q.topic === selectedFilter ||
          q.categoryId === selectedFilter ||
          (selectedFilter === 'general' && q.categoryId === 'general_pharmacology') ||
          (selectedFilter === 'general_pharmacology' && q.categoryId === 'general')
      );
    }

    if (randomMode) {
      return shuffle(list).slice(0, 10);
    }

    return list;
  }, [allAggregatedQuestions, selectedFilter, randomMode, quizSessionKey]);

  const handleRestartSession = () => {
    setQuizSessionKey((prev) => prev + 1);
  };

  return (
    <main className="container page">
      <Breadcrumbs />
      <div className="video-hub-header">
        <div className="page-head" style={{ marginBottom: 0 }}>
          <div className="eyebrow">CENTRALIZED ASSESSMENT</div>
          <h1>Pharmacology Quiz Center</h1>
          <p>
            Test your understanding across all topics and modules in one place. Practice comprehensive
            curriculum exams, filter by specific topics, or test new arrivals.
          </p>
        </div>

        <div className="video-stats-banner">
          <div className="video-stat-item">
            <strong>{allAggregatedQuestions.length}</strong>
            <span>Total Questions</span>
          </div>
          <div style={{ width: '1px', height: '24px', background: '#e2e8f0' }} />
          <div className="video-stat-item">
            <strong>{filterOptions.length}</strong>
            <span>Active Topics</span>
          </div>
          <div style={{ width: '1px', height: '24px', background: '#e2e8f0' }} />
          <div className="video-stat-item">
            <strong>{newQuestionsCount}</strong>
            <span>New Arrivals</span>
          </div>
        </div>
      </div>

      <div className="video-controls-bar" style={{ marginBottom: '24px' }}>
        <div className="video-filter-chips">
          <button
            className={`video-chip ${randomMode ? 'active' : ''}`}
            onClick={() => {
              setSelectedFilter('all');
              setRandomMode(true);
              handleRestartSession();
            }}
          >
            <ShuffleIcon size={14} /> 10-Question Quick Quiz
          </button>

          <button
            className={`video-chip ${selectedFilter === 'all' && !randomMode ? 'active' : ''}`}
            onClick={() => {
              setSelectedFilter('all');
              setRandomMode(false);
              handleRestartSession();
            }}
          >
            <Layers size={14} /> Full Curriculum Exam
            <span className="video-chip-badge">{allAggregatedQuestions.length}</span>
          </button>

          {newQuestionsCount > 0 && (
            <button
              className={`video-chip ${selectedFilter === 'new' ? 'active' : ''}`}
              onClick={() => {
                setSelectedFilter('new');
                setRandomMode(false);
                handleRestartSession();
              }}
              style={{ border: selectedFilter === 'new' ? '1px solid #14b8a6' : '1px dashed #14b8a6' }}
            >
              <Sparkles size={14} style={{ color: selectedFilter === 'new' ? 'white' : '#0f766e' }} />
              New Topic Questions
              <span className="video-chip-badge">{newQuestionsCount}</span>
            </button>
          )}

          {filterOptions.map((opt) => (
            <button
              key={opt.topic}
              className={`video-chip ${selectedFilter === opt.topic ? 'active' : ''}`}
              onClick={() => {
                setSelectedFilter(opt.topic);
                setRandomMode(false);
                handleRestartSession();
              }}
            >
              {opt.topic}
              <span className="video-chip-badge">{opt.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '16px' }}>
        <Quiz
          key={`${selectedFilter}-${randomMode ? 'random' : 'all'}-${quizSessionKey}`}
          questions={activeQuestions}
          onResetCategory={() => {
            setSelectedFilter('all');
            setRandomMode(true);
            handleRestartSession();
          }}
        />
      </div>
    </main>
  );
}
