# HB — THE BUILD LAB

A cinematic, route-based portfolio for **Harsh Bhushan** — Full Stack Developer and Computer Science undergraduate at KIIT University.

> Think. Engineer. Build. Repeat.

The site pairs a React/Vite frontend with an Express/MongoDB API. Every project on it is backed by a real repository or deployment, and the case studies are written from the actual source.

## Highlights

- Masked-type hero, GSAP scroll choreography and a Lenis smooth-scroll layer
- Interactive **Lab Console** (`whoami`, `stack`, `projects`, `education`, `resume`, `contact`, `sudo`)
- Command palette (`Ctrl/Cmd + K`), department sidebar and mobile navigation
- Project Lab with category filters, tilt/spotlight cards and full case studies
- Engineering Room with interactive system diagrams and keyboard-accessible tabs
- Admin dashboard for contact messages, project CRUD and the developer log
- Contact API with validation, rate limiting, honeypot and optional SMTP notification
- `prefers-reduced-motion` support and a manual motion toggle
- Accessibility, Best Practices and SEO all score **1.0** in Lighthouse

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS v4 |
| Motion | GSAP, Lenis, Framer Motion, Three.js (desktop only) |
| Backend | Node.js, Express, Mongoose, Zod |
| Auth | bcrypt, httpOnly JWT cookie |
| Email | Nodemailer (optional) |

## Structure

```text
hb-build-lab/
  frontend/        React + Vite client
    public/        Portrait, resume and project screenshots
    src/
      animations/  Reveal and magnetic controls
      components/  Navigation, command palette, diagrams, UI primitives
      data/        Site, navigation, skills, projects, experience, dev log
      hooks/       Motion preferences and command palette state
      layouts/     Persistent app shell
      pages/       One route per department plus the admin dashboard
      services/    Axios API client and admin operations
      three/       Lazily loaded ambient scene
  backend/         Express API (projects, contact, auth, dev log)
```

## Run locally

Requires Node.js 20 or newer. Use two terminals.

### 1. API

```powershell
cd hb-build-lab\backend
npm install
Copy-Item .env.example .env
npm run dev
```

API: `http://localhost:4000`

Without `MONGODB_URI`, the backend uses an in-memory store. Everything works, but messages, projects and dev-log edits reset when the process restarts.

### 2. Frontend

```powershell
cd hb-build-lab\frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`

`VITE_API_URL` defaults to `http://localhost:4000`. `VITE_CALENDLY_URL` is optional; booking only appears when it is set.

## Environment

Copy `backend/.env.example` to `backend/.env` and fill in what you need:

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | No | MongoDB Atlas connection string; omit for the in-memory store |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Production | Admin login. Never commit real credentials |
| `JWT_SECRET` | Production | Signing secret, at least 32 characters |
| `SMTP_*`, `MAIL_FROM` | No | Contact notification email |
| `CLIENT_ORIGIN` | Production | Comma-separated allowed frontend origins |

`backend/.env` is git-ignored. In production the API refuses to start the admin account without `ADMIN_EMAIL`, `ADMIN_PASSWORD` and a strong `JWT_SECRET`.

## Admin

Open `/admin` and sign in with the credentials in `backend/.env`.

Capabilities:

- Read, mark and delete contact messages
- Create, edit and delete project case studies
- Edit the structured developer log

## API summary

Public:

- `GET /api/health`
- `GET /api/projects`
- `GET /api/projects/:slug`
- `GET /api/devlog`
- `POST /api/contact`

Protected (`hb_admin_token` httpOnly cookie or Bearer token):

- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `POST /api/projects`, `PUT /api/projects/:id`, `DELETE /api/projects/:id`
- `GET /api/contact/messages`, `PATCH /api/contact/messages/:id`, `DELETE /api/contact/messages/:id`
- `PUT /api/devlog`

See `backend/README.md` for payload shapes and security notes.

## Build

```powershell
cd hb-build-lab\frontend
npm run build
```

The build aliases Rollup to its WebAssembly package (`@rollup/wasm-node`) so it works on machines whose application-control policy blocks native Rollup binaries.

## Deployment

- **Frontend:** Vercel. Set the project root to `frontend`; `frontend/vercel.json` handles SPA rewrites.
- **API:** Render or another Node host. Set every production variable and point `CLIENT_ORIGIN` at the deployed frontend.
- **Database:** MongoDB Atlas with a least-privilege user.
- **Email:** SMTP app credentials; messages are stored even when email is disabled.

Set `VITE_API_URL` to the deployed API origin before building the frontend. If it is missing, the contact form shows a clear fallback message with a direct email link.
