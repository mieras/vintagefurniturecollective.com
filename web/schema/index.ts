import type {SchemaTypeDefinition} from 'sanity'
import {brandsType} from './documents/brand'
import {companyType} from './documents/company'
import {eventType} from './documents/event'
import {faqType} from './documents/faq'
import {pageType} from './documents/page'
import {tickerItemType} from './documents/tickerItem'
import {localBusinessType, schemaMarkupType} from './objects/schemaMarkup'
import {seoType} from './objects/seo'
import {siteSettingsType} from './singletons/siteSettings'

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettingsType,
  pageType,
  companyType,
  eventType,
  faqType,
  brandsType,
  tickerItemType,
  localBusinessType,
  schemaMarkupType,
  seoType,
]
