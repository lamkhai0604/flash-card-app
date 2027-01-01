# Phrase Cards

A small study app for spoken English: IELTS speaking practice with recording, a daily study
plan, and flashcards for interview and IELTS phrases. Each card shows a situation on the front
and the phrase to say on the back, with the reusable part highlighted.

## Sections

- **Today:** a three-hour daily plan (speaking, listening and reading, writing). Tick each block
  when it is done; any practice counts toward the streak.
- **Speak:** IELTS-style speaking practice with original prompts. Part 1 short questions, Part 2
  cue cards with a 1-minute preparation timer, a notes box and a 2-minute talk that stops by
  itself, and Part 3 discussion questions. Record an answer, listen back and try again. Where the
  browser supports speech recognition (Chrome, Safari), the app shows a transcript, words per
  minute and filler words such as "um" and "you know". Recordings stay in memory on the device
  and are never uploaded.
- **Cards:** flashcard decks with spaced repetition.

The microphone needs HTTPS (or localhost) and the browser's permission. Where recording is not
available, the timer still works.

## Card features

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
npm test         # unit tests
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
| IELTS speaking phrases | 12 | Opinions, reasons, examples, contrast, Part 2 structure, wrapping up |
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
  components/   Today, Speak, SpeakSession, Home, Study, Browse, TabBar, Phrase, SpeakButton
  data/         card types, decks, ielts.ts (speaking prompts)
  lib/          srs.ts (scheduler), storage.ts (localStorage, streak, plan), speech.ts (text to speech),
                recorder.ts (microphone and transcript), fluency.ts (words per minute, fillers)
  styles.css    design tokens and layout
```

## Tech

React 19, TypeScript, Vite, Vitest.
