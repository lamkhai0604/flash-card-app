import { useEffect, useState } from 'react'
import { Browse } from './components/Browse'
import { Home } from './components/Home'
import { Speak, type SpeakChoice } from './components/Speak'
import { SpeakSession } from './components/SpeakSession'
import { Study } from './components/Study'
import { TabBar, type Tab } from './components/TabBar'
import { Today } from './components/Today'
import { decks } from './data/decks'
import type { Card, Deck } from './data/types'
import { buildQueue, review, type Rating } from './lib/srs'
import { load, localDay, markStudied, save, streak, type PlanBlock, type SavedState } from './lib/storage'

type View =
  | { name: 'tab' }
  | { name: 'study'; deck: Deck; queue: Card[] }
  | { name: 'browse'; deck: Deck }
  | { name: 'speak'; choice: SpeakChoice }

export default function App() {
  const [state, setState] = useState<SavedState>(load)
  const [tab, setTab] = useState<Tab>('today')
  const [view, setView] = useState<View>({ name: 'tab' })
  const now = Date.now()
  const today = localDay()

  useEffect(() => {
    save(state)
  }, [state])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view, tab])

  function rate(card: Card, rating: Rating) {
    setState((s) => ({
      ...s,
      progress: { ...s.progress, [card.id]: review(s.progress[card.id], rating, Date.now()) },
      studyDays: markStudied(s.studyDays),
    }))
  }

  function togglePlan(block: PlanBlock) {
    setState((s) => {
      const day = { ...s.plan[today], [block]: !s.plan[today]?.[block] }
      return { ...s, plan: { ...s.plan, [today]: day }, studyDays: day[block] ? markStudied(s.studyDays) : s.studyDays }
    })
  }

  function recorded() {
    setState((s) => ({ ...s, answers: { ...s.answers, [today]: (s.answers[today] ?? 0) + 1 }, studyDays: markStudied(s.studyDays) }))
  }

  const back = () => setView({ name: 'tab' })

  if (view.name === 'study') return <Study deck={view.deck} queue={view.queue} onRate={rate} onExit={back} />
  if (view.name === 'browse') return <Browse deck={view.deck} progress={state.progress} onExit={back} />
  if (view.name === 'speak') return <SpeakSession key={JSON.stringify(view.choice)} choice={view.choice} onExit={back} onRecorded={recorded} />

  const dueCards = decks.reduce((n, d) => n + buildQueue(d.cards, state.progress, now, Infinity).length, 0)

  return (
    <>
      {tab === 'today' && (
        <Today
          plan={state.plan[today] ?? {}}
          answersToday={state.answers[today] ?? 0}
          streak={streak(state.studyDays)}
          dueCards={dueCards}
          onToggle={togglePlan}
          onSpeak={() => setTab('speak')}
          onCards={() => setTab('cards')}
        />
      )}
      {tab === 'speak' && <Speak onStart={(choice) => setView({ name: 'speak', choice })} />}
      {tab === 'cards' && (
        <Home
          decks={decks}
          progress={state.progress}
          streak={streak(state.studyDays)}
          now={now}
          onStudy={(deck) => setView({ name: 'study', deck, queue: buildQueue(deck.cards, state.progress, Date.now()) })}
          onBrowse={(deck) => setView({ name: 'browse', deck })}
        />
      )}
      <TabBar active={tab} onChange={setTab} />
    </>
  )
}
