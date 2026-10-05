import {defineField, defineType} from 'sanity'
import {HelpCircleIcon} from '@sanity/icons'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

export const faqType = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (rule) => rule.required().error('A question is required'),
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'array',
      of: [{type: 'block'}],
      validation: (rule) => rule.required().error('An answer is required'),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'General', value: 'general'},
          {title: 'Billing', value: 'billing'},
          {title: 'Technical', value: 'technical'},
        ],
      },
      validation: (rule) => rule,
    }),
    orderRankField({type: 'faq'}), // Voeg de orderRank field toe
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'category',
    },
  },
})
