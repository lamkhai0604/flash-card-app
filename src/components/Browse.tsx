import type { Deck } from '../data/types'
import { isLearned, type CardProgress } from '../lib/srs'
import { Phrase } from './Phrase'
import { SpeakButton } from './SpeakButton'

interface Props {
  deck: Deck
  progress: Record<string, CardProgress>
  onExit: () => void
}

export function Browse({ deck, progress, onExit }: Props) {
  return (
    <main className="page" style={{ '--accent': deck.color } as React.CSSProperties}>
      <div className="study-bar">
        <button type="button" className="btn-icon" onClick={onExit} aria-label="Back to decks">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h2 className="browse-title">
          {deck.title}
        </h2>
      </div>
      <ul className="browse-list">
        {deck.cards.map((c) => {
          const p = progress[c.id]
          const status = !p ? 'New' : isLearned(p) ? 'Learned' : 'Learning'
          return (
            <li key={c.id} className="browse-item">
              <div className="browse-head">
                <p className="muted small">{c.prompt}</p>
                <span className={`pill pill-${status.toLowerCase()}`}>{status}</span>
              </div>
              <div className="browse-phrase">
                <p className="phrase phrase-sm">
                  <Phrase text={c.phrase} />
                </p>
                <SpeakButton text={c.phrase} />
              </div>
              {c.example && <p className="muted small example-line">{c.example}</p>}
            </li>
          )
        })}
      </ul>
    </main>
  )
}
