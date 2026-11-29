import { Link } from 'react-router-dom';
import { usePageSEO } from '../utils/seo';

export default function NotFound() {
  usePageSEO({ title: 'Page Not Found', noindex: true });
  return (
    <main className="container page">
      <div className="empty">
        <h1>Page not found</h1>
        <p>The address may be mistyped, or the page may have moved.</p>
        <div className="actions" style={{ justifyContent: 'center' }}>
          <Link className="btn primary" to="/learn">Browse lessons</Link>
          <Link className="btn secondary" to="/">Go home</Link>
        </div>
      </div>
    </main>
  );
}
