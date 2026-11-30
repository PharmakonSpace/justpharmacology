// Turns the plain text written in lesson files into typed blocks for ContentBlocks.jsx.
// Nothing here changes the wording: it only decides how each line should be shown.

const BULLET = /^(?:•\s*|[-*]\s+|→\s*)/;
const NUMBERED = /^(\d{1,2})[.)]\s+(.*)$/;
const TREE = /[├└│]/;
const BOLD_LINE = /^\*\*([^*]+?)\*\*\s*:?$/;
const EMOJI_LINE = /^(?:\p{Extended_Pictographic}️?\s*)+(.{3,}?):?$/u;
const QUOTE = /^[“"].*[”"]\.?$/;
const EQUATION = /^([^=:]{1,60}?)\s+=\s+(.+)$/;
const DEFINITION = /^(?:\*\*)?([A-Z][^:.?!*]{1,44}?)(?::\*\*|\*\*:|:)\s+(\S.{11,})$/;

// Words that mark a note which deserves its own box.
const CALLOUTS = [
  ['example', /^(?:for example|examples?(?: \d+)?|clinical examples?|patient example|case example|consider (?:the following|this) (?:example|case))$/i],
  ['practice', /^(?:clinical considerations?|recommended clinical approach(?:\s*[:–-].*)?|clinical approach|clinical application|application|possible clinical implications|clinical implications|in practice|practical application)$/i],
  ['key', /^(?:important(?: distinction| principle| note)?|key (?:distinction|point|principle|message|takeaway|idea)|clinical (?:takeaway|lesson|pearl|note|rule)|crucial clinical rule|final takeaway|takeaway|remember|memory rule)$/i],
  ['avoid', /^(?:avoid|instead of(?: saying| writing| asking)?|less helpful|poor example|warning|caution)$/i],
  ['prefer', /^(?:prefer|better|a (?:better|more useful) (?:alternative|question|approach|response|entry(?: could be)?)|more helpful|consider (?:saying|writing|asking))$/i],
];

const clean = (text) => text.replace(/^\*\*|\*\*$/g, '').replace(/\s*:\s*$/, '').trim();

export function calloutKind(label) {
  const value = clean(label);
  const found = CALLOUTS.find(([, pattern]) => pattern.test(value));
  return found ? found[0] : null;
}

const isCaps = (text) => /[A-Z]{4}/.test(text) && text === text.toUpperCase();

/**
 * "THE FIVE LEVELS (and more)" becomes "The five levels (and more)".
 * Text before a bracket decides; mixed-case text is left alone.
 */
export function sentenceCase(text) {
  const [lead] = text.split('(');
  if (!isCaps(lead.trim())) return text;
  return lead.toLowerCase().replace(/[a-z]/, (c) => c.toUpperCase()) + text.slice(lead.length);
}

function headingOf(line) {
  let text = null;
  const bold = line.match(BOLD_LINE);
  if (bold) text = bold[1];
  else if (EMOJI_LINE.test(line)) text = line.match(EMOJI_LINE)[1];
  else if (isCaps(line) && !/[=→├└│]/.test(line) && !BULLET.test(line)) text = line;
  if (text === null) return null;

  text = text.replace(/\s*:\s*$/, '').trim();
  const marked = text.match(/^([A-H]|\d{1,2})\.\s+(.+)$/);
  return marked
    ? { type: 'heading', marker: marked[1], text: sentenceCase(marked[2]) }
    : { type: 'heading', text: sentenceCase(text) };
}

// "Example:" on its own line.
const labelLine = (line) => line.length <= 80 && /:(\*\*)?$/.test(line) && calloutKind(line);

// "Key distinction: text on the same line".
function inlineCallout(line) {
  const match = line.match(/^(?:\*\*)?([A-Z][A-Za-z ]{2,32}?)(?::\*\*|\*\*:|:)\s+(\S.*)$/);
  if (!match) return null;
  const kind = calloutKind(match[1]);
  return kind ? { kind, title: match[1], text: match[2] } : null;
}

function arrowParts(line) {
  if (BULLET.test(line) || !line.includes('→') || line.length > 220) return null;
  const parts = line.split('→').map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 3) return parts;
  return parts.length === 2 && line.length <= 110 && !/[.?!]$/.test(line) ? parts : null;
}

