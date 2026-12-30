import { useEffect, useState } from 'react'
import type { Card, Deck } from '../data/types'
import type { Rating } from '../lib/srs'
import { Phrase } from './Phrase'
import { SpeakButton } from './SpeakButton'

interface Props {
  deck: Deck
  queue: Card[]
  onRate: (card: Card, rating: Rating) => void
  onExit: () => void
}

export function Study({ deck, queue, onRate, onExit }: Props) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [again, setAgain] = useState<Card[]>([])
  const [gotIt, setGotIt] = useState(0)

  // Cards marked "Again" come back once at the end of the session.
  const all = [...queue, ...again]
  const card = all[index]
  const done = !card

  function rate(rating: Rating) {
    if (!card) return
    onRate(card, rating)
    if (rating === 'again' && index < queue.length) setAgain((a) => [...a, card])
    if (rating === 'good') setGotIt((n) => n + 1)
    setFlipped(false)
    setIndex((i) => i + 1)
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (done) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (flipped && e.key === '1') rate('again')
      else if (flipped && e.key === '2') rate('good')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const pct = all.length ? Math.round((index / all.length) * 100) : 100

  return (
    <main className="page study" style={{ '--accent': deck.color } as React.CSSProperties}>
      <div className="study-bar">
        <button type="button" className="btn-icon" onClick={onExit} aria-label="Back to decks">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="meter meter-thin" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
        <span className="count">{done ? all.length : index + 1}/{all.length}</span>
      </div>

      {done ? (
        <section className="done">
          <div className="done-badge" aria-hidden="true">✓</div>
          <h2>Nice work!</h2>
          <p className="muted">
            You went through {all.length} {all.length === 1 ? 'card' : 'cards'} and got {gotIt} right.
            Say a few of them out loud once more before you close the app.
          </p>
          <button type="button" className="btn btn-primary" onClick={onExit}>
            Back to decks
          </button>
        </section>
      ) : (
        <>
          <p className="deck-name">{deck.title}</p>
          <div
            className={flipped ? 'card is-flipped' : 'card'}
            role="button"
            tabIndex={0}
            aria-label={flipped ? 'Answer side. Tap to see the prompt.' : 'Prompt side. Tap to see the phrase.'}
            onClick={() => setFlipped((f) => !f)}
          >
            <div className="card-inner">
              <div className="card-face card-front">
                <span className="face-label">How do you say it?</span>
                <p className="prompt">{card.prompt}</p>
                <span className="hint">Tap to flip</span>
              </div>
              <div className="card-face card-back">
                <div className="back-top">
                  <span className="face-label">Say it out loud</span>
                  <SpeakButton text={card.phrase} />
                </div>
                <p className="phrase">
                  <Phrase text={card.phrase} />
                </p>
                {card.example && (
                  <div className="example">
                    <p>{card.example}</p>
                    <SpeakButton text={card.example} label="Listen to example" />
                  </div>
                )}
                {card.tip && <p className="tip">{card.tip}</p>}
              </div>
            </div>
          </div>

          <div className="rate">
            {flipped ? (
              <>
                <button type="button" className="btn btn-again" onClick={() => rate('again')}>
                  Again <kbd>1</kbd>
                </button>
                <button type="button" className="btn btn-good" onClick={() => rate('good')}>
                  Got it <kbd>2</kbd>
                </button>
              </>
            ) : (
              <button type="button" className="btn btn-primary btn-wide" onClick={() => setFlipped(true)}>
                Show phrase <kbd>Space</kbd>
              </button>
            )}
          </div>
        </>
      )}
    </main>
  )
}
