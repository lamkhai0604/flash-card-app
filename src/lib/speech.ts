/** Reads text aloud with the browser's built-in English voice, if there is one. */
export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speak(text: string, rate = 0.9): void {
  if (!canSpeak()) return
  const synth = window.speechSynthesis
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = rate
  const voice = synth.getVoices().find((v) => v.lang.startsWith('en-US')) ?? synth.getVoices().find((v) => v.lang.startsWith('en'))
  if (voice) u.voice = voice
  synth.speak(u)
}

/** Strips the **chunk** markers so the phrase reads naturally. */
export function plain(text: string): string {
  return text.replace(/\*\*/g, '')
}
