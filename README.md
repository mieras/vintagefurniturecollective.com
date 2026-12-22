# vintagefurniturecollective.com

> Website van Vintage Furniture Collective: Astro-front-end met Sanity Studio.

| | |
|---|---|
| **Klant** | Vintage Furniture Collective |
| **Bedrijf** | MIERAS |
| **Live** | https://vintagefurniturecollective.com |
| **Netlify** | team All This (wordt van MIERAS), site `vintagefurniturecol` (base directory `web`) |
| **Repo** | [github.com/mieras/vintagefurniturecollective.com](https://github.com/mieras/vintagefurniturecollective.com) (openbaar) |

## Structuur

```
web/      Astro-front-end (SSR op Netlify), zie web/README.md
studio/   Sanity Studio, zie studio/README.md
```

## Visual Editing

De Studio (https://vfc.sanity.studio, tabblad *Visual Editor*) laadt de site in een iframe met concepten. De Studio roept `/api/preview` aan met een tijdelijk secret; de site zet dan een ondertekende cookie (12 uur geldig). Bezoekers zien altijd de gepubliceerde versie. Uitleg en tests: `~/Code/_standards/SANITY.md` §3.

| Variabele | Waar | Wat |
|---|---|---|
| `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` | `web/.env`, Netlify | Sanity-project en dataset |
| `SANITY_API_READ_TOKEN` | `web/.env`, Netlify (secret, alle contexts) | Token met rol Viewer, alleen op de server. Wordt ingebakken bij de build |
| `SANITY_STUDIO_PREVIEW_URL` | `studio/.env`, optioneel | Andere site in de Visual Editor, bv. staging. Leeg laten bij `npm run deploy` |

## Deploy

### Branches

| Branch | Deploy | URL |
|---|---|---|
| `main` | Productie | https://vintagefurniturecollective.com |
| `staging` | Branch deploy (goedgekeurde features, nog niet live) | https://staging--vintagefurniturecol.netlify.app |
| PR's | Deploy preview | link in de PR |

Features gaan via een PR naar `staging`. Naar `main` alleen gebundelde releases (PR `staging → main`) en hotfixes. Commits met alleen documentatie (`*.md`, `.github/`) starten geen build. Zie `~/Code/_standards/DEPLOY.md`.

Netlify: team All This, site [`vintagefurniturecol`](https://app.netlify.com/projects/vintagefurniturecol).
