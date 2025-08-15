# NodeWave Todo – Clean Basecode (Next.js + TS)

- Next.js App Router + TypeScript
- Tailwind (tiny shadcn-style UI)
- React Query, Zod, Zustand, Axios, clsx, date-fns, Sonner

## Run

pnpm i  # or yarn / npm
cp .env.example .env
# set: NEXT_PUBLIC_API_BASE_URL=https://fe-test-api.nwappservice.com
pnpm dev

Endpoints assumed:
- POST /auth/login
- POST /auth/register
- GET/POST/PATCH/DELETE /todos
- GET /admin/todos
