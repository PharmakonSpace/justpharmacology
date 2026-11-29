import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const Learn = lazy(() => import('./pages/Learn'));
const Lesson = lazy(() => import('./pages/Lesson'));
const Revision = lazy(() => import('./pages/Revision'));
const Animations = lazy(() => import('./pages/Animations'));
const Videos = lazy(() => import('./pages/Videos'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const Search = lazy(() => import('./pages/Search'));
const About = lazy(() => import('./pages/About'));

/** Start each new page at the top; leave Back/Forward and in-page filters alone. */
function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <ScrollToTop />
      <Header />
      <div id="content" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/lesson/:id" element={<Lesson />} />
            <Route path="/revision" element={<Revision />} />
            <Route path="/animations" element={<Animations />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/search" element={<Search />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
    </>
  );
}
