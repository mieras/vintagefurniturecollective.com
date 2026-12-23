# vintagefurniturecollective.com

> Website van Vintage Furniture Collective: Astro-front-end met een ingebouwde Sanity Studio.

| | |
|---|---|
| **Klant** | Vintage Furniture Collective |
| **Bedrijf** | MIERAS |
| **Live** | https://vintagefurniturecollective.com |
| **Netlify** | team All This (wordt van MIERAS), site `vintagefurniturecol` (base directory `web`) |
| **CMS** | Sanity-project `nl7tgkbc`, dataset `production`, Studio op `/admin` |
| **Repo** | [github.com/mieras/vintagefurniturecollective.com](https://github.com/mieras/vintagefurniturecollective.com) (openbaar) |

## Structuur

```
web/                    Astro 7 (SSR op Netlify)
web/sanity.config.ts    Sanity Studio 6, onderdeel van de site op /admin
web/schema/             contentmodel (documents, objects, singletons)
web/src/lib/sanity/     indeling van de Studio en koppeling met de routes
web/docs/               handleiding voor de redactie (tabblad Manual in de Studio)
web/scripts/sanity/     eenmalige scripts voor de dataset (proefdraaien is standaard)
```

## Lokaal draaien

```bash
cd web
nvm use            # Node 22, zie .nvmrc
npm ci
npm run dev        # site op http://localhost:4321, Studio op /admin
```

## Visual Editing

De Studio (https://vintagefurniturecollective.com/admin, tabblad *Visual Editor*) laadt de site in een iframe met concepten. De Studio roept `/api/preview` aan met een tijdelijk secret; de site zet dan een ondertekende cookie (12 uur geldig). Bezoekers zien altijd de gepubliceerde versie. Uitleg en tests: `~/Code/_standards/SANITY.md` §3.

| Variabele | Waar | Wat |
|---|---|---|
| `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` | `web/.env`, Netlify | Sanity-project en dataset |
| `SANITY_API_READ_TOKEN` | `web/.env`, Netlify (secret, alle contexts) | Token met rol Viewer, alleen op de server. Wordt ingebakken bij de build |

Inloggen op `/admin` werkt alleen op adressen die in Sanity bij de CORS-origins staan, met *Allow credentials*: `http://localhost:4321`, `https://*--vintagefurniturecol.netlify.app` en het eigen domein.

De oude losse Studio op https://vfc.sanity.studio blijft bereikbaar tot `/admin` live en getest is. De broncode daarvan staat in de git-geschiedenis (`studio/`).

## Statistiek

Te kiezen in de Studio: Site Settings → Analytics.

| Dienst | Cookies | Wat gebeurt er |
|---|---|---|
| Umami | Nee | Script in de `<head>`, telt alleen op het echte domein. Met de deellink staan de cijfers op het tabblad *Analytics* |
| Plausible | Nee | Script in de `<head>` |
| Google Analytics, optioneel met Google Ads | Ja | Cookiebanner en *Cookie Preferences* in de footer. Google laadt pas na toestemming en alleen op het echte domein |

## Deploy

### Branches

| Branch | Deploy | URL |
|---|---|---|
| `main` | Productie | https://vintagefurniturecollective.com |
| `staging` | Branch deploy (goedgekeurde features, nog niet live) | https://staging--vintagefurniturecol.netlify.app |
| PR's | Deploy preview | link in de PR |

Features gaan via een PR naar `staging`. Naar `main` alleen gebundelde releases (PR `staging → main`) en hotfixes. Commits met alleen documentatie (`*.md`, `.github/`) starten geen build. Zie `~/Code/_standards/DEPLOY.md`.

Netlify: team All This, site [`vintagefurniturecol`](https://app.netlify.com/projects/vintagefurniturecol).
