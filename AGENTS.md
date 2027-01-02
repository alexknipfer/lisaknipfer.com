<!-- intent-skills:start -->

## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:

- Run `pnpm --silent intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `pnpm --silent intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.
<!-- intent-skills:end -->

Note: use `pnpm intent` (the `package.json` script), not `pnpm exec intent`.
`@tanstack/devtools-vite` publishes a stray `bin/intent.js` that shadows the real CLI, so the
script invokes `@tanstack/intent` by path.

# lisaknipfer.com — TanStack Start

Lisa Knipfer's personal site: a hero, a Spotify "recently listening" section with a now playing
widget, and a currently-reading shelf. All copy and content except Lisa's name is placeholder.

## Stack

- React 19 + TanStack Start / TanStack Router (file-based routes in `src/routes`)
- TanStack Query wired to the router via `@tanstack/react-router-ssr-query`
- Vite 8, Nitro (Vercel preset auto-detected on Vercel)
- Tailwind CSS v4 (CSS-first config in `src/styles.css`, class-based dark mode, dark by default)
- Biome (lint + format), Vitest (unit tests), pnpm
- `vite-plugin-svgr` (SVG → React via `?react`), `@fontsource/monaspace-krypton`
  (headings) + `@fontsource/monaspace-neon` (body), `@vercel/analytics`, `clsx`

## Scripts

`pnpm dev` (port 3000) · `pnpm build` · `pnpm start` · `pnpm preview` · `pnpm test` ·
`pnpm typecheck` · `pnpm check` / `lint` / `format` · `pnpm generate-routes`

## Structure

```
src/
  routes/
    __root.tsx           document shell, head (favicon/manifest), ThemeProvider, Nav, Footer, Analytics
    index.tsx            /  — hero, RecentlyListening, CurrentlyReading
    sitemap[.]xml.ts     GET /sitemap.xml
  components/
    Nav.tsx              floating pill → blurred bar, mobile drawer with anchors
    RecentlyListening/   Spotify now playing widget + recent grid + query hooks
    CurrentlyReading/    current book card + "up next" shelf
    BookCover.tsx        decorative CSS-gradient book covers
    Footer.tsx, Heading.tsx, SectionHeader.tsx, MenuIcon.tsx, ThemeSwitchButton.tsx
  lib/
    site.ts              SITE_URL, name/role/location, nav items, placeholder profiles
    books.ts             mock reading shelf
    seo.ts               per-route meta helper
    theme.tsx            light/dark provider + no-flash bootstrap script
    middleware.ts        server fn middleware (spotifyClientMiddleware → context.spotifyClient)
    spotify-auth.server.ts  refresh-token → access-token exchange
    spotify/             API client, server fns, pure mappers
  env/env.server.ts      optional, validated server env (@t3-oss/env-core + zod)
  types/spotify.ts       Spotify Web API types
  assets/icons/          SVGs imported as components: `import X from "#/assets/icons/x.svg?react"`
public/                  favicon.svg, site.webmanifest, robots.txt, static/images/avatar.svg
```

Imports use `#/*` → `src/*` (package.json `imports`).

## Data fetching

Fetch through TanStack Query, not `useEffect` + `useState`.

- Server logic lives in `createServerFn` (`src/lib/**/*.functions.ts`); call it from a `queryFn`.
- The Spotify client is created by `spotifyClientMiddleware` and exposed as
  `context.spotifyClient`. The middleware and handler both degrade gracefully: a missing,
  revoked, or rate-limited token returns `null` and the UI renders an empty state.
- Query options live next to the consuming hook (`recentlyPlayedQueryOptions` in
  `src/components/RecentlyListening/useRecentlyPlayed.ts`) and are reused rather than duplicated.
- `src/router.tsx` creates a fresh `QueryClient` per router and wires SSR dehydration/hydration via
  `setupRouterSsrQueryIntegration`. Don't add another provider.

## Environment variables

Server-only (never prefix with `VITE_`), declared in `src/env/env.server.ts`. All optional so the
site renders without Spotify:

| Var                     | Purpose                                             |
| ----------------------- | --------------------------------------------------- |
| `SPOTIFY_CLIENT_ID`     | Spotify app client id                               |
| `SPOTIFY_CLIENT_SECRET` | Spotify app client secret                           |
| `SPOTIFY_REFRESH_TOKEN` | Refresh token with `user-read-recently-played` and `user-read-currently-playing` scopes |

`vite.config.ts` mirrors `.env` / `.env.local` into `process.env` for local dev and build;
`src/env/env.server.ts` also calls `process.loadEnvFile` so a local `pnpm start` picks them up.
On Vercel, set the variables in the project and no files are needed.

`pnpm spotify:auth` runs a one-time OAuth flow (redirect `http://127.0.0.1:8888/callback`) and prints
a fresh `SPOTIFY_REFRESH_TOKEN`; add that redirect URI to the Spotify app first.

## Design system

- Palette: plum surfaces, pink `primary`, lavender `secondary`. Semantic tokens in
  `src/styles.css` (`surface`, `surface-elevated`, `fg`, `fg-muted`, `fg-highlighted`, `line`,
  `primary`, `secondary`, `on-primary`) swap values under `.dark`; use them instead of raw
  gray/zinc classes. The theme follows the system color scheme by default; a manual toggle
  persists an override to `localStorage`.
- Type: Monaspace Krypton (headings) + Monaspace Neon (body) — mono type, same as
  alexknipfer.com.
- Layout: `max-w-4xl` column with side borders (`sm:border-x`) in `__root.tsx`.
- Nav: fixed floating pill that morphs into a full-width blurred bar after 20px of scroll;
  separate mobile bar with a collapsing menu. Links are router `Link`s to `/#listening` and
  `/#reading`, so hash scrolling stays client-side.
- Motion: CSS only, all disabled under `prefers-reduced-motion`. Book covers are CSS gradients,
  not images.
