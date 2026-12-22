import {defineDocuments, defineLocations} from 'sanity/presentation'
import type {PresentationPluginOptions} from 'sanity/presentation'

// Koppelt documenten aan routes in web/src/pages
export const resolve: PresentationPluginOptions['resolve'] = {
  // Welk document hoort bij de geopende URL (opent het automatisch in de editor)
  mainDocuments: defineDocuments([
    {route: '/', filter: `_type == "page" && pageType == "homepage"`},
    {route: '/company/:slug', filter: `_type == "person" && slug.current == $slug`},
    {route: '/:slug', filter: `_type == "page" && slug.current == $slug`},
  ]),
  // Op welke pagina's een document te zien is ("Used on x pages")
  locations: {
    page: defineLocations({
      select: {title: 'title', slug: 'slug.current', pageType: 'pageType'},
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Untitled',
            href: doc?.pageType === 'homepage' ? '/' : `/${doc?.slug}`,
          },
        ],
      }),
    }),
    person: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (doc) => ({
        locations: [
          {title: doc?.title || 'Untitled', href: `/company/${doc?.slug}`},
          {title: 'Home', href: '/'},
        ],
      }),
    }),
    siteSettings: defineLocations({
      message: 'Wordt op alle pagina’s gebruikt',
      tone: 'positive',
    }),
  },
}
