import { describe, expect, it } from 'vitest'
import { localDay, markStudied, streak } from './storage'

describe('streak', () => {
  const today = new Date(2027, 0, 10, 15)

  it('counts consecutive days ending today', () => {
    expect(streak(['2027-01-08', '2027-01-09', '2027-01-10'], today)).toBe(3)
  })

  it('keeps yesterday’s streak alive until the day ends', () => {
    expect(streak(['2027-01-08', '2027-01-09'], today)).toBe(2)
  })

  it('resets after a missed day', () => {
    expect(streak(['2027-01-07', '2027-01-08'], today)).toBe(0)
  })

  it('formats local days as YYYY-MM-DD', () => {
    expect(localDay(new Date(2027, 2, 5))).toBe('2027-03-05')
  })
})

describe('markStudied', () => {
  it('adds today once', () => {
    expect(markStudied([], '2027-01-10')).toEqual(['2027-01-10'])
    expect(markStudied(['2027-01-10'], '2027-01-10')).toEqual(['2027-01-10'])
  })
})
