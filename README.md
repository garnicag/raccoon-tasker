# Raccoon Tasker — Full Stack Application

A full-stack task management system built with clean architecture principles.

## Tech Stack

### Backend
- **Node.js + TypeScript** with Express
- **Prisma ORM** + **SQLite** (zero-config database)
- **Zod** for schema validation
- **Swagger/OpenAPI** for API documentation

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** + **RadixUI** component library
- **React Hook Form** + **Zod** for form validation

### Monorepo
- **pnpm workspaces**

---

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (`npm install -g pnpm`)

### Install dependencies
```bash
pnpm install
```

### Set up the database
```bash
pnpm db:migrate
```

### Run both services
```bash
pnpm dev
```

- Backend: http://localhost:3001
- Frontend: http://localhost:3000
- API Docs: http://localhost:3001/api-docs

---

## Architecture Decisions

### Monorepo with pnpm workspaces
Single repo for backend and frontend allows sharing types and running both services with one command. pnpm workspaces keeps dependencies efficient.

### SQLite + Prisma
SQLite requires zero infrastructure setup — ideal for a technical assessment. Prisma provides type-safe queries and easy migration management. Switching to PostgreSQL only requires changing the `DATABASE_URL` and `provider` in `schema.prisma`.

### Clean Architecture (Backend)
```
routes → controllers → services → repositories
```
- **Routes**: HTTP routing and Swagger docs
- **Controllers**: Request/response handling, input parsing
- **Services**: Business logic, error types
- **Repositories**: Data access layer (Prisma queries)

This separation makes each layer testable in isolation.

### Radix UI
Radix UI components are copied into the codebase rather than installed as a package, giving full control over styling without fighting a library's opinions. Paired with Tailwind CSS and Radix UI primitives.

### Zod everywhere
Same validation schemas on both frontend and backend ensures consistent rules. React Hook Form integrates with Zod via `@hookform/resolvers`.

---

## Trade-offs

| Decision | Trade-off |
|---|---|
| SQLite | No concurrent writes at scale; trivial to swap for Postgres |
| No auth | Faster to build; not production-ready |
| Client-side filtering state | Simple; could move to URL params for shareability |
| Single page | Fast; a separate `/tasks/:id` route would add detail view |

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/tasks` | List tasks (with filters) |
| `POST` | `/api/tasks` | Create task |
| `GET` | `/api/tasks/stats` | Get statistics |
| `GET` | `/api/tasks/:id` | Get task by ID |
| `PUT` | `/api/tasks/:id` | Update task |
| `DELETE` | `/api/tasks/:id` | Delete task |

Full docs at http://localhost:3001/api-docs

---

## AI Collaboration Approach

This project was built with **Claude Code** as the primary AI agent.

### Tools used
- Claude Code — code generation

### Approach
The AI agent was given the full technical spec and key constraints (SQLite, Prisma, RadixUI, monorepo) and asked to scaffold the entire project. The human role was to:
1. Define constraints and preferences
2. Review generated code for correctness
3. Ask for adjustments when needed
4. Adjust code and design choices

### Lessons learned
- AI agents excel at boilerplate-heavy tasks (RadixUI component setup, Prisma schema, Swagger annotations)
- Specifying architecture upfront (clean architecture layers) produces better-organized code
- The agent benefits from explicit constraints (specific libraries) rather than open-ended choices
- Design decisions should be made by humans, not AI agents

---

## Reflection on AI Agent Effectiveness (TDD)

Building this with an AI agent was an interesting experience that really highlighted what these tools are good at—and where they still stumble. The agent was surprisingly great at the repetitive setup stuff. I gave it a clear spec and it gave out a fully wired monorepo on the first try, hooking up the Prisma schema, Express routes, RadixUI components, and a Next.js App Router page without me having to write all that boilerplate.

It also did a solid job sticking to the clean architecture approach (routes → controllers → services → repositories) when I explicitly told it to, and it managed to perfectly sync up the Zod validation rules between the frontend and backend.

But things got a bit messy when it came down to the details. I had to step in and fix some routing edge cases (like making sure the `stats` endpoint went before `/:id` so Express wouldn't get confused) and wrangle SQLite to handle optional date fields correctly, which the AI just didn't catch.

As for testing, the code it wrote is definitely testable, the services and controllers are decoupled nicely. But, classic AI behavior: it just skipped writing the actual tests because it was solely focused on making the app functionally "work" first.

All in all, working with the AI sped things up a ton and kept the code relatively clean, making it a pretty awesome tool for just getting a prototype up and running fast.
