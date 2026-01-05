# Copilot instructions for Simba Beer

Purpose: provide concise, actionable guidance so AI coding assistants become productive quickly.

Overview
- Monorepo: `frontend/` (React + Vite) and `backend/` (Bun + Express). Database: PostgreSQL + `pgvector` used for RAG operations. See `readme.md` and `backend/README.md` for high-level docs.

Key workflows (run these locally)
- Start both apps (root): `npm run dev` (calls frontend & backend per root scripts).
- Backend (preferred): use Bun in `backend/`: `cd backend && bun install && bun run dev`.
- Frontend: `cd frontend && npm install && npm run dev` (Vite dev server at :5173).
- Database setup (local): run `scripts/setup-local.sh` which uses `docker-compose.yml` to start Postgres + pgvector, copies `backend/.env.example` -> `backend/.env`, installs backend deps and runs migrations.
- Migrations: `cd backend && bun run db:migrate` (drizzle-kit also available: `bun run db:generate`, `drizzle-kit push:pg`).

Architecture notes (important files)
- `backend/src/index.ts` — Express app wiring (helmet, cors, morgan, JSON limits, error handlers).
- `backend/src/lib/config.ts` — central config and env mappings; change here for runtime flags.
- `backend/src/lib/database.ts` — Drizzle/pg connection helpers and pooling.
- `backend/src/lib/vector-operations.ts` — document/conversation services and similarity search logic (RAG glue using `pgvector`).
- `backend/src/lib/migrate.ts` — migration runner invoked by `bun run db:migrate`.
- `backend/src/routes/api.ts` — router mounting for API endpoints.
- `frontend/src/App.tsx` and `frontend/src/main.tsx` — routing, protected routes, and react-query setup.

Project-specific patterns & conventions
- Runtime: backend assumes Bun where available; fallback to `npm` is supported in `scripts/setup-local.sh`.
- Use `drizzle-orm` for typed DB operations; prefer high-level services in `vector-operations.ts` and `lib/*` over raw SQL in routes.
- Embeddings: vectors stored with `pgvector` — typical embedding dims documented in `readme.md` (e.g., 1536). Use similarity search helpers in `vector-operations.ts`.
- Logging: use `logger` exported from `backend/src/lib/logger.ts` for structured logs; avoid console.log in server code.
- Configuration: always prefer values from `backend/.env` (template at `backend/.env.example`).

Integration points & external services
- AWS S3: `@aws-sdk/client-s3` used for file uploads; code paths around `multer-s3` are in `backend` (check `src/middleware` and upload routes).
- Drizzle + Postgres + pgvector: database lives in Docker for local dev; production infra managed under `terraform/` (ECS, RDS, ALB configs).

Editing & testing guidance for AI agents
- When adding endpoints: update `backend/src/routes/api.ts`, add service logic under `backend/src/lib/`, and keep DB access in `database.ts` / `vector-operations.ts`.
- Use existing patterns: input validation currently minimal — follow existing error handling in `index.ts` and re-use `logger` + error payload shape.
- To run a quick DB connectivity test: `cd backend && bun run test:db`.

Examples
- Add a new API route: create `src/routes/myRoute.ts`, export a router, then import and mount it in `backend/src/routes/api.ts` under the main router prefix.
- Run migrations locally:

```
./scripts/setup-local.sh
cd backend
bun run db:migrate
```

When unsure
- Check `readme.md` and `backend/README.md` first for intended behavior and commands.
- Inspect `backend/src/lib/*` for canonical helpers (config, database, logger, migrations, vector ops).

What not to change without confirmation
- Terraform in `terraform/` and Docker compose settings in `docker-compose.yml` (infrastructure decisions should be reviewed).
- Database schema files under `backend/database/` and `backend/src/lib/schema.ts` — migrations must be kept in sync.

If this file is unclear or missing details, tell me which area you want expanded (local setup, backend patterns, frontend conventions, or infra/deploy).
