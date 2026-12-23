// Site-instellingen volgens _standards/SANITY.md §1.
import {defineArrayMember, defineField, defineType, type StringRule} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'
import {ADS_ID, DOMAIN, GA_ID} from '../../src/lib/analytics'

const COORDINATE = /^-?\d{1,3}\.\d+$/

// Verplicht zodra de bijbehorende dienst is gekozen
const requiredFor = (service: string, pattern: RegExp, message: string) => (rule: StringRule) =>
  rule.custom((value, {parent}) => {
    if ((parent as {dienst?: string} | undefined)?.dienst !== service) return true
    return pattern.test(value ?? '') || message
  })

// Vervangen door de velden hierboven, maar de vorige versie van de site leest ze nog.
// Weghalen mag pas als die niet meer live staat en de data is opgeruimd (SANITY.md §5).
const old = (reason: string) => ({group: 'old', readOnly: true, deprecated: {reason}})

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'header', title: 'Header'},
    {name: 'footer', title: 'Footer'},
    {name: 'analytics', title: 'Analytics'},
    {name: 'seo', title: 'SEO'},
    {name: 'ai', title: 'AI'},
    {name: 'old', title: 'Old fields'},
  ],
  fields: [
    // General
    defineField({
      name: 'title',
      title: 'Name',
      type: 'string',
      description: 'Shown in the header, on the homepage, in the footer and in search engines.',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      description: 'Shown below the name on the homepage.',
      group: 'general',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      description: 'What the collective is, in one or two sentences. Shown in the footer.',
      group: 'general',
    }),
    defineField({name: 'favicon', type: 'image', group: 'general'}),
    defineField({
      name: 'organisation',
      type: 'object',
      description:
        'The street is shown in the header and footer. Everything is passed on to search engines, so keep it the same as on Google. Empty fields are left out.',
      group: 'general',
      fields: [
        defineField({
          name: 'businessType',
          title: 'Type of business',
          type: 'string',
          initialValue: 'FurnitureStore',
          options: {
            layout: 'radio',
            list: [
              {title: 'Furniture store', value: 'FurnitureStore'},
              {title: 'Other local business', value: 'LocalBusiness'},
            ],
          },
        }),
        defineField({name: 'street', title: 'Street and number', type: 'string'}),
        defineField({name: 'postalCode', title: 'Postal code', type: 'string'}),
        defineField({name: 'city', type: 'string'}),
        defineField({name: 'region', title: 'Province', type: 'string'}),
        defineField({
          name: 'country',
          title: 'Country code',
          type: 'string',
          description: 'Two letters, for example NL.',
          validation: (rule) => rule.length(2).uppercase(),
        }),
        defineField({name: 'mapUrl', title: 'Google Maps link', type: 'url'}),
        defineField({
          name: 'latitude',
          type: 'string',
          validation: (rule) => rule.regex(COORDINATE, {name: 'coordinate'}),
        }),
        defineField({
          name: 'longitude',
          type: 'string',
          validation: (rule) => rule.regex(COORDINATE, {name: 'coordinate'}),
        }),
        defineField({
          name: 'phone',
          type: 'string',
          description: 'With country code, for example +31612345678. Not shown on the page.',
        }),
        defineField({name: 'email', type: 'string', validation: (rule) => rule.email()}),
        defineField({name: 'kvk', title: 'Chamber of Commerce number (KvK)', type: 'string'}),
        defineField({name: 'vat', title: 'VAT number', type: 'string'}),
        defineField({
          name: 'profiles',
          title: 'Profiles',
          type: 'array',
          of: [defineArrayMember({type: 'url'})],
          description:
            'Instagram, LinkedIn and so on of the collective itself, not of one company. For search engines only, not shown on the page.',
        }),
      ],
    }),

    // Header
    defineField({
      name: 'headerLinks',
      title: 'Links in the header',
      type: 'array',
      description:
        'Pages to link to in the bar at the top. Drag to change the order. Empty = no links. A page that is not published is left out.',
      group: 'header',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'page'}, {type: 'person'}],
          // weak: een pagina in de lijst blijft gewoon te depubliceren
          weak: true,
          options: {
            disableNew: true,
            filter: '_type == "person" || pageType != "homepage"',
          },
        }),
      ],
      validation: (rule) => [
        rule.unique(),
        rule.max(3).warning('More than three links take up a lot of room on a phone.'),
      ],
    }),
    // Footer
    defineField({
      name: 'footer',
      type: 'object',
      description:
        'The name and street come from the General tab. The two other columns come from Companies, the moving names from Brands.',
      group: 'footer',
      fields: [
        defineField({
          name: 'text',
          type: 'text',
          rows: 3,
          description: 'Empty = the description from the General tab.',
        }),
        defineField({
          name: 'note',
          title: 'Note below the address',
          type: 'string',
          description: 'Empty = no note.',
        }),
      ],
    }),

    // Analytics (_standards/CONSENT.md §2), gelijk met Narwal
    defineField({
      name: 'analytics',
      type: 'object',
      description:
        'Google Analytics turns on the cookie banner and only loads after consent. The other services work without cookies and need no banner.',
      group: 'analytics',
      fields: [
        defineField({
          name: 'dienst',
          title: 'Service',
          type: 'string',
          initialValue: 'geen',
          options: {
            layout: 'radio',
            list: [
              {title: 'None', value: 'geen'},
              {title: 'Umami (no cookies)', value: 'umami'},
              {title: 'Plausible (no cookies)', value: 'plausible'},
              {title: 'Google Analytics (with consent)', value: 'google'},
            ],
          },
        }),
        defineField({
          name: 'umamiId',
          title: 'Umami website ID',
          type: 'string',
          hidden: ({parent}) => parent?.dienst !== 'umami',
          validation: requiredFor('umami', /^[0-9a-f-]{36}$/i, 'Copy the website ID from Umami.'),
        }),
        defineField({
          name: 'umamiScript',
          title: 'Umami script',
          type: 'url',
          description: 'Empty = Umami Cloud.',
          hidden: ({parent}) => parent?.dienst !== 'umami',
        }),
        defineField({
          name: 'umamiDeelUrl',
          title: 'Umami share link',
          type: 'url',
          description:
            'Shows the figures in the Analytics tab of the Studio. Anyone with this link can see them.',
          hidden: ({parent}) => parent?.dienst !== 'umami',
          validation: (rule) =>
            rule.custom((url) => !url || url.includes('/share/') || 'Must contain /share/.'),
        }),
        defineField({
          name: 'plausibleDomein',
          title: 'Plausible domain',
          type: 'string',
          description: 'As entered in Plausible, for example vintagefurniturecollective.com.',
          hidden: ({parent}) => parent?.dienst !== 'plausible',
          validation: requiredFor('plausible', DOMAIN, 'Only the domain, without https://.'),
        }),
        defineField({
          name: 'plausibleScript',
          title: 'Plausible script',
          type: 'url',
          description: 'Empty = plausible.io.',
          hidden: ({parent}) => parent?.dienst !== 'plausible',
        }),
        defineField({
          name: 'googleId',
          title: 'GA4 measurement ID (G-…)',
          type: 'string',
          description: 'In Google Analytics: Admin → Data streams.',
          hidden: ({parent}) => parent?.dienst !== 'google',
          validation: requiredFor('google', GA_ID, 'Must look like G-XXXXXXXXXX.'),
        }),
        defineField({
          name: 'googleAdsId',
          title: 'Google Ads ID (AW-…)',
          type: 'string',
          description:
            'Optional, for conversions and remarketing. Adds a separate choice for advertising to the cookie banner, and asks all visitors again.',
          hidden: ({parent}) => parent?.dienst !== 'google',
          validation: (rule) =>
            rule.custom((id) => !id || ADS_ID.test(id) || 'Must look like AW-123456789.'),
        }),
      ],
    }),

    // SEO
    defineField({
      name: 'defaultPageTitle',
      title: 'Homepage title',
      type: 'string',
      group: 'seo',
      validation: (rule) => rule.max(60).warning('Search engines show about 60 characters'),
    }),
    defineField({
      name: 'titleTemplate',
      title: 'Title pattern',
      type: 'string',
      description: 'For all other pages. %s becomes the title of the page.',
      group: 'seo',
      validation: (rule) =>
        rule.custom((value) => !value || value.includes('%s') || 'Must contain %s.'),
    }),
    defineField({
      name: 'defaultPageDescription',
      title: 'Default description',
      type: 'text',
      rows: 3,
      description: 'For the homepage and pages without a description or intro of their own.',
      group: 'seo',
      validation: (rule) => rule.max(160).warning('Search engines show about 155 characters'),
    }),
    defineField({
      name: 'shareImage',
      title: 'Default share image',
      type: 'image',
      description: '1200 × 630 pixels. For pages without an image of their own.',
      group: 'seo',
    }),
    defineField({
      name: 'noindex',
      title: 'Hide the whole site from search engines',
      type: 'boolean',
      initialValue: false,
      group: 'seo',
    }),

    // AI (_standards/SEO.md §5 en §6)
    defineField({
      name: 'llmsIntro',
      title: 'Introduction for AI assistants',
      type: 'text',
      rows: 4,
      description:
        'Two or three sentences: who, what, for whom, where. Shown at the top of /llms.txt. Empty = the description from the General tab.',
      group: 'ai',
    }),
    defineField({
      name: 'allowAiTraining',
      title: 'AI models may use the content for training',
      type: 'boolean',
      initialValue: true,
      description:
        'Off = training crawlers (GPTBot, ClaudeBot, Google-Extended and others) are asked to stay away. AI search stays allowed. Not set counts as on.',
      group: 'ai',
    }),

    // Old fields
    defineField({name: 'address', type: 'string', ...old('Now under General → Organisation.')}),
    defineField({
      name: 'schemaMarkup',
      type: 'schemaMarkup',
      ...old('Now under General → Organisation.'),
    }),
    defineField({
      name: 'socialAccounts',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'name', type: 'string'}),
            defineField({name: 'url', type: 'url'}),
          ],
        }),
      ],
      ...old('The site does not use this. Accounts of the collective go under General → Organisation → Profiles.'),
    }),
    defineField({name: 'websiteUrl', type: 'url', ...old('Set in the code of the site.')}),
    defineField({name: 'language', type: 'string', ...old('The site does not use this.')}),
    defineField({name: 'timezone', type: 'string', ...old('The site does not use this.')}),
    defineField({name: 'googleAnalytics', type: 'string', ...old('The site does not use this.')}),
    defineField({name: 'googleTagManager', type: 'string', ...old('The site does not use this.')}),
    defineField({name: 'facebookPixel', type: 'string', ...old('The site does not use this.')}),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})
