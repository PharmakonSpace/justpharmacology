import { useState } from 'react';
import { Check, Eye, EyeOff, RotateCw } from 'lucide-react';
import { Inline } from './ContentBlocks';
import { frameworkName, safeArray } from '../../utils/lessonParts';

const asText = (item) => (typeof item === 'string' ? item : item?.text || item?.label || '');

function Cards({ cards }) {
  const [shown, setShown] = useState(() => new Set());
  const allShown = shown.size === cards.length;
  const flip = (i) =>
    setShown((current) => {
      const next = new Set(current);
      if (!next.delete(i)) next.add(i);
      return next;
    });

  return (
    <>
      <div className="lx-block-head">
        <h2>Flashcards</h2>
        <button type="button" className="lx-button" onClick={() => setShown(allShown ? new Set() : new Set(cards.map((_, i) => i)))}>
          {allShown ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
          {allShown ? 'Hide all answers' : 'Show all answers'}
        </button>
      </div>
      <ul className="lx-cards">
        {cards.map((card, i) => (
          <li key={i}>
            <button type="button" aria-expanded={shown.has(i)} onClick={() => flip(i)}>
              <span className="lx-card-term">{card.term}</span>
              {shown.has(i)
                ? <span className="lx-card-answer">{card.definition || card.meaning}</span>
                : <span className="lx-card-prompt"><RotateCw size={14} aria-hidden="true" /> Show answer</span>}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function Framework({ framework }) {
  const { name, subtitle } = frameworkName(framework.name || framework.title);
  const items = safeArray(framework.items).length
    ? framework.items.map((item) => ({ key: item.init || item.title || '', text: item.label || item.description || '' }))
    : safeArray(framework.points).map((point) => {
        const match = String(point).match(/^([^:]{1,40}):\s*(.+)$/);
        return match ? { key: match[1], text: match[2] } : { key: '', text: point };
      });
  // Single letters spell an acronym, so they sit in a column of their own.
  const acronym = items.every((item) => String(item.key).length <= 3);
  const description = subtitle || framework.context || framework.description;

  return (
    <article className="lx-framework">
      <h3>{name}</h3>
      {description && <p className="lx-framework-about">{description}</p>}
      <dl className={acronym ? 'is-acronym' : undefined}>
        {items.map((item, i) => (
          <div key={i}>
            <dt>{item.key}</dt>
            <dd><Inline text={item.text} /></dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function Plain({ id, title, items }) {
  return (
    <section id={id} className="lx-block">
      <h2>{title}</h2>
      <ul className="lx-list">
        {items.map((item, i) => <li key={i}><Inline text={asText(item)} /></li>)}
      </ul>
    </section>
  );
}

export default function RevisePanel({ lesson }) {
  const rapid = safeArray(lesson.rapid);
  const cards = rapid.filter((item) => item?.term);
  const lines = rapid.filter((item) => typeof item === 'string');
  const scorecard = lesson.selfAssessmentScorecard;

  return (
    <>
      {safeArray(lesson.keyPoints).length > 0 && (
        <section id="sec-key-points" className="lx-block">
          <h2>Key points</h2>
          <ul className="lx-keypoints">
            {lesson.keyPoints.map((point, i) => (
              <li key={i}><Check size={18} aria-hidden="true" /> <span><Inline text={asText(point)} /></span></li>
            ))}
          </ul>
        </section>
      )}

      {rapid.length > 0 && (
        <section id="sec-rapid" className="lx-block">
          {cards.length > 0 && <Cards cards={cards} />}
          {lines.length > 0 && (
            <>
              <h2>Remember these</h2>
              <ul className="lx-memory">
                {lines.map((line, i) => <li key={i}><Inline text={line} /></li>)}
              </ul>
            </>
          )}
        </section>
      )}

      {safeArray(lesson.frameworks).length > 0 && (
        <section id="sec-frameworks" className="lx-block">
          <h2>Frameworks at a glance</h2>
          <div className="lx-frameworks">
            {lesson.frameworks.map((framework, i) => <Framework key={i} framework={framework} />)}
          </div>
        </section>
      )}

      {safeArray(lesson.clinicalPearls).length > 0 && <Plain id="sec-pearls" title="Clinical pearls" items={lesson.clinicalPearls} />}
      {safeArray(lesson.mnemonics).length > 0 && <Plain id="sec-mnemonics" title="Mnemonics" items={lesson.mnemonics} />}

      {safeArray(lesson.drugs).length > 0 && (
        <section id="sec-drugs" className="lx-block">
          <h2>Drugs and drug classes</h2>
          <div className="lx-frameworks">
            {lesson.drugs.map((drug, i) => (
              <article className="lx-framework" key={drug.name || i}>
                <h3>{drug.name}</h3>
                <p className="lx-framework-about">{drug.className || drug.class}</p>
                <p>{drug.mechanism}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {scorecard && (
        <section id="sec-scorecard" className="lx-block">
          <h2>Check your own practice</h2>
          <p><strong>Scoring scale:</strong> {scorecard.scale}</p>
          <ol className="lx-scorecard">
            {safeArray(scorecard.criteria).map((criterion, i) => <li key={i}>{criterion}</li>)}
          </ol>
        </section>
      )}
    </>
  );
}
