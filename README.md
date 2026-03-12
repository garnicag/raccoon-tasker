# Raccoon Tasker

Full-stack task manager built as a technical assessment. Node/Express backend, Next.js frontend, all in a pnpm monorepo.

## Tech Stack

**Backend:** Node.js + TypeScript, Express, Prisma + SQLite, Zod, Swagger/OpenAPI  
**Frontend:** Next.js, TypeScript, Tailwind CSS, Radix UI, React Hook Form + Zod

## Getting Started

You'll need Node 18+ and pnpm installed.

```bash
pnpm install       # install dependencies
pnpm db:migrate    # set up the database
pnpm dev           # run both services
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- API Docs: http://localhost:3001/api-docs

## Architecture

The backend follows a clean layered structure — `routes → controllers → services → repositories` — mostly because it makes each piece testable on its own and keeps business logic out of the request handlers. Nothing revolutionary, just a pattern that works.

A few notable choices:

**SQLite + Prisma** — zero infrastructure to set up, which made sense for this context. Migrating to Postgres later just means swapping `DATABASE_URL` and the provider in `schema.prisma`.

**Zod on both ends** — same schemas on the frontend and backend, so validation rules stay in sync. React Hook Form connects to them via `@hookform/resolvers`.

**Monorepo** — single repo for both services means shared types and one command to run everything.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/tasks` | List tasks (with filters) |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks/stats` | Get statistics |
| GET | `/api/tasks/:id` | Get task by ID |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

Full interactive docs at http://localhost:3001/api-docs

## Trade-offs

- **SQLite** doesn't handle concurrent writes at scale, but it's a one-line change to swap in Postgres when needed thanks to Prisma.
- **No auth** deliberately out of scope, but it's necessary if this app goes to production.
- **Client-side filter state** is simple and it works, though moving filters into URL params would make them shareable and bookmarkable.
- **Single page layout** — a `/tasks/:id` detail route would be a natural next feature.

## Working with AI

I used Claude Code to scaffold the project, giving it the key features (SQLite, Prisma, Radix UI, monorepo structure) upfront. Got a fully wired monorepo, with the Prisma schema, Express routes, Radix components, and Next.js App Router page all connected.

Where it struggled was in the details. I had to manually fix things like routes, frontend and some backend logic. The code is structured in a way that makes testing straightforward, but due to time limitations I did not have the opportunity to implement tests.

Overall it was a solid accelerator for getting to a working prototype fast, but it's not a replacement for actually reading the code it generates. I would recommend using it as a starting point, but to always review the code it generates to ensure it's doing what you want.