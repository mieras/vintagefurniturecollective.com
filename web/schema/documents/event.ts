import {defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'

export const eventType = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
    }),
    defineField({
      name: 'dateStart',
      title: 'Date Start',
      type: 'datetime',
    }),
    defineField({
      name: 'dateEnd',
      title: 'Date End',
      type: 'datetime',
      validation: (Rule) =>
        Rule.custom((dateEnd, context) => {
          const dateStart = context.document?.dateStart as string | undefined
          if (dateEnd && dateStart && new Date(dateEnd) <= new Date(dateStart)) {
            return 'End date must be after start date'
          }
          return true
        }),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
    }),
    defineField({
      name: 'routeLink',
      title: 'Route Link',
      type: 'url',
    }),
    defineField({
      name: 'cta',
      title: 'Call to Action',
      type: 'object',
      fields: [
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
        }),
        defineField({
          name: 'link',
          title: 'Link',
          type: 'url',
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      dateStart: 'dateStart',
    },
    prepare(selection) {
      const {title, dateStart} = selection
      return {
        title: title,
        subtitle: dateStart ? new Date(dateStart).toLocaleDateString() : 'No start date',
      }
    },
  },
})
