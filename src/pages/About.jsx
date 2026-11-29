import Breadcrumbs from '../components/navigation/Breadcrumbs';
import { SHOW_ATTRIBUTED_TRIBUTES, drGoyalQuotes, studentTributes } from '../data/tributes';
import { usePageSEO } from '../utils/seo';

// Defined outside the component so the page metadata is not rebuilt on every render.
export default function About() {
  usePageSEO({
    title: 'About Dr. Manoj Goyal & Just Pharmacology Educational Initiative',
    description:
      'Learn about Dr. Manoj Goyal, Associate Professor in Pharmaceutical Sciences at HNB Garhwal University, and the student tribute behind Just Pharmacology.',
    canonicalPath: '/about',
    keywords: 'Dr. Manoj Goyal, HNB Garhwal University, BIT Mesra, pharmacology professor, Just Pharmacology educator',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Dr. Manoj Goyal & Just Pharmacology',
      description:
        'Educational initiative inspired by Dr. Manoj Goyal, Associate Professor in Pharmaceutical Sciences at HNB Garhwal University.',
      mainEntity: {
        '@type': 'Person',
        name: 'Dr. Manoj Goyal',
        jobTitle: 'Associate Professor of Pharmaceutical Sciences',
        worksFor: {
          '@type': 'CollegeOrUniversity',
          name: 'Hemvati Nandan Bahuguna Garhwal University (HNBGU)',
        },
        alumniOf: 'Birla Institute of Technology (BIT Mesra)',
      },
    },
  });

  return (
    <main className="container page">
      <Breadcrumbs />
      <div className="profile profile--tribute">
        <div className="profile-badge">MG</div>
        <div>
          <div className="eyebrow">IN HONOUR OF</div>
          <h1>Dr. Manoj Goyal</h1>
          <p className="lead">
            Associate Professor · Pharmacology Educator · The mind behind the clarity of
            Just Pharmacology
          </p>
          <p>
            This website exists because of <strong>Dr. Manoj Goyal</strong> — a
            distinguished academician and educator whose teaching made pharmacology
            understandable for countless students.
          </p>
          <p>
            As Associate Professor in the Department of Pharmaceutical Sciences at{' '}
            <strong>Hemvati Nandan Bahuguna Garhwal University (HNBGU)</strong>, a Central
            University in Srinagar, Uttarakhand, he has devoted years to shaping how
            students understand drug action, mechanisms, and clinical reasoning.
          </p>

          <h2>Academic journey</h2>
          <ul>
            <li>
              <strong>Ph.D. (Pharmacy)</strong> — Birla Institute of Technology
            </li>
            <li>
              <strong>M.Pharm (Pharmacology)</strong> — Birla Institute of Technology, 2004
            </li>
            <li>
              <strong>B.Pharm</strong> — Lachoo Memorial College of Science and Technology
            </li>
            <li>
              <strong>LL.B.</strong> — Jai Narain Vyas University, 2015–2018
            </li>
          </ul>

          <h2>Teaching approach</h2>
          <ol className="pillar-list">
            <li><strong>Concept first</strong> — start with what the drug does in the body.</li>
            <li><strong>See the mechanism</strong> — use visual pathways and animations.</li>
            <li><strong>Connect clinically</strong> — link action, effect, side effect and use.</li>
            <li><strong>Revise with purpose</strong> — short cards for high-yield points.</li>
          </ol>

          {SHOW_ATTRIBUTED_TRIBUTES && (
            <>
              <h2>In his words</h2>
              {drGoyalQuotes.map((q) => <blockquote className="tribute-quote" key={q.quote}>{q.quote}</blockquote>)}
              <h2>Student reflections</h2>
              {studentTributes.map((t) => (
                <blockquote className="tribute-quote" key={t.name}>
                  {t.message}
                  <footer>— {t.name}, {t.role}</footer>
                </blockquote>
              ))}
            </>
          )}

          <div className="educator-links" style={{ marginTop: '1.25rem' }}>
            <a
              className="btn primary"
              href="https://www.youtube.com/@JustPharmacology"
              target="_blank"
              rel="noreferrer"
            >
              YouTube — Just Pharmacology
            </a>
            <a
              className="btn secondary"
              href="https://www.linkedin.com/in/manoj-goyal-327231ab/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <div className="disclaimer-box" style={{ marginTop: '2.5rem' }}>
            <h3>Disclaimer</h3>
            <p>
              This website is a student-built educational project created under the
              inspiration of Dr. Manoj Goyal. Any mistake or incorrect information is the
              sole responsibility of the student developer. Dr. Manoj Goyal is not
              responsible for the content of this platform.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
