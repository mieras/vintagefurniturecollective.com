# Changelog

Alle noemenswaardige wijzigingen aan dit project. Nieuwste bovenaan.
Format gebaseerd op [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).

Categorieën: **Toegevoegd**, **Gewijzigd**, **Opgelost**, **Verwijderd**, **Beveiliging**, **Onderhoud**.

Eerdere wijzigingen (vóór oktober 2026) staan alleen in de git-geschiedenis.

## [Unreleased]

## [2026-12-23]

### Toegevoegd
- `/robots.txt` en `/llms.txt` (samenvatting, pagina's en veelgestelde vragen uit Sanity) volgens `_standards/SEO.md`.
- Site Settings met tabbladen General, Header, Footer, Analytics, SEO en AI. Nieuw te bewerken: bedrijfsgegevens, footertekst, titelpatroon, inleiding voor AI-assistenten en of AI-modellen op de inhoud mogen trainen.
- Site Settings → Header: zelf kiezen welke pagina's in de bovenbalk staan. Leeg = geen links.
- SEO-tabblad op pagina's en companies: titel, beschrijving, deelafbeelding en verbergen voor zoekmachines.
- Tabblad *Analytics* in de Studio en Umami op de site, zonder cookies. Staat uit tot het website-ID in Site Settings staat; telt alleen op het echte domein.
- Site Settings → Analytics: naast Umami ook Plausible en Google Analytics, met optioneel Google Ads. Alleen Google zet de cookiebanner aan; Ads is apart te weigeren.
- Studio: waarschuwing bij beelden boven 5 MB; boven 20 MB kun je niet publiceren.
- Kliks op links tellen mee in de statistiek: waarop, waar op de pagina en waar naartoe. Zonder cookies en zonder e-mailadressen.
- Tekstpagina's uit *Pages* (bv. `/rent`) met een groot beeld boven de tekst. Ze waren onleesbaar: zwarte tekst op de zwarte footer.
- Tabblad *Manual* in de Studio: handleiding voor de redactie, in het Engels.
- `web/scripts/sanity/site-settings-2026-12.ts`: zet de oude instellingen over naar de nieuwe velden.

### Gewijzigd
- Homepage: de twee companies staan naast elkaar, op mobiel onder elkaar. De horizontale scroll is weg.
- De Studio is onderdeel van de site op `/admin` (was los, op vfc.sanity.studio). Nieuwe indeling: Companies, Pages, Events, FAQ, Brands, Ticker en Site Settings. Site Settings en de homepage kun je niet per ongeluk verwijderen of dupliceren.
- Een pagina kan geen adres meer krijgen dat de site zelf gebruikt (`admin`, `api`, `company`, `404`).
- `/sitemap.xml` komt direct uit Sanity in plaats van uit de build; de oude sitemap-adressen verwijzen door.
- Gestructureerde data (JSON-LD) heeft nu ook een beschrijving, afbeelding en een `WebSite`-blok.
- De kaartlink in de header komt uit Site Settings.
- Oude velden in Site Settings staan alleen-lezen onder *Old fields*, tot de nieuwe versie live staat.

### Opgelost
- Company-pagina's wezen met hun canonical naar de homepage, waardoor zoekmachines ze als kopie zagen. Elke pagina heeft nu een eigen canonical, beschrijving, deeltitel en deelafbeelding.
- De 404-pagina staat op `noindex`.

### Verwijderd
- Map `studio/` en de variabelen `SANITY_STUDIO_PREVIEW_URL` en `PUBLIC_SANITY_STUDIO_URL`.
- `@operationnation/sanity-plugin-schema-markup` (werkt niet met Sanity 6): vervangen door een eigen type met dezelfde velden.

### Onderhoud
- `@types/node` staat vast in `package.json`. Het kwam mee via andere pakketten en viel weg in de PR's van Dependabot, waardoor hun previews niet bouwden.
- Dependabot: `groq` gaat samen met de Sanity-pakketten; `@types/node` blijft op 22, net als Node.
- `@astrojs/sitemap` verwijderd.
- Astro 6 → 7, Sanity 5 (site) en 3 (Studio) → 6, React 19.3, Node 22.23.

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
