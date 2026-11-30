import { useMemo } from 'react';
import { ArrowDown, ArrowRight, Check, Lightbulb, MessageCircle, Stethoscope, X } from 'lucide-react';
import parseContent from '../../utils/parseContent';

const NOTE_ICONS = { example: MessageCircle, practice: Stethoscope, key: Lightbulb, avoid: X, prefer: Check };

/** Shows **bold** words inside a line of lesson text. */
export function Inline({ text }) {
  return String(text)
    .split(/(\*\*[\s\S]+?\*\*)/g)
    .map((part, i) => (part.length > 4 && part.startsWith('**') && part.endsWith('**')
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part.replaceAll('**', '')));
}

// "Openness: curiosity..." gets its lead-in picked out.
function LeadIn({ text }) {
  const match = text.match(/^([^:*.?!“"]{2,44}):\s+(\S.*)$/);
  if (!match) return <Inline text={text} />;
  return (
    <>
      <strong>{match[1]}:</strong> <Inline text={match[2]} />
    </>
  );
}

function List({ items }) {
  // Several very short entries read better side by side.
  const compact = items.length >= 4 && items.every((item) => item.replaceAll('**', '').length <= 34 && !item.includes(':'));
  return (
    <ul className={compact ? 'lx-list is-compact' : 'lx-list'}>
      {items.map((item, i) => <li key={i}><LeadIn text={item} /></li>)}
    </ul>
  );
}

function Tree({ nodes }) {
  return (
    <ul>
      {nodes.map((node, i) => (
        <li key={i}>
          <span className={node.children.length ? 'lx-tree-branch' : 'lx-tree-leaf'}>{node.label}</span>
          {node.children.length > 0 && <Tree nodes={node.children} />}
        </li>
      ))}
    </ul>
  );
}

function Block({ block }) {
  switch (block.type) {
    case 'paragraph':
      return <p className={block.text.endsWith(':') ? 'lx-intro' : undefined}><Inline text={block.text} /></p>;

    case 'heading':
      return (
        <h3 className="lx-subhead">
          {block.marker && <span className="lx-marker">{block.marker}</span>}
          <span><Inline text={block.text} /></span>
        </h3>
      );

    case 'list':
      return <List items={block.items} />;

    case 'ordered':
      return (
        <ol className="lx-ordered">
          {block.items.map((item) => (
            <li key={item.number}>
              <span className="lx-ordered-num" aria-hidden="true">{item.number}</span>
              <div>
                <div className={item.children.length ? 'lx-ordered-title' : undefined}><LeadIn text={item.text} /></div>
                {item.children.length > 0 && <Blocks blocks={item.children} />}
              </div>
            </li>
          ))}
        </ol>
      );

    case 'note': {
      const Icon = NOTE_ICONS[block.kind];
      return (
        <div className={`lx-note is-${block.kind}`}>
          <p className="lx-note-title"><Icon size={17} aria-hidden="true" /> {block.title}</p>
          <Blocks blocks={block.body} />
        </div>
      );
    }

    case 'quote':
      return (
        <div className="lx-quotes">
          {block.lines.map((line, i) => <blockquote key={i}><Inline text={line} /></blockquote>)}
        </div>
      );

    case 'definitions':
      return (
        <dl className="lx-definitions">
          {block.items.map((item, i) => (
            <div key={i}>
              <dt>{item.term}</dt>
              <dd><Inline text={item.detail} /></dd>
            </div>
          ))}
        </dl>
      );

    case 'equation':
      return (
        <ul className="lx-equations">
          {block.pairs.map(([left, right], i) => (
            <li key={i}>
              <strong><Inline text={left} /></strong>
              <span aria-label="equals">=</span>
              <span><Inline text={right} /></span>
            </li>
          ))}
        </ul>
      );

    case 'rule':
      return (
        <div className="lx-rule">
          {block.pairs.map(([left, right], i) => (
            <p key={i}><strong>{left}</strong> <span aria-label="equals">=</span> {right}</p>
          ))}
        </div>
      );

    case 'chain':
      return (
        <div className="lx-chains">
          {block.rows.map((parts, r) => (
            <ol className="lx-chain" key={r}>
              {parts.map((part, i) => (
                <li key={i}>
                  <span><Inline text={part} /></span>
                  {i < parts.length - 1 && <ArrowRight size={15} aria-hidden="true" />}
                </li>
              ))}
            </ol>
          ))}
        </div>
      );

    case 'flow':
      return (
        <ol className="lx-flow">
          {block.steps.map((step, i) => (
            <li key={i}>
              <span><Inline text={step} /></span>
              {i < block.steps.length - 1 && <ArrowDown size={16} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      );

    case 'tree':
      return (
        <div className="lx-tree">
          {block.title && <p className="lx-tree-title">{block.title}</p>}
          <Tree nodes={block.nodes} />
        </div>
      );

    default:
      return null;
  }
}

function Blocks({ blocks }) {
  return blocks.map((block, i) => <Block key={i} block={block} />);
}

export default function ContentBlocks({ content }) {
  const blocks = useMemo(() => parseContent(content), [content]);
  return <div className="lx-prose"><Blocks blocks={blocks} /></div>;
}
