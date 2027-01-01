/**
 * Original IELTS-style speaking prompts written for this app.
 * They follow the public format of the test (Part 1 short questions,
 * Part 2 cue card, Part 3 discussion) but are not taken from any test book.
 */

export type SpeakingPart = 1 | 2 | 3

export interface PartOneSet {
  id: string
  topic: string
  questions: string[]
}

export interface CueCard {
  id: string
  topic: string
  /** The task line, e.g. "Describe a place you like to study." */
  task: string
  /** "You should say:" bullet points. */
  points: string[]
  /** Closing line, e.g. "and explain why you like it." */
  explain: string
  /** Part 3 discussion questions linked to this card. */
  discussion: string[]
}

export const PART_SECONDS = {
  1: { target: 30, label: 'About 20 to 30 seconds per answer' },
  2: { prep: 60, target: 120, label: '1 minute to prepare, then speak for up to 2 minutes' },
  3: { target: 60, label: 'About 45 to 60 seconds per answer' },
} as const

export const partOne: PartOneSet[] = [
  {
    id: 'p1-home',
    topic: 'Home and where you live',
    questions: [
      'Do you live in a house or an apartment?',
      'What do you like most about the area where you live?',
      'Is there anything you would change about your home?',
      'Do you plan to live there for a long time?',
    ],
  },
  {
    id: 'p1-study',
    topic: 'Study',
    questions: [
      'What are you studying at the moment?',
      'Why did you choose that subject?',
      'Do you prefer studying alone or with other people?',
      'What is the most difficult part of your studies?',
    ],
  },
  {
    id: 'p1-tech',
    topic: 'Technology',
    questions: [
      'How often do you use your phone each day?',
      'Which app do you find most useful, and why?',
      'Did you use computers much when you were a child?',
      'Is there any technology you could not live without?',
    ],
  },
  {
    id: 'p1-food',
    topic: 'Food and cooking',
    questions: [
      'Do you enjoy cooking?',
      'What is a typical meal in your country?',
      'Do you prefer eating at home or eating out?',
      'Has your diet changed since you were younger?',
    ],
  },
  {
    id: 'p1-free-time',
    topic: 'Free time',
    questions: [
      'What do you usually do in your free time?',
      'Do you have more free time now than before?',
      'Do you prefer to relax indoors or outdoors?',
      'Is there a new hobby you would like to try?',
    ],
  },
  {
    id: 'p1-weather',
    topic: 'Weather and seasons',
    questions: [
      'What is the weather like where you live?',
      'Which season do you like best?',
      'Does the weather change your mood?',
      'What do you like to do on a rainy day?',
    ],
  },
]

export const cueCards: CueCard[] = [
  {
    id: 'c-place-study',
    topic: 'Places',
    task: 'Describe a place where you like to study.',
    points: ['where it is', 'how often you go there', 'what you do there'],
    explain: 'and explain why it helps you focus.',
    discussion: [
      'Do you think libraries are still important now that so much is online?',
      'What makes a good place to work or study?',
      'Should companies let people work from home? Why or why not?',
    ],
  },
  {
    id: 'c-skill',
    topic: 'Learning',
    task: 'Describe a skill you learned that took a long time.',
    points: ['what the skill is', 'when you started learning it', 'how you practised it'],
    explain: 'and explain how you feel about it now.',
    discussion: [
      'Is it better to learn a skill from a teacher or by yourself?',
      'Why do some people give up learning new things?',
      'Which skills will be most useful for young people in the future?',
    ],
  },
  {
    id: 'c-app',
    topic: 'Technology',
    task: 'Describe an app or website you use a lot.',
    points: ['what it is', 'how you found it', 'what you use it for'],
    explain: 'and explain why you find it useful.',
    discussion: [
      'How has technology changed the way people learn?',
      'Do people spend too much time on their phones?',
      'Should schools teach children how to code?',
    ],
  },
  {
    id: 'c-person',
    topic: 'People',
    task: 'Describe a person who helped you make an important decision.',
    points: ['who this person is', 'what the decision was', 'how they helped you'],
    explain: 'and explain why their advice mattered to you.',
    discussion: [
      'Who do young people usually ask for advice in your country?',
      'Is it better to make big decisions quickly or slowly?',
      'Do you think parents should choose a career for their children?',
    ],
  },
  {
    id: 'c-trip',
    topic: 'Travel',
    task: 'Describe a trip that did not go as planned.',
    points: ['where you were going', 'who you were with', 'what went wrong'],
    explain: 'and explain what you learned from it.',
    discussion: [
      'Why do people enjoy travelling to other countries?',
      'Is it better to plan a trip carefully or be spontaneous?',
      'How does tourism affect local communities?',
    ],
  },
  {
    id: 'c-goal',
    topic: 'Goals',
    task: 'Describe a goal you are working towards.',
    points: ['what the goal is', 'when you set it', 'what you are doing to reach it'],
    explain: 'and explain why it is important to you.',
    discussion: [
      'Is it important to set goals when you are young?',
      'Why do some people find it hard to keep working towards a goal?',
      'Should success be measured by money?',
    ],
  },
]
