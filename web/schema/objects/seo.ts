// SEO-velden voor elk document met een eigen URL (_standards/SANITY.md §2).
import {defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'

export const seoType = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  icon: SearchIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'Empty = the title of the page.',
      validation: (rule) => rule.max(60).warning('Search engines show about 60 characters'),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      description: 'Empty = the intro of the page, or the default description from Site Settings.',
      validation: (rule) => rule.max(160).warning('Search engines show about 155 characters'),
    }),
    defineField({
      name: 'image',
      title: 'Share image',
      type: 'image',
      options: {hotspot: true},
      description:
        'Shown when someone shares a link, cropped to 1200 × 630. Empty = the image of the page, or the default from Site Settings.',
    }),
    defineField({
      name: 'noindex',
      title: 'Hide from search engines',
      type: 'boolean',
      initialValue: false,
      description: 'Also leaves the page out of the sitemap and /llms.txt.',
    }),
  ],
})
