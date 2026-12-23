import type {DocumentActionComponent, Template} from 'sanity'
import type {StructureResolver} from 'sanity/structure'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {AsteriskIcon} from '@sanity/icons/Asterisk'
import {CogIcon} from '@sanity/icons/Cog'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {TagIcon} from '@sanity/icons/Tag'

/**
 * Wel bewerken, niet verwijderen, dupliceren of depubliceren. Op document-ID (niet op type), zodat je
 * wel nieuwe pagina's kunt maken. De homepage houdt haar oorspronkelijke ID in plaats van `page-home`.
 */
const SINGLETON_IDS = new Set(['siteSettings', 'e888f089-41e3-4cb8-bad0-db92c3797024'])
const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore'])

export const singletonActions = (
  actions: DocumentActionComponent[],
  {documentId}: {documentId?: string},
) =>
  SINGLETON_IDS.has(documentId ?? '')
    ? actions.filter(({action}) => action && SINGLETON_ACTIONS.has(action))
    : actions

export const creatableTemplates = (templates: Template[]) =>
  templates.filter(({schemaType}) => schemaType !== 'siteSettings')

// Indeling volgens ~/Code/_standards/SANITY.md §0
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      S.documentTypeListItem('person').title('Companies'),
      S.documentTypeListItem('page').title('Pages'),
      S.divider(),
      S.documentTypeListItem('event').title('Events'),
      orderableDocumentListDeskItem({
        type: 'faq',
        title: 'Frequently Asked Questions',
        icon: HelpCircleIcon,
        S,
        context,
      }),
      orderableDocumentListDeskItem({type: 'brands', title: 'Brands', icon: TagIcon, S, context}),
      orderableDocumentListDeskItem({
        type: 'tickerItem',
        title: 'Ticker',
        icon: AsteriskIcon,
        S,
        context,
      }),
      S.divider(),
      S.listItem()
        .title('Site Settings')
        .id('siteSettings')
        .icon(CogIcon)
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings').title('Site Settings'),
        ),
    ])
