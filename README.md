# vintagefurniturecollective.com

> Website van Vintage Furniture Collective: Astro-front-end met Sanity Studio.

| | |
|---|---|
| **Klant** | Vintage Furniture Collective |
| **Bedrijf** | All This |
| **Live** | https://vintagefurniturecollective.com |
| **Netlify** | team All This, site `vintagefurniturecol` (base directory `web`) |
| **Repo** | [github.com/astrobuildclub/vintagefurniturecollective.com](https://github.com/astrobuildclub/vintagefurniturecollective.com) |

## Structuur

```
web/      Astro-front-end (SSR op Netlify), zie web/README.md
studio/   Sanity Studio, zie studio/README.md
```

## Deploy

### Branches

| Branch | Deploy | URL |
|---|---|---|
| `main` | Productie | https://vintagefurniturecollective.com |
| `staging` | Branch deploy (goedgekeurde features, nog niet live) | https://staging--vintagefurniturecol.netlify.app |
| PR's | Deploy preview | link in de PR |

Features gaan via een PR naar `staging`. Naar `main` alleen gebundelde releases (PR `staging → main`) en hotfixes. Commits met alleen documentatie (`*.md`, `.github/`) starten geen build. Zie `~/Code/_standards/DEPLOY.md`.

Netlify: team All This, site [`vintagefurniturecol`](https://app.netlify.com/projects/vintagefurniturecol).
