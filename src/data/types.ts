export interface Card {
  /** Stable id. Progress is stored by id, so never reuse or rename one. */
  id: string
  /** Front of the card: the situation or meaning, in the learner's language. */
  prompt: string
  /** Back of the card: the phrase to say out loud. Wrap the reusable chunk in **double asterisks**. */
  phrase: string
  /** Optional full example sentence that uses the phrase. */
  example?: string
  /** Optional short tip shown under the answer. */
  tip?: string
}

export interface Deck {
  id: string
  title: string
  description: string
  /** One or two characters shown on the deck tile, e.g. "Hi". */
  icon: string
  /** Accent colour for the deck tile, as a CSS colour. */
  color: string
  cards: Card[]
}
