# NodeAuth — Minimal Node.js Authentication

A short, modern authentication API using Express, Drizzle (Postgres/Supabase), JWTs and bcrypt.

Features
- Signup / Signin (passwords hashed with bcrypt)
- JWT issuance and cookie delivery
- Input validation with Zod
- Drizzle ORM for Postgres (works with Supabase)

Quick Start
1. Install:

```bash
npm install
```

2. Create a `.env` with:

```env
PORT=3000
DATABASE_URL="postgresql://<user>:<pw>@<host>:<port>/postgres"
JWT_SECRET=your_jwt_secret
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-supabase-key
NODE_ENV=development
```

3. Run in dev:

```bash
npm run dev
# Server: http://localhost:3000
```

API (examples)
- POST /api/auth/signup — body: `{ name, email, password, role }` — returns created user + token
- POST /api/auth/signin — body: `{ email, password }` — returns user + token

Quick curl example
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","password":"password123"}'
```

Notes
- Keep `.env` out of version control. Use strong `JWT_SECRET` in production and `NODE_ENV=production` for secure cookies.
- If using Supabase, confirm `DATABASE_URL` points to the same project you inspect in the dashboard.

License: MIT
