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

const compact = (value: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined && v !== null && v !== ''))

const transaction = client.transaction()
let changes = 0
for (const doc of docs) {
  const schema = doc.schemaMarkup?.[0]
  const values = {
    organisation: compact({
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
    }),
    footer: {note: 'Visits are by appointment only.'},
    analytics: {dienst: 'geen'},
    titleTemplate: `%s • ${doc.title}`,
    allowAiTraining: true,
  }
  const missing = Object.fromEntries(
    Object.entries(values).filter(([key]) => doc[key] === undefined),
  )
  console.log(`\n${doc._id}:`, Object.keys(missing).length ? JSON.stringify(missing, null, 2) : 'niets te doen')
  if (!Object.keys(missing).length) continue
  changes++
  // ifRevisionID: stopt als iemand het document intussen heeft aangepast
  transaction.patch(doc._id, (patch) => patch.setIfMissing(missing).ifRevisionId(doc._rev))
}

if (!write) console.log('\nProefdraaien: er is niets geschreven. Schrijven: voeg "-- --write" toe.')
else if (changes) {
  await transaction.commit()
  console.log(`\n${changes} document(en) bijgewerkt.`)
}
