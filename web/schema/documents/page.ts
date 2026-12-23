import {defineField, defineType, defineArrayMember} from 'sanity'
import {requiredLinkField} from 'sanity-plugin-link-field'

import {DocumentIcon} from '@sanity/icons/Document'

/** Vaste routes in src/pages en de Studio: een pagina met zo'n slug is onbereikbaar. */
const RESERVED_SLUGS = ['admin', 'api', 'company', '404']

export const pageType = defineType({
  name: 'page',
  title: 'Pages',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      group: 'content',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().error('A title is required'),
    }),
    defineField({
      name: 'slug',
      group: 'content',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) =>
        rule
          .required()
          .error('A slug is required')
          .custom((slug) =>
            slug?.current && RESERVED_SLUGS.includes(slug.current)
              ? 'This address is already in use by the site.'
              : true,
          ),
    }),
    defineField({
      name: 'pageType',
      group: 'content',
      title: 'Page Type',
      type: 'string',
      options: {
        list: [
          {title: 'Homepage', value: 'homepage'},
          {title: 'Page', value: 'page'},
        ],
        layout: 'radio',
      },
      initialValue: 'page',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'hero',
      group: 'content',
      title: 'Hero',
      type: 'object',
      fields: [
        defineField({
          name: 'media',
          title: 'Media',
          type: 'object',
          fields: [
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              description: 'Large image at the top. Put the hotspot on what must stay visible.',
              options: {
                hotspot: true,
              },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alternative text',
                  type: 'string',
                  description: 'What is in the image, for people who can’t see it.',
                  hidden: ({document}) => document?.pageType === 'homepage',
                }),
              ],
            }),
            defineField({
              name: 'video',
              title: 'Video URL',
              type: 'url',
              hidden: ({document}) => document?.pageType !== 'homepage',
            }),
          ],
        }),
        defineField({
          name: 'intro',
          title: 'Intro',
          type: 'array',
          // Alleen de homepage toont dit; andere pagina's gebruiken Rich Content
          hidden: ({document}) => document?.pageType !== 'homepage',
          of: [
            defineArrayMember({
              type: 'block',
              marks: {
                annotations: [
                  {
                    name: 'link',
                    title: 'Link',
                    type: 'link',
                    validation: (rule) => rule.custom((field) => requiredLinkField(field)),
                    options: {
                      enableText: true,
                    },
                  },
                ],
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'richContent',
      group: 'content',
      title: 'Text',
      description: 'The text below the image.',
      type: 'array',
      of: [{type: 'block'}],
      hidden: ({parent}) => parent?.pageType === 'homepage',
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'pageType',
    },
  },
})
