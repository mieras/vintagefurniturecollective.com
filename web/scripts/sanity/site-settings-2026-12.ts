// Zet de oude velden van Site Settings over naar de nieuwe. Voegt alleen toe: bestaande velden
// blijven staan, want de vorige versie van de site leest ze nog.
//
//   npx sanity exec scripts/sanity/site-settings-2026-12.ts --with-user-token             (proefdraaien)
//   npx sanity exec scripts/sanity/site-settings-2026-12.ts --with-user-token -- --write
//
// Maak eerst een back-up: npx sanity dataset export production <bestand buiten de repo>
import {getCliClient} from 'sanity/cli'

const write = process.argv.includes('--write')
const client = getCliClient({apiVersion: '2025-02-19'}).withConfig({useCdn: false})

const docs = await client.fetch<Record<string, any>[]>(
  `*[_id in ["siteSettings", "drafts.siteSettings"]]`,
  {},
  {perspective: 'raw'},
)
if (!docs.length) throw new Error('Site Settings niet gevonden')

const transaction = client.transaction()
let changes = 0
for (const doc of docs) {
  const schema = doc.schemaMarkup?.[0]
  const values: Record<string, unknown> = {
    organisation: {
      businessType: schema?.type,
      street: doc.address,
      postalCode: schema?.address?.postalCode,
      city: schema?.address?.addressLocality,
      region: schema?.address?.addressRegion,
      country: schema?.address?.addressCountry,
      mapUrl: schema?.hasMap,
      latitude: schema?.geo?.latitude,
      longitude: schema?.geo?.longitude,
      phone: schema?.telephone,
    },
    footer: {note: 'Visits are by appointment only.'},
    analytics: {dienst: 'geen'},
    titleTemplate: `%s • ${doc.title}`,
    allowAiTraining: true,
  }
  // Per veld, zodat een al ingevuld veld blijft staan en de rest toch meekomt
  const missing: Record<string, unknown> = {}
  const parents: Record<string, object> = {}
  for (const [key, value] of Object.entries(values)) {
    const nested = typeof value === 'object' && value !== null
    if (nested) parents[key] = {}
    const fields = nested ? Object.entries(value) : [['', value] as const]
    for (const [name, fieldValue] of fields) {
      const current = name ? doc[key]?.[name] : doc[key]
      if (current == null && fieldValue != null && fieldValue !== '')
        missing[name ? `${key}.${name}` : key] = fieldValue
    }
  }
  console.log(`\n${doc._id}:`, Object.keys(missing).length ? JSON.stringify(missing, null, 2) : 'niets te doen')
  if (!Object.keys(missing).length) continue
  changes++
  // ifRevisionId: stopt als iemand het document intussen heeft aangepast
  transaction.patch(doc._id, (patch) =>
    patch.setIfMissing(parents).setIfMissing(missing).ifRevisionId(doc._rev),
  )
}

if (!write && changes) {
  // De API rekent de wijziging door zonder te schrijven
  const results = await transaction.commit({dryRun: true, returnDocuments: true})
  for (const {_id, organisation, footer, analytics, titleTemplate, allowAiTraining} of results as Record<string, any>[])
    console.log('\nResultaat', _id, JSON.stringify({organisation, footer, analytics, titleTemplate, allowAiTraining}, null, 2))
}
if (!write) console.log('\nProefdraaien: er is niets geschreven. Schrijven: voeg "-- --write" toe.')
else if (changes) {
  await transaction.commit()
  console.log(`\n${changes} document(en) bijgewerkt.`)
}
