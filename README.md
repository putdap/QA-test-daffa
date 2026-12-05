# Quality Net Platform

A two-service application with a Rails API and React web app.

```
.
├── api/         # Ruby on Rails, PostgreSQL, Redis/Sidekiq
├── web/         # React 18 + TypeScript + Vite
└── assessment/  # Audit, quality-system, and release evidence
```

## Run locally

1. Start PostgreSQL and Redis.
2. Follow [`api/README.md`](api/README.md) to configure and start the API on port 3001.
3. Follow [`web/README.md`](web/README.md), then run `npm install` and `npm run dev` in `web/`.

The web app runs on `http://localhost:5173` and expects `http://localhost:3001/api/v1` unless overridden by `VITE_API_BASE_URL`.

## Quality commands

```bash
npm --prefix web ci --ignore-scripts
npm --prefix web run build
node scripts/quality-net.mjs
```

Workflow and release gates are in [`.github/workflows/quality.yml`](.github/workflows/quality.yml).
