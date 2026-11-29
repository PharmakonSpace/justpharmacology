// After the build, write an HTML file per route with its own title, description
// and canonical link, so search engines and link previews see the right page.
import fs from 'fs';
import path from 'path';
import { allLessons } from '../src/data/pharmacology/module-registry.js';

const BASE = 'https://justpharmacology.com';
const template = fs.readFileSync('dist/index.html', 'utf-8');

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page(route, title, description) {
  const t = escapeHtml(title);
  const d = escapeHtml(description.replace(/\s+/g, ' ').trim().slice(0, 300));
  const url = `${BASE}${route}`;
  const set = (html, attr, name, value) =>
    html.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`), (_, a, b) => a + value + b);

  let html = template.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${t}</title>`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, (_, a, b) => a + url + b);
  for (const [attr, name, value] of [
    ['name', 'description', d],
    ['property', 'og:title', t],
    ['property', 'og:description', d],
    ['property', 'og:url', url],
    ['name', 'twitter:title', t],
    ['name', 'twitter:description', d],
    ['name', 'twitter:url', url],
  ]) {
    html = set(html, attr, name, value);
  }

  const dir = path.join('dist', route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const staticPages = {
  '/learn': ['Pharmacology Curriculum & Modules', 'Browse every lesson by module and topic.'],
  '/animations': ['Interactive Animations', 'Step-by-step interactive models of mechanisms and clinical frameworks.'],
  '/videos': ['Video Lectures', 'Video lessons linked to written notes.'],
  '/quiz': ['Practice Quizzes', 'Multiple-choice questions with explanations.'],
  '/revision': ['Rapid Revision Cards', 'Short cards for quick recall, filtered by module and chapter.'],
  '/about': ['About', 'About Dr. Manoj Goyal and the student-built Just Pharmacology project.'],
  '/search': ['Search', 'Search lessons and topics.'],
};

for (const [route, [title, description]] of Object.entries(staticPages)) {
  page(route, `${title} — Just Pharmacology`, description);
}
for (const lesson of allLessons) {
  page(`/lesson/${lesson.id}`, `${lesson.title} — Just Pharmacology`, lesson.description || lesson.title);
}
console.log(`Prerendered metadata for ${Object.keys(staticPages).length + allLessons.length} routes`);
