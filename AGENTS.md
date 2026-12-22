# AGENTS.md: vintagefurniturecollective.com

Instructies voor AI-agents (Claude Code, Cursor, Codex) en ontwikkelaars die aan dit project werken.
Lees eerst `README.md` voor context en `CHANGELOG.md` voor recente wijzigingen.

## Project
- Klant: Vintage Furniture Collective · Bedrijf: MIERAS
- Stack: Astro 6 (SSR, `@astrojs/netlify`) in `web/`, Sanity Studio in `studio/`, Node 22 (zie `web/.nvmrc`)

## Werkwijze
- Werk nooit direct op `main`. Branch vanaf `staging` → PR naar `staging` → deploy preview → merge. Naar `main` alleen gebundelde releases en hotfixes, volgens `~/Code/_standards/DEPLOY.md` (elke productiedeploy kost Netlify-credits).
- Branchnamen: `feat/…`, `fix/…`, `chore/…`, `docs/…`.
- Commit nooit `.env`-bestanden of tokens. Nieuwe variabelen: naam toevoegen aan `.env.example` en de README.
- Variabelen met `PUBLIC_` komen in de browser terecht: nooit voor tokens.

## Documentatie bijhouden (verplicht)
- Elke wijziging die je commit: voeg een regel toe onder `## [Unreleased]` in `CHANGELOG.md`.
- Bij een release (`staging → main`): zet `[Unreleased]` om naar een datumkop.
- Verandert setup, env, stack of deploy? Werk `README.md` bij.

## Conventies
- Moderne CSS: custom properties, OKLCH-kleuren, logical properties, container queries waar zinvol.
- Toegankelijkheid: WCAG 2.2 AA. Semantische HTML, focus-states, `prefers-reduced-motion` respecteren.
- AVG: geen tracking of third-party embeds zonder consent.
- Sanity: site-instellingen, SEO-velden en Visual Editing volgens `~/Code/_standards/SANITY.md`.
- SEO en AI readiness (meta, JSON-LD, sitemap, robots, `llms.txt`) volgens `~/Code/_standards/SEO.md`.

## Projectspecifiek
- Monorepo: `web/` (front-end, Netlify-site `vintagefurniturecol` met base directory `web`) en `studio/` (Sanity Studio, deploy met `npm run deploy` in `studio/`). Een wijziging alleen in `studio/` start geen Netlify-build.
- `sanity` loopt uiteen: `web/` gebruikt 5.x, `studio/` 3.x. Trek ze gelijk in een update-ronde (`~/Code/_standards/UPDATES.md`).
- Openbare repo: geen persoonsgegevens, prijzen of klantafspraken in code, docs of PR's. `main` en `staging` zijn beschermd: wijzigingen alleen via een PR.
- Visual Editing volgens `~/Code/_standards/SANITY.md` §3: haal content altijd op via `loadQuery()` in `web/src/utils/sanity.ts`. Gebruik `stegaClean()` voor waarden in de `<head>`, in URL's en in vergelijkingen.
- De Studio staat los van de site (vfc.sanity.studio). Zet nieuwe routes ook in `studio/lib/resolve.ts` en in de sitemap-query in `web/astro.config.mjs`.
