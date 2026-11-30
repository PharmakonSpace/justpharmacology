# Just Pharmacology

A modern interactive pharmacology learning platform inspired by the teaching of **Dr. Manoj Goyal**, designed around simple explanations, animation-based learning, short videos, rapid revision and quizzes.

## What is included

- React + Vite application
- Scalable category → topic → lesson architecture
- Lesson data separated from UI
- Interactive Drug → Receptor → Response animation
- Interactive ADME animation
- Agonist vs Antagonist animation
- Rapid revision cards
- MCQ quiz engine
- Search
- Lesson completion using localStorage
- Responsive mobile/desktop UI
- YouTube integration point
- About page for Dr. Manoj Goyal

## Project structure

```text
src/
├── components/
│   ├── animations/
│   ├── lessons/
│   ├── quiz/
│   └── layout/
├── data/
│   ├── categories.js
│   └── lessons.js
├── pages/                 # one file per page
├── utils/
└── App.jsx
```

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Add a new lesson

Open `src/data/lessons.js` and add another lesson object using the same structure. The existing lesson page automatically renders it.

Example:

```js
{
  id: 'new-lesson',
  categoryId: 'general',
  topic: 'New Topic',
  title: 'New Pharmacology Lesson',
  level: 'Beginner',
  time: 10,
  description: 'Short description',
  objectives: ['Objective 1'],
  sections: [{ heading: 'Concept', content: 'Explanation...' }],
  keyPoints: ['Key point'],
  rapid: ['Rapid revision point'],
  animation: 'drug-receptor',
  quiz: []
}
```

## Add a video

Add a future `video` object to the lesson, for example:

```js
video: {
  youtubeId: 'REAL_YOUTUBE_ID',
  title: 'Drug Absorption Explained'
}
```

Never invent video IDs.

## Future roadmap

- 100+ lessons
- hundreds of topics/subtopics
- large drug database
- more mechanism animations
- lesson-specific YouTube videos
- larger MCQ bank
- user accounts
- cloud progress
- CMS/admin content editor
- Supabase backend
- analytics

## Editing notes

- Pages are in `src/pages/`; extra layout styles are in `src/styles/improvements.css`.
- Lesson page design is in `src/styles/lesson.css` and `src/components/lessons/`.
- `npm run build` creates the sitemap, builds the site and writes per-page sharing metadata (`scripts/prerender.js`).
- Quiz answer positions are shuffled automatically.
- Attributed quotes and student messages are hidden. See `src/data/tributes.js`.

## Writing lesson text

Write section `content` as plain text. The lesson page lays it out automatically:

| You write | It appears as |
| --- | --- |
| `**A. Type A Behaviour Pattern**` on its own line | A subheading with a letter badge |
| `- item` or `• item` | A bullet list |
| `1. item` (lines under it belong to it) | Numbered points |
| `Example:`, `Clinical consideration:`, `Key point:`, `Avoid:`, `Prefer:` on their own line | A labelled note around what follows |
| `Pharmacon = drug` | A term and its meaning |
| `Drug → Receptor → Response` | A left-to-right chain |
| Lines separated by `↓` | A top-to-bottom pathway |
| A line in quotation marks | A spoken example |
| `├──` and `└──` lines | A classification tree |

Leave a blank line between paragraphs. The rules are in `src/utils/parseContent.js`.

## Educational note

This is an educational platform. Content should be reviewed against authoritative pharmacology references before publication and should not be used as individualized medical advice.


## Scalable Content Architecture

The project separates pharmacology content from the React UI. Module 1 is stored under `src/data/pharmacology/general/` and is grouped by topic. `src/data/lessons.js` acts as the compatibility registry consumed by the existing lesson engine.

To add future modules, create another module folder under `src/data/pharmacology/`, add its topic files and export them through the module registry. The lesson UI should not need to be rewritten.

## Scalable content architecture

Lessons are stored under `src/data/pharmacology/<module>/`. The React lesson engine renders structured content, animations, videos, drug cards, rapid revision and quizzes without requiring a separate page per lesson.

See `CONTENT_GUIDE.md` for the non-coder content workflow.
