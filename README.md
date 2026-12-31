# lisaknipfer.com

Lisa Knipfer's personal site — a little home for what she's reading, what she's listening to, and the things she loves. Built with [TanStack Start](https://tanstack.com/start), React 19, Tailwind CSS v4, and Biome.

The site is inherited from [alexknipfer.com](https://github.com/alexknipfer/alexknipfer.com) (same stack, routing, theme, and Spotify plumbing) with a warmer plum-and-pink design and a reading shelf instead of a project list.

## Running locally

```bash
pnpm install
pnpm dev
```

The dev server runs on http://127.0.0.1:3000 (Spotify rejects `localhost` redirect URIs).

## Spotify

The "Recently listening" section reads from the Spotify Web API (`/me/player/recently-played`). Add these to `.env` (or `.env.local`):

```bash
SPOTIFY_CLIENT_ID=...
SPOTIFY_CLIENT_SECRET=...
SPOTIFY_REFRESH_TOKEN=...   # needs the user-read-recently-played scope
```

See `.env.example` for a template.

Without valid credentials the section shows a friendly empty state; the rest of the site is unaffected.

To preview the section with sample tracks instead of calling Spotify:

```bash
SPOTIFY_MOCK=true pnpm dev
```

> Refresh tokens can be revoked or rotated (for example when the same account re-authorizes). If the section goes empty, generate a fresh token with `pnpm spotify:auth`:
>
> 1. In the Spotify developer dashboard, add `http://127.0.0.1:8888/callback` to the app's redirect URIs.
> 2. Run `pnpm spotify:auth` and approve access in the browser.
> 3. Copy the printed `SPOTIFY_REFRESH_TOKEN` into `.env` and the Vercel project, then restart the dev server.

## Content

Everything except Lisa's name is placeholder content for now:

- `src/lib/site.ts` — name, role, location, nav links, placeholder social profiles
- `src/lib/books.ts` — current read, progress, and the "up next" shelf
- `src/lib/spotify/mock-tracks.ts` — sample tracks used with `SPOTIFY_MOCK=true`

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Dev server on http://127.0.0.1:3000 |
| `pnpm build` / `pnpm start` | Production build / run it |
| `pnpm test` | Vitest |
| `pnpm typecheck` | TypeScript |
| `pnpm check` | Biome lint + format check |
| `pnpm generate-routes` | Regenerate `src/routeTree.gen.ts` |
| `pnpm spotify:auth` | Authorize Spotify and print a fresh refresh token |

Deployed on Vercel (`vercel.json`, Nitro). Set the Spotify variables in the Vercel project.
