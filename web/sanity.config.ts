// Sanity Studio, ingebouwd in de site op /admin (@sanity/astro).
import {defineConfig} from 'sanity'
import {presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'
import {linkField} from 'sanity-plugin-link-field'
import {schemaTypes} from './schema/index'
import {resolve} from './src/lib/sanity/resolve'
import {creatableTemplates, singletonActions, structure} from './src/lib/sanity/structure'

// De Studio draait op hetzelfde domein als de site, ook op staging en in deploy previews.
const previewOrigin = typeof location !== 'undefined' ? location.origin : 'http://localhost:4321'

export default defineConfig({
  name: 'VFC',
  title: 'Vintage Furniture Collective',
  projectId: 'nl7tgkbc',
  dataset: 'production',
  plugins: [
    structureTool({structure}),
    presentationTool({
      resolve,
      title: 'Visual Editor',
      previewUrl: {
        initial: previewOrigin,
        // src/pages/api/preview* zet de preview-cookie (_standards/SANITY.md §3)
        previewMode: {enable: '/api/preview', disable: '/api/preview/disable'},
      },
    }),
    linkField({linkableSchemaTypes: ['page', 'person']}),
  ],
  schema: {types: schemaTypes, templates: creatableTemplates},
  document: {actions: singletonActions},
})
