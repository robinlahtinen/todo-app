# Todo App

A full‑stack Todo application built with Next.js 15 (App Router), React 19, and TypeScript. It features a simple
MVC‑style backend (controllers/services) using Next.js API routes, Prisma ORM with SQLite (default) for persistence,
JWT-based authentication, Zod validation, Tailwind CSS v4 for styling, and Vitest for testing.

## Features

- Create, list, update, and delete todos per user
- Authentication with email/password (JWT stored in httpOnly cookie)
- Authorization enforced on API routes
- Model–View–Controller structure for backend code clarity
- Validation with Zod
- Prisma ORM with SQLite (easy local dev) and migration support
- Tailwind CSS v4
- Basic security headers via Next.js middleware
- Unit tests with Vitest

## Tech Stack

- Next.js 15.5.2 (App Router)
- React 19, TypeScript 5
- Prisma 5 with SQLite (default)
- Zod, bcryptjs, jsonwebtoken, cookie
- Tailwind CSS v4
- Vitest (and Supertest ready for API testing)

## Requirements

- Node.js 18.18+ (or 20+ LTS recommended)
- npm (or pnpm/yarn/bun if you prefer; examples use npm)

## Getting Started

1) Clone and install

- git clone <repo-url>
- cd todo-app
- npm install

2) Configure environment

- Copy .env.example to .env
- Update values as needed:
    - DATABASE_URL="file:./dev.db" (default SQLite file)
    - JWT_SECRET="replace-with-a-strong-random-secret"

3) Initialize the database

- npx prisma generate
- npx prisma migrate dev --name init
    - Alternatively, npm run prisma:generate and npm run prisma:migrate

4) Run the development server

- npm run dev
- Open http://localhost:3000
- You’ll be redirected to /login or /todos depending on your session

5) Create an account

- Visit http://localhost:3000/register and create a user
- You will be signed in automatically, then redirected to /todos

## Scripts

- npm run dev – start Next.js dev server (Turbopack)
- npm run build – build for production (Turbopack)
- npm run start – start the production server
- npm run lint – run ESLint
- npm run test – run Vitest test suite
- npm run prisma:generate – generate Prisma client
- npm run prisma:migrate – run a dev migration (creates/updates DB)
- npm run db:push – push schema to DB without creating a formal migration

## Environment Variables

See .env.example for the full list.

- DATABASE_URL: Prisma connection string. Default uses SQLite (file:./dev.db). Swap to Postgres/MySQL/etc. as needed and
  update prisma/schema.prisma accordingly.
- JWT_SECRET: Secret key used to sign JWT tokens. Use a long, random value in production.

## Database

- Prisma schema: prisma/schema.prisma
- Generated client: node_modules/@prisma/client
- Default provider is SQLite for local development convenience.
- To use another database (e.g., PostgreSQL):
    - Update datasource provider and DATABASE_URL
    - Run npm run prisma:migrate to create migrations

## API Overview

All endpoints live under /app/api and return JSON. Authentication uses an httpOnly cookie named token.

Auth

- POST /api/auth/register – body: { email, password } → creates user and sets a session cookie
- POST /api/auth/login – body: { email, password } → sets session cookie
- GET /api/auth/me – returns { user } if authenticated
- POST /api/auth/logout – clears session cookie

Todos (requires auth)

- GET /api/todos – list todos for the current user
- POST /api/todos – body: { title } → create
- PATCH /api/todos/:id – body: { title?, completed? } → update
- DELETE /api/todos/:id – remove

Validation

- Zod schemas in src/server/validation enforce request shapes.

## Frontend Pages

- /login – sign in form
- /register – sign up form
- /todos – todo list UI (add, toggle, delete)
- / – redirects to /login or /todos based on session

## Architecture

- app/ – Next.js App Router pages and API route handlers
    - app/api/** – route handlers call controllers
- src/server/controllers – thin request handlers (Auth, Todo)
- src/server/services – core business logic (User, Todo)
- src/server/validation – Zod schemas
- src/server/utils – helpers (JWT, crypto, env)
- src/server/db – Prisma client instance
- prisma/schema.prisma – data models (User, Todo)
- middleware.ts – security headers
- tests/ – Vitest test suites

This follows a simple MVC approach on the server:

- Controller parses/validates input and handles HTTP concerns
- Service performs domain logic and data access via Prisma

## Styling

- Tailwind CSS v4 configured in app/globals.css

## Testing

- Unit tests: npm test
- Add new tests under tests/*.test.ts

## Production

- Ensure proper environment variables (especially JWT_SECRET and DATABASE_URL)
- Build and run:
    - npm run build
    - npm run start
- Cookies are set with secure: true automatically in production
- Note: SQLite is fine for small demos. For production, switch to a managed DB (Postgres/MySQL) and run migrations.

## Security Notes

- JWT stored in httpOnly cookie (sameSite=lax). In production, cookies are secure.
- Basic security headers are applied by middleware.ts
- Do not commit your real .env file or secrets

## Contributing

Contributions are welcome! To contribute:

1) Fork the repo and create a feature branch
2) Install deps and ensure you can run the app locally
3) Add tests for your changes (npm test)
4) Run linters (npm run lint) and format as needed
5) Open a pull request with a clear description and rationale

Coding guidelines

- Keep components and services small and focused
- Prefer functional, clear code over cleverness
- Use TypeScript types thoughtfully
- Validate input with Zod in controllers

## Troubleshooting

- Prisma errors: ensure DATABASE_URL is correct and run npm run prisma:migrate
- JWT errors: ensure JWT_SECRET is set in .env
- CSS not applied: ensure Tailwind is installed and app/globals.css is imported in app/layout.tsx

## License

CC0
