# HB — THE BUILD LAB · Backend API

Express + Node.js API for the HB — THE BUILD LAB portfolio and its admin console.
It exposes public project/dev-log endpoints and JWT-protected admin endpoints for
managing projects, contact messages, and dev-log content.

The API intentionally starts with **no portfolio content**. Projects, messages,
and dev-log entries are empty until an admin creates them.

## Requirements

- Node.js 18.18 or newer
- npm
- MongoDB 6+ (optional)
- SMTP account (optional)

## Setup

```powershell
cd hb-build-lab\backend
npm install
Copy-Item .env.example .env
# Edit .env, then:
npm run dev    # node --watch
# or
npm start
```

The API listens on `http://localhost:4000` by default. Health check:

```powershell
Invoke-RestMethod http://localhost:4000/api/health
```

## Environment variables

| Variable | Required | Default | Notes |
| --- | --- | --- | --- |
| `NODE_ENV` | No | `development` | `production` enables secure cookies and strict secret checks. |
| `PORT` | No | `4000` | HTTP port. |
| `MONGODB_URI` | No | empty | Empty/unset runs the in-memory fallback. |
| `ADMIN_EMAIL` | Prod | dev default | Admin login email. |
| `ADMIN_PASSWORD` | Prod | dev default | Admin login password (hashed in memory at startup). |
| `JWT_SECRET` | Prod | dev-only secret | Must be at least 32 characters in production. |
| `SMTP_HOST` | No | empty | SMTP server hostname. Email notifications are skipped when unset. |
| `SMTP_PORT` | No | `587` | Port `465` enables implicit TLS automatically. |
| `SMTP_USER` | No | empty | SMTP username. |
| `SMTP_PASS` | No | empty | SMTP password. |
| `MAIL_FROM` | No | `HB Build Lab <no-reply@hblab.local>` | Sender address. |
| `CLIENT_ORIGIN` | No | Dev: `http://localhost:5173,http://localhost:4173` | Comma-separated allowed CORS origins. Set the exact deployed frontend origin in production. |
| `CONTACT_RATE_LIMIT_MAX` | No | `5` | Contact submissions allowed per window. |
| `CONTACT_RATE_LIMIT_WINDOW` | No | `15` | Window size in minutes. |

### Admin credentials warning

- In development, if `ADMIN_EMAIL`/`ADMIN_PASSWORD` are omitted, the API generates
  a temporary password, logs it once at startup and disables nothing else.
- In production, **both variables must be set** or admin login is disabled.
- The admin account exists only in memory (there is no admin collection). Change
  the environment values and restart to rotate credentials.
- Never commit `.env` or reuse the development password anywhere public.

## MongoDB and in-memory fallback

- With `MONGODB_URI` set, projects, contact messages, and dev-log content are
  stored in MongoDB. The connection is established before the server listens.
- With `MONGODB_URI` empty, the API uses `utils/store.js` (process memory).
  **All data is lost on restart.** This is useful for local development, demos,
  and tests only.
- In development, a failed MongoDB connection falls back to memory with a loud
  warning. In production, a failed connection stops startup instead of silently
  losing data.
- The admin account is always in-memory and comes from environment variables.

Example MongoDB URI:

```text
MONGODB_URI=mongodb://127.0.0.1:27017/hb_build_lab
```

Create indexes automatically on first write, or run:

```powershell
node -e "const m=require('mongoose');require('./config/env');m.connect(process.env.MONGODB_URI).then(async()=>{await m.connection.db.collection('projects').createIndex({slug:1},{unique:true});await m.disconnect();})"
```

## Email notifications

When `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` are set, each contact submission
sends an HTML + plain-text notification to `ADMIN_EMAIL` (falling back to
`SMTP_USER`). The submitter is set as `Reply-To`.

If SMTP is not configured, the message is still stored and a log line is written.
Mail failures never break the request. For Gmail, use an app password, not your
account password.

## API

All JSON responses use a consistent envelope:

```json
{ "ok": true, "data": {} }
{ "ok": true, "data": [], "meta": { "total": 0 } }
{ "ok": false, "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [] } }
```

`GET /api/health` is the exception and returns the health object directly.

