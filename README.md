# social-scheduler

Schedule social posts across **mock** platform APIs (Twitter, LinkedIn, Mastodon) with an AI caption stub on the backend. React UI + Express API.

Built to sketch a multi-platform posting flow without OAuth keys or rate limits.

## Run

Terminal 1 — API:

```bash
cd server && npm install && npm start
```

Terminal 2 — UI:

```bash
cd client && npm install && npm run dev
```

Open http://localhost:3000. The Vite dev server proxies `/api` to port 4000.

## API

| Endpoint | Description |
|----------|-------------|
| `GET /api/platforms` | Supported platforms |
| `GET /api/posts` | List scheduled posts |
| `POST /api/posts` | `{ content, platforms[], scheduledAt? }` |
| `POST /api/posts/:id/publish` | Push via mock publishers |
| `POST /api/ai/caption` | `{ topic, tone }` → stub caption |

## Layout

```
server/src/
  index.js           Express routes
  store.js           in-memory queue
  platforms/mock.js  fake publishers
  ai/caption.js      caption stub
client/src/
  App.jsx            scheduler UI
```

## Tests

```bash
cd server && npm test
cd client && npm test
```

## License

MIT — see [LICENSE](LICENSE).
