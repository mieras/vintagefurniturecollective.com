# Changelog

Alle noemenswaardige wijzigingen aan dit project. Nieuwste bovenaan.
Format gebaseerd op [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).

Categorieën: **Toegevoegd**, **Gewijzigd**, **Opgelost**, **Verwijderd**, **Beveiliging**, **Onderhoud**.

Eerdere wijzigingen (vóór oktober 2026) staan alleen in de git-geschiedenis.

## [Unreleased]

### Toegevoegd
- `/robots.txt` en `/llms.txt` (samenvatting, pagina's en veelgestelde vragen uit Sanity) volgens `_standards/SEO.md`.

### Gewijzigd
- `studio/sanity.cli.ts`: `studioHost` staat vast op `vfc`, zodat `npm run deploy` niet om een adres vraagt.

### Opgelost
- Company-pagina's wezen met hun canonical naar de homepage, waardoor zoekmachines ze als kopie zagen. Elke pagina heeft nu een eigen canonical, beschrijving, deeltitel en deelafbeelding.
- De 404-pagina staat op `noindex`.

## [2026-12-22]

### Toegevoegd
- Visual Editing in de Studio (tabblad *Visual Editor*) volgens `_standards/SANITY.md`: concepten en klikbare overlays, alleen met een ondertekende cookie en alleen in de iframe van de Studio.
- `/admin` stuurt door naar de Studio (vfc.sanity.studio).

### Gewijzigd
- Company-pagina's en losse pagina's komen nu van de server in plaats van uit de build: publicaties staan binnen 5 minuten live zonder nieuwe build (CDN-cache). Onbekende adressen geven een 404.
- Deploy-workflow volgens `_standards/DEPLOY.md`: features via PR naar `staging` (branch deploy op `staging--vintagefurniturecol.netlify.app`), gebundelde releases naar `main`. `main` en `staging` zijn beschermd: wijzigingen alleen via een PR.
- `netlify.toml`: geen build bij commits met alleen documentatie of alleen `studio/`; build met `npm ci`.
- Footer: "website by mieras.xyz" in plaats van allthis.digital.

### Verwijderd
- `?preview=true` en `PUBLIC_SANITY_VISUAL_EDITING_ENABLED`; de site-instellingen worden niet meer in de serverlog geschreven.

### Onderhoud
- Repo verhuisd naar `mieras` en openbaar; pakketnaam van `web/` is nu `vintagefurniturecollective.com`.
- `.github/dependabot.yml`: wekelijkse updates naar `staging`, gegroepeerd (Astro, Sanity, minor/patch), voor `web/` en `studio/`.
- `AGENTS.md`, `CLAUDE.md` en `CHANGELOG.md` toegevoegd; deploy-sectie in `README.md`.
