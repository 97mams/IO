# Sary — image sharing

A minimal image sharing app built with:

- **TanStack Start** + **TanStack Router** (full-stack React, file-based routing)
- **TanStack Query** with SSR integration (`@tanstack/react-router-ssr-query`) and `@convex-dev/react-query`
- **Convex** for the database, file storage and HTTP download endpoint
- **shadcn/ui** (Tailwind CSS v4, Radix primitives, lucide icons)
- **Zod** for input validation (shared between client and server)

## Routes

- `/` — landing page
- `/images` — the image gallery (upload, browse, download, delete)

## Getting started

Requires **Node.js 22+** (see `.nvmrc`).

```bash
nvm use            # optional, if you use nvm
pnpm install
cp .env.local.example .env.local
pnpm dev
```

`pnpm dev` starts the Convex CLI (it will ask you to log in and create a
deployment on first run) and the Vite dev server on http://localhost:3000.
The Convex CLI writes `VITE_CONVEX_URL` into `.env.local` automatically.

Open http://localhost:3000/images to use the gallery.

## How uploads work

1. The client asks Convex for a short-lived upload URL (`images.generateUploadUrl`).
2. The file is POSTed directly from the browser to Convex file storage.
3. The client saves the metadata with `images.save` — validated with Zod.
4. The gallery query is invalidated and the new image appears.

Downloads go through a Convex HTTP action (`GET /download/:storageId`) that
sets `Content-Disposition: attachment`, so the browser saves the file instead
of opening it in a new tab.
