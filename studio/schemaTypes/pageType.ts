import {defineField, defineType, defineArrayMember} from 'sanity'
import {requiredLinkField} from 'sanity-plugin-link-field'

import {DocumentIcon} from '@sanity/icons'

export const pageType = defineType({
  name: 'page',
  title: 'Pages',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().error('A title is required'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required().error('A slug is required'),
    }),
    defineField({
      name: 'pageType',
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
              options: {
                hotspot: true,
              },
            }),
            defineField({
              name: 'video',
              title: 'Video URL',
              type: 'url',
            }),
          ],
        }),
        defineField({
          name: 'intro',
          title: 'Intro',
          type: 'array',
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
      title: 'Rich Content Block',
      type: 'array',
      of: [{type: 'block'}],
      hidden: ({parent}) => parent?.pageType === 'homepage',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'pageType',
    },
  },
})
