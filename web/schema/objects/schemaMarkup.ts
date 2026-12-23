// Vervangt @operationnation/sanity-plugin-schema-markup (alleen Sanity 3 en React 18).
// Type- en veldnamen zijn die van de plugin, zodat de bestaande data blijft werken.
// De site maakt hier JSON-LD van in src/components/SiteSchema.astro.
import {defineArrayMember, defineField, defineType} from 'sanity'

export const localBusinessType = defineType({
  name: 'localBusiness',
  title: 'Local business',
  type: 'object',
  fields: [
    defineField({name: 'type', title: 'Type (schema.org)', type: 'string'}),
    defineField({name: 'name', type: 'string'}),
    defineField({name: 'url', title: 'URL', type: 'url'}),
    defineField({name: 'telephone', type: 'string'}),
    defineField({name: 'hasMap', title: 'Google Maps link', type: 'url'}),
    defineField({
      name: 'address',
      type: 'object',
      fields: [
        defineField({name: 'type', type: 'string', hidden: true}),
        defineField({name: 'streetAddress', type: 'string'}),
        defineField({name: 'postalCode', type: 'string'}),
        defineField({name: 'addressLocality', title: 'City', type: 'string'}),
        defineField({name: 'addressRegion', title: 'Region', type: 'string'}),
        defineField({name: 'addressCountry', title: 'Country', type: 'string'}),
      ],
    }),
    defineField({
      name: 'geo',
      title: 'Coordinates',
      type: 'object',
      fields: [
        defineField({name: 'type', type: 'string', hidden: true}),
        defineField({name: 'latitude', type: 'string'}),
        defineField({name: 'longitude', type: 'string'}),
      ],
    }),
    defineField({name: 'logo', type: 'image'}),
    defineField({name: 'image', type: 'image'}),
  ],
  preview: {select: {title: 'name', subtitle: 'type'}},
})

export const schemaMarkupType = defineType({
  name: 'schemaMarkup',
  title: 'Schema markup',
  type: 'array',
  of: [defineArrayMember({type: 'localBusiness'})],
  validation: (rule) => rule.max(1),
})