// A line with no special meaning, which may be part of a wrapped paragraph.
function isPlain(line) {
  return !(
    BULLET.test(line) || NUMBERED.test(line) || TREE.test(line) || line === '↓' ||
    QUOTE.test(line) || EQUATION.test(line) || DEFINITION.test(line) ||
    headingOf(line) || labelLine(line) || inlineCallout(line) || arrowParts(line)
  );
}

function toLines(content) {
  const source = Array.isArray(content) ? content.join('\n\n') : String(content || '');
  const lines = [];
  let gap = false;
  source.split(/\r?\n/).forEach((raw) => {
    const text = raw.trim();
    if (!text) {
      gap = true;
      return;
    }
    lines.push({ text, raw, gap });
    gap = false;
  });
  return lines;
}

/** Nests "├── item" lines by how far each branch is indented. */
function parseTree(rows) {
  const branches = rows
    .map((row) => ({ column: row.search(/[├└]/), label: row.replace(/^[\s│├└─]+/, '').trim() }))
    .filter((b) => b.column >= 0 && b.label);
  const titles = rows.filter((row) => !TREE.test(row)).map((row) => row.trim());
  const root = { children: [] };
  const stack = [{ column: -1, node: root }];
  branches.forEach(({ column, label }) => {
    while (stack[stack.length - 1].column >= column) stack.pop();
    const node = { label, children: [] };
    stack[stack.length - 1].node.children.push(node);
    stack.push({ column, node });
  });
  return { type: 'tree', title: titles.join(' '), nodes: root.children };
}

