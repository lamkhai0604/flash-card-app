import { describe, expect, it } from 'vitest'
import { decks } from './decks'

describe('deck data', () => {
  const cards = decks.flatMap((d) => d.cards)

  it('has unique deck ids and unique card ids across all decks', () => {
    expect(new Set(decks.map((d) => d.id)).size).toBe(decks.length)
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length)
  })

  it('gives every card a prompt and a phrase', () => {
    for (const c of cards) {
      expect(c.prompt.trim(), c.id).not.toBe('')
      expect(c.phrase.trim(), c.id).not.toBe('')
    }
  })

  it('closes every highlighted chunk', () => {
    for (const c of cards) {
      const markers = c.phrase.match(/\*\*/g)?.length ?? 0
      expect(markers % 2, c.id).toBe(0)
      expect(markers, c.id).toBeGreaterThan(0)
    }
  })

  it('keeps every deck non-empty with a short icon', () => {
    for (const d of decks) {
      expect(d.cards.length, d.id).toBeGreaterThan(0)
      expect(d.icon.length, d.id).toBeLessThanOrEqual(2)
    }
  })
})
