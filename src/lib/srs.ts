/**
 * A small Leitner-box scheduler.
 * A card starts in box 0 (new). "Again" sends it to box 1, which comes back in
 * ten minutes. "Got it" moves it up one box (at least to box 2, one day), and
 * each higher box waits longer before the card is due again.
 */
export const BOX_INTERVAL_DAYS = [0, 10 / (24 * 60), 1, 3, 7, 14, 30] as const
export const MAX_BOX = BOX_INTERVAL_DAYS.length - 1
const DAY_MS = 24 * 60 * 60 * 1000

export interface CardProgress {
  box: number
  /** Epoch ms when the card is next due. */
  due: number
  reviews: number
}

export type Rating = 'again' | 'good'

export function review(prev: CardProgress | undefined, rating: Rating, now: number): CardProgress {
  const box = rating === 'again' ? 1 : Math.min(Math.max((prev?.box ?? 0) + 1, 2), MAX_BOX)
  return { box, due: now + BOX_INTERVAL_DAYS[box] * DAY_MS, reviews: (prev?.reviews ?? 0) + 1 }
}

export function isDue(p: CardProgress | undefined, now: number): boolean {
  return !p || p.due <= now
}

/** A card counts as learned once it reaches box 3 (seen right on separate days). */
export function isLearned(p: CardProgress | undefined): boolean {
  return (p?.box ?? 0) >= 3
}

/**
 * Builds the queue for a session: cards already seen and due first (most
 * forgotten first), then new cards, capped at `limit`.
 */
export function buildQueue<T extends { id: string }>(
  cards: T[],
  progress: Record<string, CardProgress>,
  now: number,
  limit = 20,
): T[] {
  const seenDue = cards
    .filter((c) => progress[c.id] && isDue(progress[c.id], now))
    .sort((a, b) => progress[a.id].box - progress[b.id].box || progress[a.id].due - progress[b.id].due)
  const fresh = cards.filter((c) => !progress[c.id])
  return [...seenDue, ...fresh].slice(0, limit)
}
