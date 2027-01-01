/** Simple measures of a spoken answer, computed from its transcript. */

const FILLERS = ['um', 'uh', 'er', 'erm', 'hmm', 'like', 'you know', 'i mean', 'kind of', 'sort of', 'basically', 'actually'] as const

export interface FluencyStats {
  words: number
  wordsPerMinute: number
  fillers: { word: string; count: number }[]
  fillerTotal: number
}

export function countWords(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

export function fluencyStats(transcript: string, seconds: number): FluencyStats {
  const normalised = ` ${transcript.toLowerCase().replace(/[^a-z'\s]/g, ' ').replace(/\s+/g, ' ')} `
  const fillers = FILLERS.map((word) => ({
    word,
    count: normalised.split(` ${word} `).length - 1,
  })).filter((f) => f.count > 0)
  const words = countWords(transcript)
  return {
    words,
    wordsPerMinute: seconds > 0 ? Math.round((words / seconds) * 60) : 0,
    fillers,
    fillerTotal: fillers.reduce((n, f) => n + f.count, 0),
  }
}

/** Formats seconds as m:ss. */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
