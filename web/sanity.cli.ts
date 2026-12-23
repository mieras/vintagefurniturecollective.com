// Voor `npx sanity …` (dataset export, cors, enz.). De Studio zelf zit in de site: geen `sanity deploy`.
import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {projectId: 'nl7tgkbc', dataset: 'production'},
})
