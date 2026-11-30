import { ArrowRight, Check, ChevronDown, Lightbulb } from 'lucide-react';
import ContentBlocks, { Inline } from './ContentBlocks';

function Steps({ steps }) {
  return (
    <ol className="lx-steps">
      {steps.map((step, i) => (
        <li key={i}>
          <span className="lx-step-marker" aria-hidden="true">{step.marker}</span>
          <div>
            <h3>{step.title}</h3>
            {step.description && <p><Inline text={step.description} /></p>}
            {step.detail && <p><Inline text={step.detail} /></p>}
            {step.purpose && <p><strong>Why it matters:</strong> {step.purpose}</p>}
            {step.tip && (
              <p className="lx-step-tip"><Lightbulb size={16} aria-hidden="true" /> <span>{step.tip}</span></p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

// On phones each row becomes its own block, labelled with the column names.
function Tables({ tables }) {
  return tables.map((table, t) => (
    <div className="lx-table-wrap" key={t}>
      <table className="lx-table">
        {table.title && <caption>{table.title}</caption>}
        {table.headers && (
          <thead>
            <tr>{table.headers.map((header, i) => <th key={i} scope="col">{header}</th>)}</tr>
          </thead>
        )}
        <tbody>
          {(table.rows || []).map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => <td key={c} data-label={table.headers?.[c]}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ));
}

function ChapterBody({ chapter }) {
  if (chapter.kind === 'steps') return <Steps steps={chapter.steps} />;
  if (chapter.kind === 'tables') return <Tables tables={chapter.tables} />;
  return <ContentBlocks content={chapter.content} />;
}

export default function Chapters({ chapters, open, read, onToggle, onToggleRead, onFinish, lastLabel }) {
  return (
    <div className="lx-chapters">
      {chapters.map((chapter, i) => {
        const isOpen = open.has(chapter.id);
        const isRead = read.has(chapter.id);
        const next = chapters[i + 1];
        return (
          <section
            key={chapter.id}
            id={chapter.id}
            className={`lx-chapter${isOpen ? ' is-open' : ''}${isRead ? ' is-read' : ''}`}
          >
            <h2>
              <button type="button" aria-expanded={isOpen} aria-controls={`${chapter.id}-body`} onClick={() => onToggle(chapter.id)}>
                <span className="lx-chapter-num">
                  {isRead ? <Check size={18} aria-label="Read" /> : i + 1}
                </span>
                <span className="lx-chapter-title">{chapter.title}</span>
                <ChevronDown size={20} className="lx-chevron" aria-hidden="true" />
              </button>
            </h2>
            <div id={`${chapter.id}-body`} className="lx-chapter-body" hidden={!isOpen}>
              <ChapterBody chapter={chapter} />
              <div className="lx-chapter-end">
                <button type="button" className="lx-button" aria-pressed={isRead} onClick={() => onToggleRead(chapter.id)}>
                  <Check size={16} aria-hidden="true" /> {isRead ? 'Read' : 'Mark as read'}
                </button>
                <button type="button" className="lx-button is-solid" onClick={() => onFinish(chapter.id)}>
                  {next ? 'Next chapter' : lastLabel} <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
