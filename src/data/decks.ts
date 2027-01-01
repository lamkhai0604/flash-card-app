import type { Deck } from './types'

/**
 * All decks live here. To add a deck, append an object that matches `Deck`.
 * The interview phrase deck will be added in a follow-up change; this sample
 * deck shows the card format.
 */
export const decks: Deck[] = [
  {
    id: 'sample-interview',
    title: 'Interview starters',
    description: 'Sample deck: reusable openings for talking about a project.',
    icon: 'Hi',
    color: '#ffe14d',
    cards: [
      {
        id: 'si-built',
        prompt: 'Mở đầu khi giới thiệu một project',
        phrase: '**I built a web app that…** helps students learn algorithms like a game.',
        tip: 'Giữ phần in đậm, đổi phần sau cho từng project.',
      },
      {
        id: 'si-hardest',
        prompt: 'Kể phần khó nhất và cách mình giải quyết',
        phrase: '**The hardest part was…** grading answers written in plain words, **so I…** used AI to check them.',
        tip: 'Người phỏng vấn hay hỏi câu này nhất về project.',
      },
      {
        id: 'si-more-time',
        prompt: 'Nói mình sẽ làm gì thêm nếu có thời gian',
        phrase: '**If I had more time, I would…** add more levels and a leaderboard.',
      },
      {
        id: 'si-repeat',
        prompt: 'Nhờ người phỏng vấn nhắc lại câu hỏi',
        phrase: '**Could you repeat the question, please?**',
        example: 'Sorry, could you repeat the question, please? I want to make sure I answer it well.',
        tip: 'Hỏi lại là bình thường, không bị trừ điểm.',
      },
      {
        id: 'si-think',
        prompt: 'Xin vài giây để suy nghĩ',
        phrase: '**Let me think about that for a second.**',
        example: "That's a good question. Let me think about that for a second.",
      },
      {
        id: 'si-team',
        prompt: 'Kể về cách mình làm việc nhóm',
        phrase: '**I worked with… to…**',
        example: 'I worked with two classmates to design the database and split the API work.',
      },
    ],
  },
]
