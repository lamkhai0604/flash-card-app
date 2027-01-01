import type { DayPlan, PlanBlock } from '../lib/storage'

interface Props {
  plan: DayPlan
  answersToday: number
  streak: number
  dueCards: number
  onToggle: (block: PlanBlock) => void
  onSpeak: () => void
  onCards: () => void
}

const blocks: { id: PlanBlock; title: string; minutes: number; steps: string[] }[] = [
  {
    id: 'speak',
    title: 'Speaking',
    minutes: 60,
    steps: ['Answer one Part 1 topic out loud', 'Do one Part 2 cue card with the timer', 'Listen back and record it again', 'Review the IELTS speaking phrases deck'],
  },
  {
    id: 'listen',
    title: 'Listening and reading',
    minutes: 60,
    steps: ['Listen to an English podcast or talk', 'Read one article on a topic you care about', 'Write down five phrases worth stealing'],
  },
  {
    id: 'write',
    title: 'Writing',
    minutes: 60,
    steps: ['Write one Task 2 essay (about 250 words) in 40 minutes', 'Send it to Claude for a band score and corrections'],
  },
]

export function Today({ plan, answersToday, streak, dueCards, onToggle, onSpeak, onCards }: Props) {
  const done = blocks.filter((b) => plan[b.id]).length
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <main className="page page-tabbed">
      <header className="hero">
        <div>
          <p className="eyebrow">{today}</p>
          <h1>Three hours, one step at a time.</h1>
        </div>
        <div className="stats">
          <div className="stat">
            <span className="stat-value">{streak}</span>
            <span className="stat-label">day streak</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {done}
              <small>/3</small>
            </span>
            <span className="stat-label">blocks done</span>
          </div>
        </div>
      </header>

      <ul className="plan">
        {blocks.map((b) => {
          const checked = !!plan[b.id]
          return (
            <li key={b.id} className={checked ? 'plan-block is-done' : 'plan-block'}>
              <div className="plan-head">
                <div>
                  <h2>{b.title}</h2>
                  <p className="muted small">{b.minutes} minutes</p>
                </div>
                <button
                  type="button"
                  className="check"
                  role="checkbox"
                  aria-checked={checked}
                  aria-label={`${b.title} done`}
                  onClick={() => onToggle(b.id)}
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <ol className="plan-steps">
                {b.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              {b.id === 'speak' && (
                <div className="plan-actions">
                  <button type="button" className="btn btn-primary" onClick={onSpeak}>
                    Start speaking
                  </button>
                  <span className="muted small">{answersToday} {answersToday === 1 ? 'answer' : 'answers'} recorded today</span>
                </div>
              )}
              {b.id === 'listen' && dueCards > 0 && (
                <div className="plan-actions">
                  <button type="button" className="btn btn-ghost" onClick={onCards}>
                    Review {dueCards} cards
                  </button>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </main>
  )
}
