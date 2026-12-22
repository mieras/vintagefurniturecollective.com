import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'

import {presentationTool} from 'sanity/presentation'

import {structure} from './src/structure'
import {schema} from './schemaTypes'
import {resolve} from './lib/resolve'
import {schemaMarkup} from '@operationnation/sanity-plugin-schema-markup'
import {linkField} from 'sanity-plugin-link-field'
import {HelpCircleIcon, TagIcon, AsteriskIcon, CogIcon} from '@sanity/icons'

// Lokale Studio → lokale site, vfc.sanity.studio → live site. Met
// SANITY_STUDIO_PREVIEW_URL kies je een andere, bv. staging.
const isLocalStudio = typeof location !== 'undefined' && location.hostname === 'localhost'
const SANITY_STUDIO_PREVIEW_URL =
  process.env.SANITY_STUDIO_PREVIEW_URL ||
  (isLocalStudio ? 'http://localhost:4321' : 'https://vintagefurniturecollective.com')

export default defineConfig({
  name: 'VFC', // <- Dit is wat je ziet linksboven
  title: 'Vintage Furniture Collective',
  projectId: 'nl7tgkbc',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S, context) => {
        const defaultList = S.documentTypeListItems().filter((listItem) => {
          const id = listItem.getId()
          return id ? !['faq', 'brands', 'tickerItem', 'siteSettings'].includes(id) : false
        })

        return S.list()
          .title('Content')
          .items([
            ...defaultList,
            S.divider(),
            // Orable Items
            orderableDocumentListDeskItem({
              type: 'faq',
              title: 'Frequently Asked Question',
              icon: HelpCircleIcon,
              createIntent: true,
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: 'brands',
              title: 'Brands',
              icon: TagIcon,
              createIntent: true,
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: 'tickerItem',
              title: 'Ticker',
              icon: AsteriskIcon,
              createIntent: true,
              S,
              context,
            }),
            S.divider(),
            // Site Settings
            S.listItem()
              .title('Site Settings')
              .icon(CogIcon)
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
          ])
      },
    }),
    structureTool({
      structure: (S, context) => structure(S, context),
    }),
    presentationTool({
      resolve,
      title: 'Visual Editor',
      previewUrl: {
        origin: SANITY_STUDIO_PREVIEW_URL,
        // web/src/pages/api/preview* zet de preview-cookie
        previewMode: {
          enable: '/api/preview',
          disable: '/api/preview/disable',
        },
      },
    }),
    schemaMarkup(),
    linkField({
      linkableSchemaTypes: ['page', 'person'],
    }),
  ],
  schema: {
    types: schema,
  },
})