function readBullets(lines, start) {
  const items = [];
  let i = start;
  while (i < lines.length) {
    const { text, gap } = lines[i];
    if (BULLET.test(text)) {
      items.push(text.replace(BULLET, ''));
    } else if (!gap && /^[a-z(]/.test(text) && !/[.:;?!]$/.test(items[items.length - 1])) {
      items[items.length - 1] += ` ${text}`; // wrapped bullet
    } else {
      break;
    }
    i += 1;
  }
  return [{ type: 'list', items }, i];
}

// The lines that belong to a note: the next list, or the next paragraph.
function readNoteBody(lines, start) {
  let i = start;
  const body = [];
  for (;;) {
    const first = lines[i];
    if (!first || headingOf(first.text) || labelLine(first.text) || TREE.test(first.text)) break;
    if (BULLET.test(first.text)) {
      const [list, next] = readBullets(lines, i);
      body.push(list);
      i = next;
      break;
    }
    if (NUMBERED.test(first.text)) {
      const [list, next] = readNumbered(lines, i);
      body.push(list);
      i = next;
      break;
    }
    let end = i + 1;
    while (lines[end] && !lines[end].gap && !headingOf(lines[end].text) && !labelLine(lines[end].text)
      && !BULLET.test(lines[end].text) && !NUMBERED.test(lines[end].text)) end += 1;
    const chunk = lines.slice(i, end);
    body.push(...parseLines(chunk));
    i = end;
    // "The patient says:" is not complete without what follows it.
    if (!/:$/.test(chunk[chunk.length - 1].text)) break;
  }
  return [body, i];
}

function readNumbered(lines, start) {
  const items = [];
  let i = start;
  let loose = false;
  while (i < lines.length) {
    const match = lines[i].text.match(NUMBERED);
    if (!match) break;
    const number = Number(match[1]);
    let end = i + 1;

    // Does the next number appear further on? Everything in between belongs to this item.
    let following = -1;
    for (let k = i + 1; k < lines.length && k <= i + 14; k += 1) {
      if (headingOf(lines[k].text)) break;
      const other = lines[k].text.match(NUMBERED);
      if (other && Number(other[1]) === number + 1) {
        following = k;
        break;
      }
    }

    let children = [];
    if (following > -1) {
      end = following;
      if (end > i + 1 && lines[i + 1].gap) loose = true;
      children = parseLines(lines.slice(i + 1, end));
    } else {
      while (lines[end] && !lines[end].gap && !NUMBERED.test(lines[end].text) && !headingOf(lines[end].text)) end += 1;
      if (end > i + 1) children = parseLines(lines.slice(i + 1, end));
      else if (loose) [children, end] = readNoteBody(lines, end);
    }

    const title = children.length ? match[2].replace(/:$/, '') : match[2];
    items.push({ number, text: title, children });
    i = end;
    if (following === -1) break;
  }
  return [{ type: 'ordered', items }, i];
}

function parseLines(lines) {
  const blocks = [];
  let i = 0;
  const collect = (test) => {
    const found = [];
    while (lines[i] && test(lines[i].text)) found.push(lines[i++].text);
    return found;
  };

  while (i < lines.length) {
    const { text } = lines[i];
    const next = lines[i + 1]?.text;

    if (TREE.test(text) || (next && /^[├└│]/.test(next))) {
      const rows = [lines[i++].raw];
      while (lines[i] && TREE.test(lines[i].text)) rows.push(lines[i++].raw);
      blocks.push(parseTree(rows));
      continue;
    }

    if (next === '↓') {
      const steps = [text];
      i += 1;
      while (lines[i]?.text === '↓' && lines[i + 1]) {
        steps.push(lines[i + 1].text);
        i += 2;
      }
      blocks.push({ type: 'flow', steps });
      continue;
    }

    const heading = headingOf(text);
    if (heading) {
      i += 1;
      // "**CLINICAL TAKEAWAY: Never ...**" is a note, not a title.
      const stated = !heading.marker && inlineCallout(heading.text);
      if (stated) {
        blocks.push({ type: 'note', kind: stated.kind, title: sentenceCase(stated.title), body: [{ type: 'paragraph', text: stated.text }] });
        continue;
      }
      const kind = !heading.marker && calloutKind(heading.text);
      if (kind) {
        const [body, end] = readNoteBody(lines, i);
        if (body.length) {
          blocks.push({ type: 'note', kind, title: heading.text, body });
          i = end;
          continue;
        }
      }
      blocks.push(heading);
      continue;
    }

    if (NUMBERED.test(text)) {
      const [list, end] = readNumbered(lines, i);
      blocks.push(list);
      i = end;
      continue;
    }

    if (BULLET.test(text)) {
      const [list, end] = readBullets(lines, i);
      blocks.push(list);
      i = end;
      continue;
    }

    const kind = labelLine(text);
    if (kind) {
      const [body, end] = readNoteBody(lines, i + 1);
      if (body.length) blocks.push({ type: 'note', kind, title: clean(text), body });
      else blocks.push({ type: 'paragraph', text });
      i = end;
      continue;
    }

    const note = inlineCallout(text);
    if (note) {
      i += 1;
      const rest = [note.text];
      while (lines[i] && !lines[i].gap && isPlain(lines[i].text)) rest.push(lines[i++].text);
      blocks.push({ type: 'note', kind: note.kind, title: note.title, body: [{ type: 'paragraph', text: rest.join(' ') }] });
      continue;
    }

    if (EQUATION.test(text)) {
      const rows = collect((t) => EQUATION.test(t) && !BULLET.test(t));
      const pairs = rows.map((row) => row.match(EQUATION).slice(1, 3));
      if (rows.every(isCaps)) blocks.push({ type: 'rule', pairs: pairs.map((p) => p.map(sentenceCase)) });
      else blocks.push({ type: 'equation', pairs });
      continue;
    }

    if (arrowParts(text)) {
      const rows = collect((t) => arrowParts(t));
      blocks.push({ type: 'chain', rows: rows.map(arrowParts) });
      continue;
    }

    if (QUOTE.test(text)) {
      blocks.push({ type: 'quote', lines: collect((t) => QUOTE.test(t)) });
      continue;
    }

    if (DEFINITION.test(text) && !inlineCallout(text)) {
      const rows = collect((t) => DEFINITION.test(t) && !inlineCallout(t) && !BULLET.test(t));
      const items = rows.map((row) => {
        const [, term, detail] = row.match(DEFINITION);
        return { term, detail };
      });
      blocks.push({ type: 'definitions', items });
      continue;
    }

    const words = [lines[i++].text];
    while (lines[i] && !lines[i].gap && isPlain(lines[i].text) && lines[i + 1]?.text !== '↓') words.push(lines[i++].text);
    blocks.push({ type: 'paragraph', text: words.join(' ') });
  }

  return blocks;
}

export default function parseContent(content) {
  return parseLines(toLines(content));
}
