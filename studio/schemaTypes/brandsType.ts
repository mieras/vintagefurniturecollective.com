import {defineField, defineType} from 'sanity'
import {TagIcon} from '@sanity/icons'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

export const brandsType = defineType({
  name: 'brands',
  title: 'Brands',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Brand Name',
      type: 'string',
      validation: (rule) => rule.required().error('A brand name is required'),
    }),
    defineField({
      name: 'isVisible',
      title: 'Visible',
      type: 'boolean',
      initialValue: true,
      description: 'Toggle to show or hide the brand',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3, // Set the number of rows to 3
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    orderRankField({type: 'brands'}), // Voeg de orderRank field toe
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'isVisible',
      media: 'logo',
    },
    prepare(selection) {
      const {title, subtitle, media} = selection
      return {
        title,
        subtitle: subtitle ? 'Visible' : 'Hidden',
        media,
      }
    },
  },
})
