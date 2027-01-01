/**
 * Microphone recording and live transcription, using only browser APIs.
 * Recordings stay in memory on the device; nothing is uploaded.
 */

export function canRecord(): boolean {
  return typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined'
}

interface RecognitionResultLike {
  isFinal: boolean
  0: { transcript: string }
}
interface RecognitionEventLike {
  resultIndex: number
  results: ArrayLike<RecognitionResultLike>
}
interface RecognitionLike {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((e: RecognitionEventLike) => void) | null
  onend: (() => void) | null
  onerror: (() => void) | null
  start(): void
  stop(): void
}
type RecognitionCtor = new () => RecognitionLike

function recognitionCtor(): RecognitionCtor | undefined {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export function canTranscribe(): boolean {
  return !!recognitionCtor()
}

export interface Take {
  audioUrl: string
  transcript: string
  seconds: number
}

export interface RecordingSession {
  stop(): Promise<Take>
  /** Called with the transcript so far whenever it changes. */
  onTranscript?: (text: string) => void
}

export async function startRecording(onTranscript?: (text: string) => void): Promise<RecordingSession> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const recorder = new MediaRecorder(stream)
  const chunks: Blob[] = []
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data)
  const started = performance.now()
  recorder.start()

  let finalText = ''
  let interim = ''
  let recognition: RecognitionLike | undefined
  let active = true
  const Ctor = recognitionCtor()
  if (Ctor) {
    recognition = new Ctor()
    recognition.lang = 'en-US'
    recognition.continuous = true
    recognition.interimResults = true
    recognition.onresult = (e) => {
      interim = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) finalText += `${r[0].transcript.trim()} `
        else interim += r[0].transcript
      }
      onTranscript?.(`${finalText}${interim}`.trim())
    }
    // Some browsers end recognition after a pause; restart while still recording.
    recognition.onend = () => {
      if (active) {
        try {
          recognition?.start()
        } catch {
          /* already started */
        }
      }
    }
    recognition.onerror = () => {}
    try {
      recognition.start()
    } catch {
      recognition = undefined
    }
  }

  return {
    stop: () =>
      new Promise<Take>((resolve) => {
        active = false
        recognition?.stop()
        recorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop())
          const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' })
          resolve({
            audioUrl: URL.createObjectURL(blob),
            transcript: `${finalText}${interim}`.trim(),
            seconds: (performance.now() - started) / 1000,
          })
        }
        recorder.stop()
      }),
  }
}
