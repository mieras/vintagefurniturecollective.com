# AGENTS.md: vintagefurniturecollective.com

Instructies voor AI-agents (Claude Code, Cursor, Codex) en ontwikkelaars die aan dit project werken.
Lees eerst `README.md` voor context en `CHANGELOG.md` voor recente wijzigingen.

## Project
- Klant: Vintage Furniture Collective · Bedrijf: MIERAS
- Stack: Astro 7 (SSR, `@astrojs/netlify`) en Sanity 6 (Studio op `/admin`), allebei in `web/`, Node 22 (zie `web/.nvmrc`)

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
- AVG en consent volgens `~/Code/_standards/CONSENT.md`: statistiek via de site-instellingen, banner alleen bij Google Analytics, embeds pas na een klik.
- Sanity: site-instellingen, SEO-velden en Visual Editing volgens `~/Code/_standards/SANITY.md`.
- SEO en AI readiness (meta, JSON-LD, sitemap, robots, `llms.txt`) volgens `~/Code/_standards/SEO.md`.

## Projectspecifiek
- Alles staat in `web/` (Netlify-site `vintagefurniturecol`, base directory `web`). Schema's in `web/schema/`, Studio-indeling in `web/src/lib/sanity/structure.ts`.
- Eén dataset (`production`) voor live, staging, previews en lokaal: een wijziging in de Studio op staging is een wijziging in de echte content. Verander of verwijder geen velden die de live versie nog leest.
- Sanity blijft op 6.x (`sanity-plugin-link-field` vraagt minimaal 6.28), gelijk met Lagado en Narwal. Nieuw icoon of nieuwe plugin in de Studio: ook in `optimizeDeps.include` in `astro.config.mjs`.
- De homepage houdt haar oorspronkelijke document-ID (niet `page-home`), zie `structure.ts`. Het type voor companies heet `person`.
- `overrides` in `package.json`: `@astrojs/language-server` op 2.16, want met 2.17 loopt `astro check` vast.
- Openbare repo: geen persoonsgegevens, prijzen of klantafspraken in code, docs of PR's. `main` en `staging` zijn beschermd: wijzigingen alleen via een PR.
- Visual Editing volgens `~/Code/_standards/SANITY.md` §3: haal content altijd op via `loadQuery()` in `web/src/utils/sanity.ts`. Gebruik `stegaClean()` voor waarden in de `<head>`, in URL's en in vergelijkingen.
- Zet nieuwe routes ook in `web/src/lib/sanity/resolve.ts`, in de sitemap-query (`getSitemapEntries` in `web/src/utils/sanity.ts`), in `web/src/pages/llms.txt.ts` en in `RESERVED_SLUGS` in `web/schema/documents/page.ts`.
- Handleiding in de Studio: `web/docs/handleiding.md` (deze site) en `web/docs/handleiding-general.md` (Engelse versie van `algemeen.md` uit `_standards`, zelf bijwerken). Verander je het contentmodel, werk dan de handleiding bij. Een commit met alleen `*.md` start geen build: de tekst gaat mee met de volgende deploy.
- `handleiding.tsx`, `statistiek.tsx` en `sanity-bestandsgrootte.ts` komen uit `_standards` (`add-handleiding.sh`, `add-statistiek.sh`, `IMAGES.md` §4): hier niet aanpassen.
- Statistiek (`web/src/lib/analytics.ts`, `consent.ts`): Umami, Plausible of Google Analytics met optioneel Google Ads, gekozen in Site Settings. Gelijk met Narwal. Alleen Google zet de cookiebanner aan. Kliks op links telt `clicks.ts`; geef een knop met een algemene tekst een eigen naam met `data-click`. Komt er een embed (video, kaart), regel dan eerst toestemming volgens `~/Code/_standards/CONSENT.md`.
