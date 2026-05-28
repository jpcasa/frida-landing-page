import type { APIRoute } from 'astro'
import { getArticlePath, getEditorialArticleSlugs, getPublicationPath } from '~/content/editorial'
import { getLandingSlugs } from '~/content/funnel-landings'
import { SITE_URL } from '~/utils/site'

type AlternateMap = Record<'es' | 'en', string>

const staticAlternateRoutes: AlternateMap[] = [
  { es: '/', en: '/en/' },
  { es: '/precios', en: '/en/pricing' },
  { es: '/propiedades', en: '/en/properties' },
  { es: '/crm', en: '/en/crm' },
  { es: '/marketing', en: '/en/marketing' },
  { es: '/analisis', en: '/en/analytics' },
  { es: '/red-agentes', en: '/en/agent-network' },
  { es: getPublicationPath('es'), en: getPublicationPath('en') },
  ...getLandingSlugs().map(slug => ({ es: `/l/${slug}`, en: `/en/l/${slug}` })),
  ...getEditorialArticleSlugs().map(slug => ({
    es: getArticlePath(slug, 'es'),
    en: getArticlePath(slug, 'en'),
  })),
]

const toAbsoluteUrl = (path: string) => new URL(path, SITE_URL).toString()

const renderUrlEntry = ({ es, en }: AlternateMap) => `  <url>
    <loc>${toAbsoluteUrl(es)}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${toAbsoluteUrl(es)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${toAbsoluteUrl(en)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${toAbsoluteUrl(es)}" />
  </url>`

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${staticAlternateRoutes.map(renderUrlEntry).join('\n')}
</urlset>`

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
