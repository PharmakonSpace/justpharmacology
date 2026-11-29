import Breadcrumbs from '../components/navigation/Breadcrumbs';
import RapidRevisionView from '../components/revision/RapidRevisionView';
import { usePageSEO } from '../utils/seo';

export default function Revision() {
  usePageSEO({
    title: 'Rapid Pharmacology Revision Cards',
    description:
      'High-yield pharmacology revision cards and quick-review memory anchors for rapid exam recall (GPAT, USMLE, NCLEX, MBBS). Filter by module, chapter, or search keywords.',
    canonicalPath: '/revision',
    keywords: 'rapid pharmacology revision, pharmacology memory cards, high-yield drug facts, GPAT revision, pharmacology cheat sheet, module chapter filter',
  });

  return (
    <main className="container page">
      <Breadcrumbs />
      <div className="page-head">
        <div>
          <div className="eyebrow">FAST REVIEW</div>
          <h1>Rapid Revision</h1>
          <p>Compact cards for quick recall before class, exams or clinical discussions. Filter by module, chapter, or search keywords.</p>
        </div>
      </div>
      <RapidRevisionView />
    </main>
  );
}
