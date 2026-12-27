# Krizbuck AI

A real-time cricket match centre with a simulated live match, fan predictions, chat, match questions, news headlines and real match score cards.

## Features


- **Demo match:** Pune Panthers v Mumbai Mariners, simulated ball by ball and sent over WebSocket
- **Predictions:** guess the runs in the next over and climb the leaderboard
- **Fan chat:** limited to 5 messages per 10 seconds
- **Ask the match:** questions answered from the stored ball data
- **Accounts:** sign up and log in with token authentication, plus an admin role
- **News:** cricket headlines from the BBC Sport RSS feed
- **Match cards:** real scores from CricketData, refreshed at most every 15 minutes
- **Responsive design:** headline marquee, hover and focus effects, reduced-motion support

## Tech stack

| Part | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js 20+, `ws` |
| Database | PostgreSQL (Neon) |
| AI | Groq, or another OpenAI-compatible API |

## Setup

1. Install the packages:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill it in.
3. Start the server:
   ```bash
   node --env-file=.env server.js
   ```
4. Open `http://localhost:3000` (or the port you set in `PORT`).

### Environment variables

| Name | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Long random text used to sign login tokens |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin account created at startup |
| `LLM_API_KEY`, `LLM_MODEL` | AI provider key and model name |
| `LLM_URL` | Optional. Defaults to Groq |
| `CRICKET_API_KEY` | Optional. Free key from [cricketdata.org](https://cricketdata.org) |
| `PORT` | Optional. Defaults to 3000 |

Never commit `.env`.

## Project structure

```
├── public/
│   ├── index.html      Page and browser script
│   ├── style.css       Colours and layout
│   └── motion.css      Animations, hover and focus
├── server.js           HTTP API, WebSocket, database
├── cricket.js          Match simulator and statistics
├── llm.js              AI provider client
├── news.js             BBC Sport headlines
├── scores.js           CricketData score cards
├── cricket.test.js     Simulator tests
├── news.test.js        News feed tests
└── ARCHITECTURE.md     Design decisions and limits
```

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Server status |
| POST | `/api/auth/signup`, `/api/auth/login` | Accounts |
| GET | `/api/matches` | Demo match details |
| GET | `/api/matches/demo/balls?since=0` | Ball history |
| GET | `/api/matches/demo/leaderboard` | Prediction leaderboard |
| GET | `/api/matches/demo/chat` | Recent messages |
| POST | `/api/matches/demo/chat` | Send a message (login needed) |
| POST | `/api/matches/demo/predictions` | Predict an over (login needed) |
| POST | `/api/matches/demo/ask` | Ask the match (login needed) |
| POST | `/api/matches/demo/simulate` | Bowl a ball (admin only) |
| GET | `/api/news` | Cricket headlines |
| GET | `/api/scores` | Real match scores |

WebSocket: `/ws?matchId=demo&since=0`

## Tests

```bash
npm test
```

## Limitations

- The Pune Panthers v Mumbai Mariners match is simulated, not real cricket.
- Real score cards are summaries, not ball-by-ball coverage.
- Ask the match covers the current innings only.
- There are no separate schedule, teams or rankings pages yet.
- Rate limits are held in memory and reset when the server restarts.

## AI usage

Claude generated the first version of the code and docs, and later the redesign, news feed and score cards. (Add your own changes and tests here.)

## Author

**M Srinu Chawan**
[GitHub](https://github.com/SrinuChawan) · [LinkedIn](https://linkedin.com/in/srinu-chawan-b042143a1)
