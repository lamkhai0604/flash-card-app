import { describe, expect, it } from 'vitest'
import { clock, countWords, fluencyStats } from './fluency'

describe('fluencyStats', () => {
  it('counts words and words per minute', () => {
    const s = fluencyStats('I live in Seattle and I study computer science', 30)
    expect(s.words).toBe(9)
    expect(s.wordsPerMinute).toBe(18)
  })

  it('counts single-word and multi-word fillers', () => {
    const s = fluencyStats('Um, I like, you know, really like it. Uh, you know what I mean?', 20)
    expect(s.fillers).toEqual(
      expect.arrayContaining([
        { word: 'um', count: 1 },
        { word: 'uh', count: 1 },
        { word: 'like', count: 2 },
        { word: 'you know', count: 2 },
        { word: 'i mean', count: 1 },
      ]),
    )
    expect(s.fillerTotal).toBe(7)
  })

  it('does not count fillers inside other words', () => {
    expect(fluencyStats('I liked the umbrella', 10).fillerTotal).toBe(0)
  })

  it('handles an empty transcript', () => {
    expect(fluencyStats('', 0)).toEqual({ words: 0, wordsPerMinute: 0, fillers: [], fillerTotal: 0 })
  })
})

describe('helpers', () => {
  it('counts words across extra spaces', () => {
    expect(countWords('  one   two\nthree ')).toBe(3)
  })

  it('formats a clock', () => {
    expect(clock(0)).toBe('0:00')
    expect(clock(65)).toBe('1:05')
    expect(clock(120)).toBe('2:00')
  })
})
