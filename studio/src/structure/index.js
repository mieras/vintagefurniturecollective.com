import { CogIcon } from '@sanity/icons'
import {HelpCircleIcon} from '@sanity/icons'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'

export const structure = (S, context) =>
  S.list()
    .title('Content')
    .items([
      // Singleton Site Settings
      S.listItem()
        .title('Site Settings')
        .icon(CogIcon)
        .child(
          S.editor()
            .id('siteSettings')
            .schemaType('siteSettings')
            .documentId('siteSettings')
        ),
      // Orderable FAQ items
      orderableDocumentListDeskItem({ type: 'faq', title: 'FAQ', icon: HelpCircleIcon, S, context }),
        
      // Regular document types, excluding 'faq'
      ...S.documentTypeListItems().filter(
        (listItem) => listItem.getId() !== 'siteSettings' && listItem.getId() !== 'faq'
      ),
    ]);

export default structure;