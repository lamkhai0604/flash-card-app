import type { CardProgress } from './srs'

const KEY = 'phrase-cards:v1'

export interface SavedState {
  progress: Record<string, CardProgress>
  /** Local dates (YYYY-MM-DD) on which at least one card was reviewed. */
  studyDays: string[]
}

const empty: SavedState = { progress: {}, studyDays: [] }

export function load(): SavedState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as Partial<SavedState>
    return { progress: parsed.progress ?? {}, studyDays: parsed.studyDays ?? [] }
  } catch {
    return empty
  }
}

export function save(state: SavedState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage full or blocked (private mode): progress just won't persist.
  }
}

export function localDay(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

/** Consecutive study days ending today (or yesterday, so a streak survives until tonight). */
export function streak(days: string[], today = new Date()): number {
  const set = new Set(days)
  const cursor = new Date(today)
  if (!set.has(localDay(cursor))) cursor.setDate(cursor.getDate() - 1)
  let n = 0
  while (set.has(localDay(cursor))) {
    n++
    cursor.setDate(cursor.getDate() - 1)
  }
  return n
}
