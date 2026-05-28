import {
  editorialBrand as fallbackEditorialBrand,
  editorialHomeCopy as fallbackEditorialHomeCopy,
  getArticlePath as getFallbackArticlePath,
  getPublicationPath as getFallbackPublicationPath,
  getLocalizedEditorialArticle,
  getLocalizedEditorialArticles,
  getRelatedEditorialArticles,
  type EditorialSourceLink as LocalEditorialSourceLink,
} from '~/content/editorial'

import { getConvexHttpBaseUrl } from './convex-http'

export type EditorialLang = 'es' | 'en'

export interface EditorialCategoryChip {
  key: string
  label: string
}

export interface EditorialCta {
  eyebrow: string
  title: string
  body: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
}

export interface EditorialHeroFact {
  label: string
  value: string
}

export interface EditorialArticleSection {
  id: string
  title: string
  html: string
}

export type EditorialSourceLink = LocalEditorialSourceLink

export interface EditorialArticleSummary {
  slug: string
  category: string
  title: string
  summary: string
  excerpt: string
  publishedLabel: string
  publishedAt: string
  updatedAt: string
  readTime: string
  image?: string
  href: string
}

export interface EditorialArticleDetail extends EditorialArticleSummary {
  seoTitle?: string
  seoDescription?: string
  author: string
  authorRole: string
  lead: string
  heroLabel: string
  heroSummary: string
  heroFacts: EditorialHeroFact[]
  takeawaysLabel: string
  takeaways: string[]
  sections: EditorialArticleSection[]
  quote: string
  quoteAttribution: string
  tocLabel: string
  relatedLabel: string
  sourcesLabel: string
  sources: EditorialSourceLink[]
  inlineCta: EditorialCta
  railCta: EditorialCta
  finalCta: EditorialCta
  categories: EditorialCategoryChip[]
}

export interface EditorialHomeCopy {
  eyebrow: string
  title: string
  description: string
  manifestoTitle: string
  manifestoBody: string
  featuredLabel: string
  archiveLabel: string
  cta: EditorialCta
}

export interface EditorialBrandTheme {
  name: string
  slug: string
  signature: string
  description: string
  homeCopy?: EditorialHomeCopy | null
  themeTokens: Record<string, string>
  fontPairing: Record<string, string>
  palette: Record<string, string>
  logoWordmark?: string
  simpleSvgMark?: string
  publicationHref: string
}

export interface EditorialPublicationPayload {
  brand: EditorialBrandTheme
  home?: EditorialHomeCopy | null
  articles: EditorialArticleSummary[]
}

export interface EditorialArticlePayload {
  brand: EditorialBrandTheme
  article: EditorialArticleDetail
  relatedArticles: EditorialArticleSummary[]
}

const FALLBACK_ISO_DATE = '2026-03-12T05:00:00.000Z'

const fallbackThemeTokens = {
  ink: '#111111',
  muted: '#525252',
  accent: '#17483a',
  line: 'rgba(17, 17, 17, 0.12)',
  surface: '#ffffff',
  backgroundFrom: 'rgba(23, 72, 58, 0.08)',
  backgroundTo: '#fafaf7',
  radius: '28px',
}

const fallbackFontPairing = {
  display: 'Cormorant Garamond',
  displayStack: "'Cormorant Garamond', serif",
  body: 'Manrope',
  bodyStack: "'Manrope', sans-serif",
}

const fallbackPalette = {
  accent: '#17483a',
  background: '#fafaf7',
  surface: '#ffffff',
  ink: '#111111',
}

function makeCategoryKey(label: string): string {
  return (
    label
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'editorial'
  )
}

function withBrandDefaults(
  brand: Partial<EditorialBrandTheme>,
  lang: EditorialLang
): EditorialBrandTheme {
  return {
    name: brand.name || fallbackEditorialBrand.name,
    slug: brand.slug || fallbackEditorialBrand.slug,
    signature: brand.signature || fallbackEditorialBrand.signature,
    description: brand.description || fallbackEditorialBrand.description[lang],
    homeCopy: brand.homeCopy ?? fallbackEditorialHomeCopy[lang],
    themeTokens: brand.themeTokens || fallbackThemeTokens,
    fontPairing: brand.fontPairing || fallbackFontPairing,
    palette: brand.palette || fallbackPalette,
    logoWordmark: brand.logoWordmark || fallbackEditorialBrand.name,
    simpleSvgMark: brand.simpleSvgMark,
    publicationHref: brand.publicationHref || getFallbackPublicationPath(lang),
  }
}

