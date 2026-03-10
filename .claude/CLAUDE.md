# Task Manager — Claude Code Instructions

## Project structure
- Monorepo with pnpm workspaces
- `packages/backend` — Express + TypeScript + Prisma + SQLite
- `packages/frontend` — Next.js 14 + Tailwind + radix-ui

## Key commands
- `pnpm dev` — run backend and frontend concurrently
- `pnpm db:migrate` — run Prisma migrations
- `pnpm db:studio` — open Prisma Studio

## Architecture
Backend follows clean architecture: routes → controllers → services → repositories

## Conventions
- Backend validation with Zod
- Frontend forms with React Hook Form + Zod
- Radix UI components in `src/components/ui/`
- Task-specific components in `src/components/tasks/`
- API client in `src/lib/api.ts`
