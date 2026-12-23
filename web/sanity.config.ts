// Sanity Studio, ingebouwd in de site op /admin (@sanity/astro).
import {defineConfig} from 'sanity'
import {presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'
import {linkField} from 'sanity-plugin-link-field'
import {statistiek} from './src/lib/sanity/statistiek/statistiek'
import {handleiding} from './src/lib/sanity/handleiding/handleiding'
import manual from './docs/handleiding.md?raw'
import manualGeneral from './docs/handleiding-general.md?raw'
import {metBestandsgrootte} from './src/lib/sanity/sanity-bestandsgrootte'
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
    statistiek({site: 'vintagefurniturecollective.com', taal: 'en'}),
    handleiding({inhoud: [manual, manualGeneral], taal: 'en'}),
    linkField({linkableSchemaTypes: ['page', 'person']}),
  ],
  schema: {types: metBestandsgrootte(schemaTypes, {taal: 'en'}), templates: creatableTemplates},
  document: {actions: singletonActions},
})
