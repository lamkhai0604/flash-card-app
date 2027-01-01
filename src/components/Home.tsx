import type { Deck } from '../data/types'
import { buildQueue, isLearned, type CardProgress } from '../lib/srs'

interface Props {
  decks: Deck[]
  progress: Record<string, CardProgress>
  streak: number
  now: number
  onStudy: (deck: Deck) => void
  onBrowse: (deck: Deck) => void
}

export function Home({ decks, progress, streak, now, onStudy, onBrowse }: Props) {
  const totalLearned = decks.reduce((n, d) => n + d.cards.filter((c) => isLearned(progress[c.id])).length, 0)
  const totalCards = decks.reduce((n, d) => n + d.cards.length, 0)

  return (
    <main className="page page-tabbed">
      <header className="hero">
        <div>
          <p className="eyebrow">Phrase Cards</p>
          <h1>Say it until it feels natural.</h1>
        </div>
        <div className="stats">
          <div className="stat">
            <span className="stat-value">{streak}</span>
            <span className="stat-label">day streak</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {totalLearned}
              <small>/{totalCards}</small>
            </span>
            <span className="stat-label">learned</span>
          </div>
        </div>
      </header>

      <section aria-labelledby="decks-title">
        <h2 id="decks-title" className="section-title">
          Your decks
        </h2>
        <ul className="deck-grid">
          {decks.map((deck) => {
            const learned = deck.cards.filter((c) => isLearned(progress[c.id])).length
            const due = buildQueue(deck.cards, progress, now, Infinity).length
            const pct = deck.cards.length ? Math.round((learned / deck.cards.length) * 100) : 0
            return (
              <li key={deck.id} className="deck" style={{ '--accent': deck.color } as React.CSSProperties}>
                <div className="deck-top">
                  <span className="deck-icon" aria-hidden="true">
                    {deck.icon}
                  </span>
                  <span className={due ? 'pill pill-due' : 'pill'}>{due ? `${due} to review` : 'All caught up'}</span>
                </div>
                <h3>{deck.title}</h3>
                <p className="muted">{deck.description}</p>
                <div className="meter" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${deck.title} learned`}>
                  <span style={{ width: `${pct}%` }} />
                </div>
                <p className="meter-label">
                  {learned} of {deck.cards.length} learned
                </p>
                <div className="deck-actions">
                  <button type="button" className="btn btn-primary" onClick={() => onStudy(deck)} disabled={!due}>
                    {due ? 'Study' : 'Done for today'}
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={() => onBrowse(deck)}>
                    Browse
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
