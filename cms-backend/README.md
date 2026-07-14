# ACYM CMS — Backend

Standalone Node.js/Express + MongoDB API for managing the Ajegunle City Youth Marathon website's content: hero/home settings, participant categories, "Get Involved" cards, About sub-pages, resource/training articles, the blog, the donate page, contact/footer info, and an image/media library.

This is a plain Node project — it is **not** part of any monorepo tooling. Copy this folder anywhere and run it on its own.

## Requirements

- Node.js 18+
- A MongoDB database (local install or a hosted service such as MongoDB Atlas)

## Setup

```bash
cd cms-backend
npm install
cp .env.example .env
```

Edit `.env`:

- `MONGODB_URI` — your MongoDB connection string. Replace the database name at the end with whatever you want to call it, e.g. `mongodb://127.0.0.1:27017/acym_cms` or an Atlas URI like `mongodb+srv://user:pass@cluster.mongodb.net/acym_cms`.
- `PORT` — port the API listens on (default `4000`).
- `CORS_ORIGIN` — the URL of your admin frontend (e.g. `http://localhost:5173`, or your deployed frontend's URL).
- `JWT_SECRET` — a long random string used to sign admin login tokens.
- `ADMIN_USERNAME` / `ADMIN_PASSWORD` — the admin login created the first time you seed the database. Change the password after your first login (there's no in-app password change screen yet, so update it directly in the database or re-run the seed with a new password against a fresh database).

## First run

Seed the database with an admin account and the current live site copy (so the CMS starts populated instead of empty):

```bash
npm run seed
```

Then start the API:

```bash
npm run dev    # auto-restarts on file changes
# or
npm start      # plain node
```

The API is now available at `http://localhost:4000/api` (or whatever `PORT` you set). Check `GET /api/health` to confirm it's running.

## API overview

All list/detail `GET` routes are public (so a public-facing site can read content directly). Every create/update/delete route requires an `Authorization: Bearer <token>` header obtained from `/api/auth/login`.

| Content | Routes |
| --- | --- |
| Admin auth | `POST /api/auth/login`, `GET /api/auth/me` |
| Home/Hero settings | `GET /api/site-settings`, `PUT /api/site-settings` |
| Participant categories | `GET/POST /api/category-cards`, `PUT/DELETE /api/category-cards/:id` |
| Get Involved cards | `GET/POST /api/get-involved-cards`, `PUT/DELETE /api/get-involved-cards/:id` |
| About sub-pages | `GET /api/about-pages`, `GET/PUT /api/about-pages/:slug` |
| Resource articles | `GET /api/resource-articles`, `GET/PUT /api/resource-articles/:slug` |
| Blog posts | `GET/POST /api/blog-posts`, `GET/PUT/DELETE /api/blog-posts/:id` |
| Donate page | `GET /api/donate-page`, `PUT /api/donate-page` |
| Contact & footer info | `GET /api/contact-info`, `PUT /api/contact-info` |
| Media library | `GET/POST /api/media` (multipart `file` field), `DELETE /api/media/:id` |

About-page slugs: `general_info`, `category_of_participant`, `how_to_register`, `routes_and_map`, `prizes`.
Resource-article slugs: `health_tips`, `nutrition_tips`, `training_tips`, `beginners_tips`, `regular_runners_tips`.

Uploaded images are stored on disk under `uploads/` and served at `/uploads/<filename>`. When you move the backend to another host, make sure that folder is writable and persisted (or swap in an external storage service — not included here).

## Notes for self-hosting

- This backend does not host or proxy the frontend; run `cms-frontend` separately and point it at this API's URL via its own `VITE_API_URL` env var.
- Nothing here is deployed for you — install Node and MongoDB (or point at a hosted MongoDB) on whatever server or platform you choose, then run `npm start` behind your own process manager (pm2, systemd, Docker, etc.) and reverse proxy (nginx, Caddy, etc.) with HTTPS.
