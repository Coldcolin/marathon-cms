# ACYM CMS — Admin Frontend

Standalone React + Vite admin dashboard for editing the Ajegunle City Youth Marathon website's content through the `cms-backend` API.

This is a plain Vite project — it is **not** part of any monorepo tooling. Copy this folder anywhere and run it on its own.

## Requirements

- Node.js 18+
- A running instance of `cms-backend` (see its README)

## Setup

```bash
cd cms-frontend
npm install
cp .env.example .env
```

Edit `.env`:

- `VITE_API_URL` — the full base URL of your `cms-backend` API, including `/api`, e.g. `http://localhost:4000/api` for local development or `https://api.yourdomain.com/api` once deployed.

## Run

```bash
npm run dev       # local dev server, default port 5173
```

Open the printed URL, then sign in with the admin username/password you configured in `cms-backend`'s `.env` and seeded with `npm run seed`.

## Build for production

```bash
npm run build      # outputs static files to dist/
npm run preview    # locally preview the production build
```

`dist/` is a plain static site — deploy it to any static host (Netlify, Vercel, S3, nginx, etc.) that can serve `index.html` for all routes (this is a single-page app using client-side routing).

## What you can edit

- **Home / Hero** — main heading, tagline, theme banner, hero image, register button, and the three homepage promo tiles.
- **Participant categories** — the division cards (Open, Corporate, VVIP/VIP, or your own).
- **Get involved** — Register / Volunteer / Media / Sponsor / Partner / Donate action cards.
- **About pages** — General info, Category of participants, How to register, Routes & map, Prizes.
- **Resources** — Health tips, Nutrition tips, Training tips, Beginners training, Regular runners training.
- **News & Updates** — blog posts (create, edit, delete, publish/unpublish).
- **Donate page** — heading, body copy, and donate button.
- **Contact & footer** — support email, address, and social links.

Images are uploaded straight from each editor and stored by the backend; nothing needs to be uploaded elsewhere first.
