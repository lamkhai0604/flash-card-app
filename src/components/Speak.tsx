import { useState } from 'react'
import { cueCards, partOne, PART_SECONDS, type SpeakingPart } from '../data/ielts'

export type SpeakChoice = { part: 1; setId: string } | { part: 2 | 3; cardId: string }

interface Props {
  onStart: (choice: SpeakChoice) => void
}

const parts: { id: SpeakingPart; title: string; blurb: string }[] = [
  { id: 1, title: 'Part 1', blurb: 'Short questions about you' },
  { id: 2, title: 'Part 2', blurb: 'Long turn with a cue card' },
  { id: 3, title: 'Part 3', blurb: 'Discussion and opinions' },
]

export function Speak({ onStart }: Props) {
  const [part, setPart] = useState<SpeakingPart>(2)

  return (
    <main className="page page-tabbed">
      <header className="hero hero-compact">
        <div>
          <p className="eyebrow">IELTS speaking</p>
          <h1>Speak, listen back, speak again.</h1>
        </div>
      </header>

      <div className="segmented" role="tablist" aria-label="Speaking part">
        {parts.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={part === p.id}
            className={part === p.id ? 'seg is-active' : 'seg'}
            onClick={() => setPart(p.id)}
          >
            <strong>{p.title}</strong>
            <span>{p.blurb}</span>
          </button>
        ))}
      </div>
      <p className="muted small part-note">{PART_SECONDS[part].label}. Recordings stay on this device.</p>

      <ul className="topic-list">
        {part === 1
          ? partOne.map((s) => (
              <li key={s.id}>
                <button type="button" className="topic" onClick={() => onStart({ part: 1, setId: s.id })}>
                  <span className="topic-title">{s.topic}</span>
                  <span className="muted small">{s.questions.length} questions</span>
                </button>
              </li>
            ))
          : cueCards.map((c) => (
              <li key={c.id}>
                <button type="button" className="topic" onClick={() => onStart({ part, cardId: c.id })}>
                  <span className="pill">{c.topic}</span>
                  <span className="topic-title">{part === 2 ? c.task : c.discussion[0]}</span>
                  <span className="muted small">{part === 2 ? '1 min prep, 2 min talk' : `${c.discussion.length} questions`}</span>
                </button>
              </li>
            ))}
      </ul>
    </main>
  )
}
