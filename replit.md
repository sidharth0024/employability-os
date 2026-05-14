# Employability OS

An AI Employability Intelligence Ecosystem — a production-grade platform that evaluates technical skills, communication, GitHub presence, resume quality, and professional readiness to tell students whether they are interview-ready before recruiters do.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/employability-os run dev` — run the frontend (port 20584)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind CSS v4 + shadcn/ui
- API: Express 5 with pino structured logging
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (zod/v4), drizzle-zod
- API codegen: Orval (from OpenAPI spec → React Query hooks + Zod schemas)
- Charts: Recharts
- Routing: Wouter
- Animations: Framer Motion (minimal, professional)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — source of truth for all API contracts
- `lib/db/src/schema/` — Drizzle ORM table definitions (one file per domain)
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — generated Zod schemas for server validation (do not edit)
- `artifacts/api-server/src/routes/` — Express route handlers (one file per domain)
- `artifacts/employability-os/src/pages/public/` — public marketing pages (Landing, About, Features, Pricing, Blog, ApiDocs)
- `artifacts/employability-os/src/pages/auth/` — authenticated platform pages (Dashboard, Report, Assessment, etc.)
- `artifacts/employability-os/src/components/layout/` — AppLayout (sidebar + top navbar)

## Architecture decisions

- **Demo user pattern**: All API routes use a hard-coded `DEMO_USER_ID = 1` to skip authentication for the MVP. The demo user is seeded on startup.
- **OpenAPI-first**: Every endpoint is defined in `openapi.yaml` before implementation. Generated hooks are the only way the frontend calls the API.
- **Domain-split schemas**: Each DB domain (users, assessments, reports, resume, github, communication, interviews, roadmap, jobs, notifications) lives in its own schema file for maintainability.
- **Dual-surface routing**: Public marketing routes (`/`, `/about`, `/pricing`, etc.) and authenticated platform routes (`/dashboard`, `/report`, etc.) share one Vite app with wouter for routing and a conditional layout component.
- **Seeded realistic data**: The demo user has a complete assessment, AI report, GitHub analysis, roadmap, job matches, and notifications pre-seeded so the platform feels alive on first load.

## Product

- **Public Website**: Landing page, About, Features, Pricing, Blog, API Docs
- **Onboarding**: Multi-step profile setup with GitHub/LinkedIn/Resume integration
- **Dashboard**: Readiness score (74/100), breakdown cards, radar chart, interview risk forecast
- **AI Report**: Executive summary, strengths/weaknesses, interview failure forecast, skill gap analysis, communication metrics, resume findings, GitHub highlights, improvement roadmap
- **Resume Intelligence**: ATS simulation, keyword analysis, AI rewrite suggestions
- **GitHub Intelligence**: Repo scoring (complexity, architecture, documentation, recruiter attractiveness), commit heatmap
- **Communication Lab**: Voice session recording with filler word analysis, pacing, confidence scoring
- **Mock Interviews**: HR, Technical, Startup, Aggressive modes with adaptive question banks
- **Skill Map**: Current vs target level visualization across 15+ skills
- **Career Roadmap**: 4-week structured improvement plan with task completion tracking
- **Job Match**: Compatibility-scored job listings with skill gap breakdown
- **Analytics**: Readiness history, skill progress, overview stats
- **Admin Panel**: Platform-wide stats, user directory, flagged resume moderation

## User preferences

- Professional, serious design — Stripe/Linear aesthetic, dark graphite theme
- Minimal motion, strong typography hierarchy, data-driven UI
- No emojis in the UI

## Gotchas

- After any OpenAPI spec change: run codegen (`pnpm --filter @workspace/api-spec run codegen`) before touching routes or frontend
- After schema changes: run `pnpm --filter @workspace/db run push` to apply to dev DB
- Do not restart the frontend workflow while the design subagent is running — it will show broken imports
- The API server must be restarted after adding new routes (build step is required)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
