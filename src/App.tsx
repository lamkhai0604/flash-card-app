import { useEffect, useState } from 'react'
import { Browse } from './components/Browse'
import { Home } from './components/Home'
import { Study } from './components/Study'
import { decks } from './data/decks'
import type { Card, Deck } from './data/types'
import { buildQueue, review, type Rating } from './lib/srs'
import { load, localDay, save, streak, type SavedState } from './lib/storage'

type View = { name: 'home' } | { name: 'study'; deck: Deck; queue: Card[] } | { name: 'browse'; deck: Deck }

export default function App() {
  const [state, setState] = useState<SavedState>(load)
  const [view, setView] = useState<View>({ name: 'home' })
  const now = Date.now()

  useEffect(() => save(state), [state])
  useEffect(() => window.scrollTo(0, 0), [view])

  function rate(card: Card, rating: Rating) {
    setState((s) => {
      const today = localDay()
      return {
        progress: { ...s.progress, [card.id]: review(s.progress[card.id], rating, Date.now()) },
        studyDays: s.studyDays.includes(today) ? s.studyDays : [...s.studyDays, today],
      }
    })
  }

  const home = () => setView({ name: 'home' })

  if (view.name === 'study') return <Study deck={view.deck} queue={view.queue} onRate={rate} onExit={home} />
  if (view.name === 'browse') return <Browse deck={view.deck} progress={state.progress} onExit={home} />
  return (
    <Home
      decks={decks}
      progress={state.progress}
      streak={streak(state.studyDays)}
      now={now}
      onStudy={(deck) => setView({ name: 'study', deck, queue: buildQueue(deck.cards, state.progress, Date.now()) })}
      onBrowse={(deck) => setView({ name: 'browse', deck })}
    />
  )
}