### Public

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | `{status,timestamp,uptime,mongo,service}` |
| GET | `/api/projects` | List projects. Query: `category`, `featured=true\|false`, `q`. |
| GET | `/api/projects/:slug` | Get one project by slug. |
| GET | `/api/devlog` | Get dev-log content (`intro`, `sections`, `entries`, `updatedAt`). |
| POST | `/api/contact` | Submit a contact message. Rate limited. |

### Authentication

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/auth/login` | `{email,password}` → sets `hb_admin_token` httpOnly cookie. |
| POST | `/api/auth/logout` | Clears the cookie. |
| GET | `/api/auth/me` | Returns the current admin `{email}`. Requires auth. |

Protected requests accept either the `hb_admin_token` cookie or
`Authorization: Bearer <token>`. Tokens expire after 7 days.

### Admin protected

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/projects` | Create project. Slug is generated from the title when omitted. |
| PUT | `/api/projects/:id` | Update project by id or slug. |
| DELETE | `/api/projects/:id` | Delete project by id or slug. |
| GET | `/api/contact/messages` | List messages. Query: `status`, `limit` (1–200). |
| PATCH | `/api/contact/messages/:id` | Update status: `{"status":"read"}` or `"unread"`. |
| DELETE | `/api/contact/messages/:id` | Delete a message. |
| PUT | `/api/devlog` | Replace dev-log content (full document). |

### Project payload fields

`title` (required), `slug`, `category` (`frontend|backend|fullstack|other`),
`description`, `shortDescription`, `stack[]`, `features[]`, `repoUrl`, `liveUrl`,
`screenshots[]`, `architecture`, `problem`, `whyBuilt`, `frontendImplementation`,
`backendImplementation`, `databaseDesign`, `challenges[]`, `solutions[]`,
`learnings[]`, `featured`, `order`.

### Dev-log payload shape

```json
{
  "intro": "Optional short introduction",
  "sections": [
    { "title": "Section", "body": "Text", "items": ["item"], "order": 0 }
  ],
  "entries": [
    {
      "date": "2026-01-01",
      "title": "Entry title",
      "summary": "What changed",
      "tags": ["api"],
      "link": "https://example.com"
    }
  ]
}
```

`PUT /api/devlog` replaces the full document; omitted `sections`/`entries`
default to empty arrays.

## Security notes

- Passwords are compared with bcrypt (cost 12); the admin password is never stored
  in plain text or returned by the API.
- The auth cookie is `httpOnly`, `SameSite=Strict`, and `Secure` in production.
  Serve the API over HTTPS in production.
- Helmet is enabled; `crossOriginResourcePolicy` and
  `crossOriginEmbedderPolicy` are disabled so a separately hosted frontend can
  consume API responses and media.
- CORS is restricted to the comma-separated `CLIENT_ORIGIN` allow-list and allows credentials.
- Contact submissions are rate limited and include a `website` honeypot field.
  Filled honeypots are accepted and discarded.
- Request bodies are limited to 32 KB and validated with Zod.
- Project mutations, message reads/updates/deletes, and dev-log writes all pass
  through `requireAdmin`.
- Error responses do not expose stack traces in production.
- Keep `JWT_SECRET` long, random, unique per environment, and out of source
  control. Rotate it (and admin credentials) if leaked.
- Logout clears the cookie. Because JWTs are stateless, a token copied before
  logout remains valid until its 7-day expiry; rotate `JWT_SECRET` to invalidate
  all existing sessions.
- Put the API behind a reverse proxy/load balancer that terminates TLS and sets
  `X-Forwarded-*`; Express is configured to trust one proxy hop.

## Project structure

```text
backend/
  config/        env.js, db.js
  controllers/   auth, contact, project, devlog, health
  middleware/    auth, error, rateLimit, validate
  models/        Project, Message, DevLog
  routes/        auth, contact, projects, devlog, health
  services/      admin, mailer
  utils/         store, response, slug, cookies, serialize
  server.js
```

## Testing / embedding the app

`server.js` exports the Express app and only listens when run directly, so it can
be required by tests:

```js
process.env.NODE_ENV = 'test';
const app = require('./server');
module.exports = app;
```

The app does not connect to MongoDB or initialize the admin until
`app.start()` is called. In tests you can call `start()` explicitly or mount the
exported app in a test HTTP client.
