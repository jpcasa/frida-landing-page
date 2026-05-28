import { CONTACT_EMAIL, SITE_URL } from './site'

export type SeoLang = 'es' | 'en'

export type JsonLd = Record<string, unknown>

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ArticleSourceLink {
  label: string
  href: string
  publisher?: string
}

interface PageSchemaOptions {
  lang: SeoLang
  path: string
  title: string
  description: string
}

interface StandardPageSchemaOptions extends PageSchemaOptions {
  breadcrumbs: BreadcrumbItem[]
  faqItems?: readonly FaqItem[]
  includeSoftwareApplication?: boolean
}

interface EditorialArticleSchemaOptions extends PageSchemaOptions {
  image?: string
  authorName: string
  authorRole?: string
  datePublished: string
  dateModified: string
  section: string
  keywords?: string[]
  publisherName: string
  publisherUrl: string
  sources?: readonly ArticleSourceLink[]
}

export function absoluteUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return new URL(normalizedPath, SITE_URL).toString()
}

export function homePathForLang(lang: SeoLang): string {
  return lang === 'en' ? '/en/' : '/'
}

export function localeForLang(lang: SeoLang): string {
  return lang === 'en' ? 'en_US' : 'es_CO'
}

export function defaultStructuredDataForPage(options: PageSchemaOptions): JsonLd[] {
  return [
    buildOrganizationSchema(options.description),
    buildSoftwareApplicationSchema(options),
    buildWebPageSchema(options),
  ]
}

export function buildHomePageStructuredData(options: PageSchemaOptions): JsonLd[] {
  return [
    buildOrganizationSchema(options.description),
    buildWebSiteSchema(),
    buildSoftwareApplicationSchema(options),
    buildWebPageSchema(options),
  ]
}

export function buildStandardPageStructuredData({
  faqItems = [],
  includeSoftwareApplication = true,
  ...options
}: StandardPageSchemaOptions): JsonLd[] {
  const schemas: JsonLd[] = [
    buildOrganizationSchema(options.description),
    buildWebPageSchema(options),
    buildBreadcrumbSchema(options.breadcrumbs),
  ]

  if (includeSoftwareApplication) {
    schemas.splice(1, 0, buildSoftwareApplicationSchema(options))
  }

  if (faqItems.length > 0) {
    schemas.push(buildFAQPageSchema(faqItems))
  }

  return schemas
}

export function buildEditorialCollectionStructuredData(
  options: StandardPageSchemaOptions
): JsonLd[] {
  return [
    buildOrganizationSchema(options.description),
    buildCollectionPageSchema(options),
    buildBreadcrumbSchema(options.breadcrumbs),
  ]
}

export function buildEditorialArticleStructuredData(
  options: EditorialArticleSchemaOptions
): JsonLd[] {
  return [
    buildOrganizationSchema(options.description),
    buildArticleSchema(options),
    buildBreadcrumbSchema([
      { name: options.lang === 'en' ? 'Home' : 'Inicio', path: homePathForLang(options.lang) },
      { name: options.publisherName, path: options.publisherUrl },
      { name: options.title, path: options.path },
    ]),
  ]
}

export function buildOrganizationSchema(description: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}#organization`,
    name: 'Frida',
    url: SITE_URL,
    description,
    email: CONTACT_EMAIL,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/og-image.png'),
    },
    areaServed: {
      '@type': 'Country',
      name: 'Colombia',
    },
  }
}

export function buildWebSiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}#website`,
    name: 'Frida',
    url: SITE_URL,
    publisher: {
      '@id': `${SITE_URL}#organization`,
    },
  }
}

export function buildSoftwareApplicationSchema({
  lang,
  path,
  description,
}: Pick<PageSchemaOptions, 'lang' | 'path' | 'description'>): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${absoluteUrl(path)}#software`,
    name: 'Frida',
    url: absoluteUrl(path),
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    inLanguage: lang,
    publisher: {
      '@id': `${SITE_URL}#organization`,
    },
  }
}

export function buildWebPageSchema({ lang, path, title, description }: PageSchemaOptions): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    inLanguage: lang,
    isPartOf: {
      '@id': `${SITE_URL}#website`,
    },
  }
}

export function buildCollectionPageSchema({
  lang,
  path,
  title,
  description,
}: PageSchemaOptions): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${absoluteUrl(path)}#collection`,
    url: absoluteUrl(path),
    name: title,
    description,
    inLanguage: lang,
    isPartOf: {
      '@id': `${SITE_URL}#website`,
    },
  }
}

export function buildBreadcrumbSchema(items: readonly BreadcrumbItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function buildFAQPageSchema(items: readonly FaqItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildArticleSchema({
  lang,
  path,
  title,
  description,
  image,
  authorName,
  authorRole,
  datePublished,
  dateModified,
  section,
  keywords = [],
  publisherName,
  publisherUrl,
  sources = [],
}: EditorialArticleSchemaOptions): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${absoluteUrl(path)}#article`,
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: lang,
    image: [absoluteUrl(image || '/og-image.png')],
    datePublished,
    dateModified,
    articleSection: section,
    keywords,
    isAccessibleForFree: true,
    citation: sources.map(source => source.href),
    author: {
      '@type': 'Person',
      name: authorName,
      ...(authorRole ? { jobTitle: authorRole } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: publisherName,
      url: absoluteUrl(publisherUrl),
      parentOrganization: {
        '@id': `${SITE_URL}#organization`,
      },
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/og-image.png'),
      },
    },
  }
}