function withSummaryDefaults(
  article: Partial<EditorialArticleSummary> &
    Pick<
      EditorialArticleSummary,
      'slug' | 'title' | 'summary' | 'excerpt' | 'publishedLabel' | 'readTime' | 'category' | 'href'
    >
): EditorialArticleSummary {
  const publishedAt = article.publishedAt || article.updatedAt || FALLBACK_ISO_DATE

  return {
    slug: article.slug,
    category: article.category,
    title: article.title,
    summary: article.summary,
    excerpt: article.excerpt,
    publishedLabel: article.publishedLabel,
    publishedAt,
    updatedAt: article.updatedAt || publishedAt,
    readTime: article.readTime,
    image: article.image || '/og-image.png',
    href: article.href,
  }
}

function withDetailDefaults(
  article: EditorialArticleDetail,
  lang: EditorialLang
): EditorialArticleDetail {
  const summary = withSummaryDefaults(article)

  return {
    ...article,
    ...summary,
    seoTitle: article.seoTitle,
    seoDescription: article.seoDescription,
    sourcesLabel:
      article.sourcesLabel || (lang === 'en' ? 'Sources and references' : 'Fuentes y referencias'),
    sources: article.sources || [],
    categories: article.categories || [],
  }
}

async function fetchEditorialData<T>(
  endpoint: string,
  params: Record<string, string>
): Promise<T | null> {
  const baseUrl = getConvexHttpBaseUrl()
  if (!baseUrl) return null

  const url = new URL(`${baseUrl}/api/editorial/${endpoint}`)
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value)
  }

  try {
    const response = await fetch(url)
    if (!response.ok) return null
    return (await response.json()) as T
  } catch (_error) {
    return null
  }
}

function getFallbackPublication(
  publication: string,
  lang: EditorialLang
): EditorialPublicationPayload | null {
  if (publication !== fallbackEditorialBrand.slug) return null

  return {
    brand: withBrandDefaults({}, lang),
    home: fallbackEditorialHomeCopy[lang],
    articles: getLocalizedEditorialArticles(lang).map(article =>
      withSummaryDefaults({
        ...article,
        href: getFallbackArticlePath(article.slug, lang),
      })
    ),
  }
}

function getFallbackArticle(
  publication: string,
  slug: string,
  lang: EditorialLang
): EditorialArticlePayload | null {
  if (publication !== fallbackEditorialBrand.slug) return null

  const article = getLocalizedEditorialArticle(slug, lang)
  if (!article) return null

  return {
    brand: withBrandDefaults({}, lang),
    article: withDetailDefaults(
      {
        ...article,
        href: getFallbackArticlePath(slug, lang),
        categories: [
          {
            key: makeCategoryKey(article.category),
            label: article.category,
          },
        ],
      },
      lang
    ),
    relatedArticles: getRelatedEditorialArticles(slug, lang).map(related =>
      withSummaryDefaults({
        ...related,
        href: getFallbackArticlePath(related.slug, lang),
      })
    ),
  }
}

export async function fetchEditorialPublication(publication: string, lang: EditorialLang) {
  const remote = await fetchEditorialData<EditorialPublicationPayload>('publication', {
    publication,
    lang,
  })
  if (!remote) return getFallbackPublication(publication, lang)

  return {
    brand: withBrandDefaults(remote.brand, lang),
    home: remote.home ?? null,
    articles: remote.articles.map(article => withSummaryDefaults(article)),
  }
}

export async function fetchEditorialArchive(publication: string, lang: EditorialLang) {
  const remote = await fetchEditorialData<EditorialPublicationPayload>('archive', {
    publication,
    lang,
  })
  if (!remote) return getFallbackPublication(publication, lang)

  return {
    brand: withBrandDefaults(remote.brand, lang),
    home: remote.home ?? null,
    articles: remote.articles.map(article => withSummaryDefaults(article)),
  }
}

export async function fetchEditorialArticle(
  publication: string,
  slug: string,
  lang: EditorialLang
) {
  const remote = await fetchEditorialData<EditorialArticlePayload>('article', {
    publication,
    slug,
    lang,
  })
  if (!remote) return getFallbackArticle(publication, slug, lang)

  return {
    brand: withBrandDefaults(remote.brand, lang),
    article: withDetailDefaults(remote.article, lang),
    relatedArticles: remote.relatedArticles.map(article => withSummaryDefaults(article)),
  }
}
