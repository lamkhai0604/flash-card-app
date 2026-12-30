# Phrase Cards

A small flashcard app for practising spoken English phrases, built for interview preparation.
Each card shows a situation on the front and the phrase to say on the back, with the reusable
part of the phrase highlighted so it can be adapted to different answers.

## Features

- **Study sessions** with a Leitner-box schedule: "Again" brings a card back in ten minutes,
  "Got it" moves it to a longer interval (1, 3, 7, 14, then 30 days).
- **Highlighted chunks**: wrap the reusable part of a phrase in `**double asterisks**`.
- **Listen** button that reads the phrase or example aloud with the browser's English voice.
- **Progress saved locally** in the browser (no account, no server), with a daily streak.
- **Browse view** listing every phrase with its status (New, Learning, Learned).
- Mobile-first layout, keyboard shortcuts on desktop (Space to flip, 1 = Again, 2 = Got it).

## Getting started

```bash
npm install
npm run dev      # local dev server
npm test         # unit tests (scheduler and streak)
npm run build    # production build in dist/
```

The build uses relative asset paths, so `dist/` can be served from GitHub Pages or any static host.

## Decks

| Deck | Cards | What it covers |
| --- | --- | --- |
| Project story frames | 8 | Reusable openings for any project question |
| AlgoQuest | 6 | Pitch, hardest part, stack, a key decision, next steps |
| Valorspire | 6 | Pitch, the deterministic simulator, server-run battles, teamwork |
| Finding House | 6 | Pitch, AI search, role checks, deployment, next steps |
| Interview helpers | 7 | Asking to repeat, buying time, clarifying, closing an answer |

## Adding cards

Decks live in `src/data/decks.ts`. Each card follows the `Card` type in `src/data/types.ts`:

```ts
{
  id: 'si-hardest',                       // stable id; progress is stored by id
  prompt: 'Kể phần khó nhất và cách mình giải quyết',
  phrase: '**The hardest part was…** grading free-text answers, **so I…** used AI to check them.',
  example: 'Optional full sentence.',
  tip: 'Optional short tip.',
}
```

Keep ids unchanged once a card is in use; renaming an id resets that card's progress.
`src/data/decks.test.ts` checks that ids are unique and that every highlighted chunk is closed.

## Project structure

```
src/
  components/   Home, Study, Browse, Phrase, SpeakButton
  data/         card types and decks
  lib/          srs.ts (scheduler), storage.ts (localStorage, streak), speech.ts
  styles.css    design tokens and layout
```

## Tech

React 19, TypeScript, Vite, Vitest.
