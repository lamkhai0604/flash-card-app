import type { Deck } from './types'

/**
 * All decks live here. To add a deck, append an object that matches `Deck`.
 * Card ids must stay unique across every deck: progress is stored by id.
 */
export const decks: Deck[] = [
  {
    id: 'project-frames',
    title: 'Project story frames',
    description: 'Reusable openings for any project question. Learn the highlighted part, swap the rest.',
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
        id: 'pf-chose',
        prompt: 'Giải thích vì sao chọn một công nghệ',
        phrase: '**I chose… because…** Spring Boot, because I was learning Java and wanted a real backend.',
        tip: 'Luôn có "because". Lý do thật, ngắn, dễ nói.',
      },
      {
        id: 'pf-learned',
        prompt: 'Kể một điều mình học được',
        phrase: '**One thing I learned was…** how to design an API that checks permissions on the server, not just in the UI.',
      },
      {
        id: 'pf-tested',
        prompt: 'Nói mình kiểm tra code như thế nào',
        phrase: '**I tested it by…** writing unit tests and running a browser test on every change.',
      },
      {
        id: 'pf-ai-tools',
        prompt: 'Trả lời thật khi được hỏi có dùng AI để code không',
        phrase: '**I used AI coding tools, but I…** made the design decisions and reviewed every change before it was merged.',
        tip: 'Nói thật. Nhấn vào phần cậu tự quyết định và tự review.',
      },
      {
        id: 'pf-users',
        prompt: 'Nói ai dùng project và để làm gì',
        phrase: '**It\u2019s for… who want to…** students who want to practise for coding interviews.',
      },
    ],
  },
  {
    id: 'algoquest',
    title: 'AlgoQuest',
    description: 'Talking about the algorithm learning game: pitch, hardest part, stack and next steps.',
    icon: 'AQ',
    color: '#ff9f7a',
    cards: [
      {
        id: 'aq-pitch',
        prompt: 'Giới thiệu AlgoQuest trong một câu',
        phrase: '**I built a web app that** teaches algorithm patterns like a game, with levels from easy to hard.',
        example: 'You explain your approach in words, the way you would in an interview, and an AI grades it.',
      },
      {
        id: 'aq-why',
        prompt: 'Vì sao cậu làm AlgoQuest',
        phrase: '**I made it because I wanted to** learn algorithms myself, and explaining out loud is what interviews test.',
      },
      {
        id: 'aq-hardest',
        prompt: 'Phần khó nhất của AlgoQuest',
        phrase: '**The hardest part was** grading free-text answers fairly, **so I** gave the AI an answer key and a fixed rubric.',
        example: 'If the AI times out, the player never loses XP. It fails safely.',
        tip: '"Fails safely" = lỗi thì không làm hại người chơi.',
      },
      {
        id: 'aq-stack',
        prompt: 'Kể stack của AlgoQuest',
        phrase: '**On the frontend I used** React and TypeScript, **and on the backend** Spring Boot with PostgreSQL.',
        example: 'The AI grading uses Google Gemini, and it is hosted on Vercel, Render and Neon.',
      },
      {
        id: 'aq-decision',
        prompt: 'Một quyết định kỹ thuật cậu thấy hay',
        phrase: '**One decision I\u2019m proud of is** keeping lessons as data files that are checked when the app starts.',
        example: 'If a lesson has a mistake, like a graph edge to a missing node, the app refuses to start and CI fails.',
      },
      {
        id: 'aq-next',
        prompt: 'AlgoQuest sẽ làm gì tiếp',
        phrase: '**If I had more time, I would** add a battle mode so friends can compete on the same problem.',
      },
    ],
  },
  {
    id: 'valorspire',
    title: 'Valorspire',
    description: 'Talking about the auto-battle tower game: what it is, the simulator and teamwork.',
    icon: 'VS',
    color: '#c8a8ff',
    cards: [
      {
        id: 'vs-pitch',
        prompt: 'Giới thiệu Valorspire trong một câu',
        phrase: '**I\u2019m building a web game where** heroes climb a 100-floor tower and fight on their own.',
        example: 'The player builds a home base, gathers resources in dungeons and sends squads of heroes up the tower.',
      },
      {
        id: 'vs-hardest',
        prompt: 'Phần khó nhất của Valorspire',
        phrase: '**The hardest part was** making every battle give the same result on the server and in the browser, **so I** wrote a deterministic simulator.',
        tip: '"Deterministic" = cùng đầu vào thì luôn ra cùng kết quả.',
      },
      {
        id: 'vs-why-server',
        prompt: 'Vì sao trận đấu chạy trên server',
        phrase: '**The server runs the battles so that** players can\u2019t cheat by changing the result in the browser.',
      },
      {
        id: 'vs-stack',
        prompt: 'Kể stack của Valorspire',
        phrase: '**It\u2019s all TypeScript:** a Fastify server with PostgreSQL, and a PixiJS client for the graphics.',
      },
      {
        id: 'vs-team',
        prompt: 'Kể cách cậu làm việc nhóm trong project này',
        phrase: '**I work like a project owner:** I plan the features, review every pull request and approve what gets merged.',
        example: 'I use AI tools for design review and art ideas, and nothing merges without my approval.',
      },
      {
        id: 'vs-next',
        prompt: 'Valorspire sẽ làm gì tiếp',
        phrase: '**My next goal is** to reach 50 floors on the web, and then think about a release on Steam.',
      },
    ],
  },
  {
    id: 'finding-house',
    title: 'Finding House',
    description: 'Talking about the room rental platform: AI search, roles and deployment.',
    icon: 'FH',
    color: '#7cc8ff',
    cards: [
      {
        id: 'fh-pitch',
        prompt: 'Giới thiệu Finding House trong một câu',
        phrase: '**I built a full-stack app where** landlords post rooms in Seattle and tenants browse and filter them.',
      },
      {
        id: 'fh-ai-search',
        prompt: 'Kể tính năng AI search',
        phrase: '**You can type a sentence like** "quiet room in Ballard under $1,500", **and an AI turns it into** filters.',
        example: 'The server checks every value again, so a wrong AI answer can\u2019t break the search.',
      },
      {
        id: 'fh-hardest',
        prompt: 'Phần khó nhất của Finding House',
        phrase: '**The hardest part was** trusting the AI\u2019s answer, **so I** forced it to reply in a strict JSON format and validated it.',
      },
      {
        id: 'fh-roles',
        prompt: 'Kể về phân quyền tenant và landlord',
        phrase: '**The API enforces each role, not just the UI,** so a tenant can\u2019t edit a landlord\u2019s listing.',
      },
      {
        id: 'fh-deploy',
        prompt: 'Kể cách cậu deploy',
        phrase: '**I deployed it on free tiers:** Vercel for the frontend, Render for the API and Neon for the database.',
        example: 'The free server sleeps when idle, so the app shows a message while it wakes up.',
      },
      {
        id: 'fh-next',
        prompt: 'Finding House sẽ làm gì tiếp',
        phrase: '**If I had more time, I would** let landlords upload photos instead of pasting photo links.',
      },
    ],
  },
  {
    id: 'interview-helpers',
    title: 'Interview helpers',
    description: 'Phrases that buy time, check the question and close an answer calmly.',
    icon: '?!',
    color: '#5fe3a8',
    cards: [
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
        id: 'ih-clarify',
        prompt: 'Kiểm tra lại mình hiểu đúng câu hỏi chưa',
        phrase: '**Just to make sure I understand, you\u2019re asking…** how I would scale the search?',
      },
      {
        id: 'ih-not-sure',
        prompt: 'Khi không chắc câu trả lời',
        phrase: '**I\u2019m not 100% sure, but my guess is…** that an index on that column would help.',
        tip: 'Nói phần mình biết, đừng im lặng.',
      },
      {
        id: 'ih-example',
        prompt: 'Dẫn vào một ví dụ',
        phrase: '**For example, in my project…** I used a queue to process the tasks in order.',
      },
      {
        id: 'ih-check',
        prompt: 'Kết thúc câu trả lời',
        phrase: '**Does that answer your question?**',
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
