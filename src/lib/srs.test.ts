import { describe, expect, it } from 'vitest'
import { buildQueue, isDue, isLearned, review } from './srs'

const DAY = 24 * 60 * 60 * 1000
const now = Date.UTC(2027, 0, 10, 12)

describe('review', () => {
  it('moves a new card to box 2, due tomorrow, on "good"', () => {
    const p = review(undefined, 'good', now)
    expect(p.box).toBe(2)
    expect(p.due).toBe(now + DAY)
    expect(p.reviews).toBe(1)
  })

  it('sends a card back to box 1 for ten minutes on "again"', () => {
    const p = review({ box: 4, due: now, reviews: 5 }, 'again', now)
    expect(p.box).toBe(1)
    expect(p.due).toBe(now + 10 * 60 * 1000)
    expect(p.reviews).toBe(6)
  })

  it('never goes past the last box', () => {
    const p = review({ box: 6, due: now, reviews: 9 }, 'good', now)
    expect(p.box).toBe(6)
    expect(p.due).toBe(now + 30 * DAY)
  })
})

describe('isDue / isLearned', () => {
  it('treats unseen cards as due and not learned', () => {
    expect(isDue(undefined, now)).toBe(true)
    expect(isLearned(undefined)).toBe(false)
  })

  it('counts a card as learned from box 3', () => {
    expect(isLearned({ box: 2, due: now, reviews: 1 })).toBe(false)
    expect(isLearned({ box: 3, due: now, reviews: 2 })).toBe(true)
  })
})

describe('buildQueue', () => {
  const cards = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }]

  it('puts due cards first (lowest box first), then new cards, and skips cards not due', () => {
    const progress = {
      a: { box: 4, due: now - 1, reviews: 3 },
      b: { box: 2, due: now + DAY, reviews: 1 },
      c: { box: 1, due: now - 1, reviews: 2 },
    }
    expect(buildQueue(cards, progress, now).map((c) => c.id)).toEqual(['c', 'a', 'd'])
  })

  it('respects the limit', () => {
    expect(buildQueue(cards, {}, now, 2)).toHaveLength(2)
  })
})
