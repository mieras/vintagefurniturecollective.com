import {defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

export const companyType = defineType({
  name: 'person',
  title: 'Companies',
  type: 'document',
  icon: UserIcon,
  groups: [
    {name: 'details', title: 'Details'},
    {name: 'links', title: 'Links'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: ['details', 'links'],
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      group: ['details', 'links'],
      validation: (rule) => rule.required().error('A slug is required'),
      hidden: ({document}) => !document?.title,
    }),
    defineField({
      name: 'name',
      type: 'string',
      group: 'details',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      group: 'details',
    }),
    defineField({
      name: 'intro',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [],
          lists: [],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
          },
        },
      ],
      group: 'details',
    }),
    defineField({
      name: 'info',
      type: 'array',
      of: [{type: 'block'}],
      group: 'details',
    }),
    defineField({
      name: 'mail',
      type: 'string',
      group: 'links',
    }),
    defineField({
      name: 'instagram',
      type: 'url',
      group: 'links',
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'name',
      media: 'image',
    },
  },
})
