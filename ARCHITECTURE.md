# Architecture
```mermaid
flowchart LR
  Sim[Simulator, every 2s] --> DB[(Postgres)] --> Hub[WebSocket hub] --> Fans
  Fans --> API --> DB
  API --> LLM
  Sim -.async commentary.-> LLM
```
## Data model
users, balls(seq, innings, data), predictions (unique per user, innings, over), chat.

## Decisions
- A ball is stored before it is sent. Live state is the last stored ball.
- Reconnect: live messages are queued while history after `since` loads, then duplicates are dropped.
- Commentary: template first, LLM line later. LLM lines with unknown numbers are rejected. Number words are not checked.
- Ask: the LLM only picks an intent; code computes the numbers from stored balls. Scope is the current innings.

## Limits and 100,000 fans
One process: fan-out loop and memory break first, then database reads from reconnect storms and polling.
Next: several WebSocket instances with Redis pub/sub, one separate simulator, a recent-ball cache, push leaderboard instead of polling.
Rate limits are in memory. Tokens cannot be revoked before they expire.
