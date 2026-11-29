import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <strong>Just Pharmacology</strong>
          <p>Understand Pharmacology. Don&apos;t Just Memorize It.</p>
          <p>A student-built educational project inspired by Dr. Manoj Goyal.</p>
        </div>
        <nav aria-label="Study">
          <strong>Study</strong>
          <Link to="/learn">Lessons</Link>
          <Link to="/animations">Animations</Link>
          <Link to="/videos">Videos</Link>
          <Link to="/revision">Rapid Revision</Link>
          <Link to="/quiz">Quiz</Link>
        </nav>
        <nav aria-label="Site">
          <strong>Site</strong>
          <Link to="/about">About &amp; disclaimer</Link>
          <Link to="/search">Search</Link>
          <a href="https://www.youtube.com/@JustPharmacology" target="_blank" rel="noreferrer">YouTube ↗</a>
          <a href="https://www.linkedin.com/in/manoj-goyal-327231ab/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </nav>
      </div>
      <p className="container footer-note">
        For education only. Not medical advice. Check facts against standard pharmacology references.
      </p>
    </footer>
  );
}
