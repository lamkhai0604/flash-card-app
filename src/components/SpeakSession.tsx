import { useEffect, useRef, useState } from 'react'
import { cueCards, partOne, PART_SECONDS } from '../data/ielts'
import { clock, fluencyStats } from '../lib/fluency'
import { canRecord, canTranscribe, startRecording, type RecordingSession, type Take } from '../lib/recorder'
import { speak } from '../lib/speech'
import type { SpeakChoice } from './Speak'

interface Props {
  choice: SpeakChoice
  onExit: () => void
  onRecorded: () => void
}

type Phase = 'prep' | 'ready' | 'recording' | 'review'

export function SpeakSession({ choice, onExit, onRecorded }: Props) {
  const card = choice.part === 1 ? undefined : cueCards.find((c) => c.id === choice.cardId)
  const set = choice.part === 1 ? partOne.find((s) => s.id === choice.setId) : undefined
  const questions = choice.part === 1 ? (set?.questions ?? []) : choice.part === 3 ? (card?.discussion ?? []) : []
  const isLongTurn = choice.part === 2
  const target = choice.part === 2 ? PART_SECONDS[2].target : PART_SECONDS[choice.part].target

  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>(isLongTurn ? 'prep' : 'ready')
  const [seconds, setSeconds] = useState(0)
  const [notes, setNotes] = useState('')
  const [live, setLive] = useState('')
  const [take, setTake] = useState<Take | null>(null)
  const [micError, setMicError] = useState<string | null>(canRecord() ? null : 'Recording is not available in this browser.')
  const session = useRef<RecordingSession | null>(null)

  // One clock for every timed phase.
  useEffect(() => {
    if (phase !== 'prep' && phase !== 'recording') return
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(t)
  }, [phase])

  // Part 2 stops by itself at two minutes.
  useEffect(() => {
    if (isLongTurn && phase === 'recording' && seconds >= target) void stop()
  })

  async function record() {
    setLive('')
    setTake(null)
    setSeconds(0)
    setPhase('recording')
    if (micError && !canRecord()) return
    try {
      session.current = await startRecording(setLive)
      setMicError(null)
    } catch {
      session.current = null
      setMicError('The microphone is blocked. Allow it in the browser settings to record, or keep practising with the timer.')
    }
  }

  async function stop() {
    const elapsed = seconds
    setPhase('review')
    const s = session.current
    session.current = null
    if (s) {
      const result = await s.stop()
      setTake(result)
      onRecorded()
    } else {
      setTake({ audioUrl: '', transcript: '', seconds: elapsed })
    }
  }

  function next() {
    setTake(null)
    setLive('')
    setSeconds(0)
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1)
      setPhase('ready')
    } else {
      onExit()
    }
  }

  useEffect(
    () => () => {
      void session.current?.stop()
    },
    [],
  )

  const question = isLongTurn ? card?.task : questions[index]
  const stats = take?.transcript ? fluencyStats(take.transcript, take.seconds) : null
  const prepLeft = PART_SECONDS[2].prep - seconds
  const partLabel = `Part ${choice.part}`
  const progressLabel = isLongTurn ? card?.topic : `Question ${index + 1} of ${questions.length}`

  return (
    <main className="page study speak">
      <div className="study-bar">
        <button type="button" className="btn-icon" onClick={onExit} aria-label="Back to topics">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="speak-part">{partLabel}</span>
        <span className="count speak-progress">{progressLabel}</span>
      </div>

      <section className="speak-card">
        <div className="back-top">
          <span className="face-label">{isLongTurn ? 'Cue card' : choice.part === 3 ? 'Discussion' : set?.topic}</span>
          <button type="button" className="btn-icon" aria-label="Listen to the question" onClick={() => question && speak(question)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
              <path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <p className="speak-question">{question}</p>
        {isLongTurn && card && (
          <>
            <p className="cue-say">You should say:</p>
            <ul className="cue-points">
              {card.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="cue-explain">{card.explain}</p>
          </>
        )}
      </section>

      {phase === 'prep' && (
        <section className="speak-panel">
          <div className="timer-row">
            <span className="timer">{clock(prepLeft)}</span>
            <span className="muted small">{prepLeft > 0 ? 'Preparation time. Jot down a few keywords.' : 'Time is up. Start speaking.'}</span>
          </div>
          <textarea
            id="prep-notes"
            className="notes"
            placeholder="Keywords only, e.g. quiet, near campus, open late…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
          <button type="button" className="btn btn-primary btn-wide" onClick={record}>
            Start speaking
          </button>
        </section>
      )}

      {phase === 'ready' && (
        <section className="speak-panel">
          <button type="button" className="record" onClick={record} aria-label="Start recording">
            <span className="record-dot" />
          </button>
          <p className="muted small center">Tap to record your answer. Aim for about {target} seconds.</p>
        </section>
      )}

      {phase === 'recording' && (
        <section className="speak-panel">
          {isLongTurn && notes && <p className="notes-view">{notes}</p>}
          <div className="timer-row">
            <span className="timer is-live">{isLongTurn ? clock(target - seconds) : clock(seconds)}</span>
            <span className="muted small">{session.current ? 'Recording…' : 'Timer only (not recording)'}</span>
          </div>
          <div className="meter meter-thin" aria-hidden="true">
            <span style={{ width: `${Math.min(100, (seconds / target) * 100)}%` }} />
          </div>
          {canTranscribe() && session.current && <p className="live">{live || 'Start talking, your words will show here.'}</p>}
          <button type="button" className="btn btn-stop btn-wide" onClick={stop}>
            Stop
          </button>
        </section>
      )}

      {phase === 'review' && take && (
        <section className="speak-panel">
          {take.audioUrl && <audio className="player" src={take.audioUrl} controls />}
          <div className="review-stats">
            <div>
              <span className="stat-value">{clock(take.seconds)}</span>
              <span className="stat-label">spoken</span>
            </div>
            {stats && (
              <>
                <div>
                  <span className="stat-value">{stats.wordsPerMinute}</span>
                  <span className="stat-label">words / min</span>
                </div>
                <div>
                  <span className="stat-value">{stats.fillerTotal}</span>
                  <span className="stat-label">fillers</span>
                </div>
              </>
            )}
          </div>
          {stats && stats.fillers.length > 0 && (
            <p className="muted small">Fillers: {stats.fillers.map((f) => `"${f.word}" ×${f.count}`).join(', ')}</p>
          )}
          {take.transcript && <p className="transcript">{take.transcript}</p>}
          {!take.transcript && take.audioUrl && (
            <p className="muted small">No transcript in this browser. Listen back and notice where you paused.</p>
          )}
          <div className="rate">
            <button type="button" className="btn btn-ghost" onClick={record}>
              Try again
            </button>
            <button type="button" className="btn btn-primary" onClick={next}>
              {isLongTurn || index + 1 >= questions.length ? 'Finish' : 'Next question'}
            </button>
          </div>
        </section>
      )}

      {micError && phase !== 'prep' && <p className="mic-error">{micError}</p>}
    </main>
  )
}
