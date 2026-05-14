# Employability OS

AI Employability Intelligence Ecosystem

## Stack
- React 19 + Vite + Tailwind CSS v4 + shadcn/ui
- Express 5 + Drizzle ORM + PostgreSQL
- TypeScript 5.9, pnpm workspaces

## Setup
```
pnpm install
pnpm --filter @workspace/db run push
pnpm --filter @workspace/api-server run dev
pnpm --filter @workspace/employability-os run dev
```

Requires DATABASE_URL env var (PostgreSQL).
