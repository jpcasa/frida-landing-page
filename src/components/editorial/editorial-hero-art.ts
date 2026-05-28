import type {
  EditorialArticleDetail,
  EditorialArticleSection,
  EditorialBrandTheme,
} from '../../utils/editorial-api'

type HeroIcon = {
  label: string
  iconKey: string
}

export type EditorialHeroArt = {
  accent: string
  secondary: string
  glow: string
  veil: string
  spotlightX: string
  spotlightY: string
  orbitX: string
  orbitY: string
  patternRotation: string
  patternOpacity: string
  textureOpacity: string
  motif: 'contour' | 'beams' | 'topography'
  icons: HeroIcon[]
  accentImage: {
    src: string
    href: string
    alt: string
  }
}

type KeywordIcon = HeroIcon & {
  keywords: string[]
}

const iconLibrary: KeywordIcon[] = [
  {
    label: 'Strategy',
    keywords: ['precio', 'value', 'valor', 'criterio', 'market', 'mercado', 'pricing'],
    iconKey: 'Target04',
  },
  {
    label: 'Presentation',
    keywords: [
      'presentacion',
      'presentation',
      'visual',
      'hero',
      'imagen',
      'narrativa',
      'editorial',
    ],
    iconKey: 'Image03',
  },
  {
    label: 'Commercial flow',
    keywords: [
      'operacion',
      'operation',
      'lead',
      'flujo',
      'follow',
      'seguimiento',
      'campaign',
      'campana',
    ],
    iconKey: 'LayersThree01',
  },
  {
    label: 'Trust',
    keywords: ['trust', 'confianza', 'clarity', 'claridad', 'premium', 'comprador', 'buyer'],
    iconKey: 'ShieldTick',
  },
  {
    label: 'Home',
    keywords: ['property', 'propiedad', 'casa', 'residencial', 'home', 'house'],
    iconKey: 'HomeLine',
  },
  {
    label: 'Network',
    keywords: ['open house', 'network', 'visita', 'cliente', 'buyers', 'compradores', 'captacion'],
    iconKey: 'Users01',
  },
]

const categoryPalette: Record<string, { accent: string; secondary: string; glow: string }> = {
  presentacion: {
    accent: '#315f48',
    secondary: '#b38b56',
    glow: 'rgba(49, 95, 72, 0.24)',
  },
  ventas: {
    accent: '#2f5a46',
    secondary: '#c26f4f',
    glow: 'rgba(194, 111, 79, 0.22)',
  },
  mercado: {
    accent: '#426055',
    secondary: '#7b8f74',
    glow: 'rgba(66, 96, 85, 0.22)',
  },
  marketing: {
    accent: '#46614e',
    secondary: '#cb8a66',
    glow: 'rgba(203, 138, 102, 0.22)',
  },
  operacion: {
    accent: '#2f584a',
    secondary: '#9aa582',
    glow: 'rgba(154, 165, 130, 0.24)',
  },
  captacion: {
    accent: '#2f5d53',
    secondary: '#8f7f66',
    glow: 'rgba(143, 127, 102, 0.22)',
  },
}

const unsplashImageSet = [
  {
    src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=640&q=80',
    href: 'https://unsplash.com/photos/ac5ce068fe85',
    alt: 'Modern architectural interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=640&q=80',
    href: 'https://unsplash.com/photos/c41746248156',
    alt: 'Warm luxury residence exterior',
  },
  {
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=640&q=80',
    href: 'https://unsplash.com/photos/9991f1c4c750',
    alt: 'Refined modern home',
  },
  {
    src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=640&q=80',
    href: 'https://unsplash.com/photos/a197022b5858',
    alt: 'Editorial kitchen interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=640&q=80',
    href: 'https://unsplash.com/photos/1c1ef2d93688',
    alt: 'High-end residential facade',
  },
  {
    src: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=640&q=80',
    href: 'https://unsplash.com/photos/0ec209397118',
    alt: 'Minimalist architectural detail',
  },
]

function normalizeHex(value: string | undefined, fallback: string) {
  if (!value) return fallback
  const normalized = value.trim()
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(normalized) ? normalized : fallback
}

function hexToRgb(hex: string) {
  const safe = normalizeHex(hex, '#17483a').replace('#', '')
  const expanded =
    safe.length === 3
      ? safe
          .split('')
          .map(char => `${char}${char}`)
          .join('')
      : safe

  return {
    r: parseInt(expanded.slice(0, 2), 16),
    g: parseInt(expanded.slice(2, 4), 16),
    b: parseInt(expanded.slice(4, 6), 16),
  }
}

function mixHex(base: string, target: string, weight: number) {
  const from = hexToRgb(base)
  const to = hexToRgb(target)
  const blend = Math.max(0, Math.min(1, weight))
  const channel = (left: number, right: number) =>
    Math.round(left + (right - left) * blend)
      .toString(16)
      .padStart(2, '0')

  return `#${channel(from.r, to.r)}${channel(from.g, to.g)}${channel(from.b, to.b)}`
}

function rgba(hex: string, alpha: number) {
  const { r, g, b } = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function hashString(value: string) {
  let hash = 0
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index)
    hash |= 0
  }
  return Math.abs(hash)
}

function clampPercent(value: number, min: number, max: number) {
  return `${Math.min(Math.max(value, min), max)}%`
}

function pickIcons(article: EditorialArticleDetail): HeroIcon[] {
  const haystack = [
    article.category,
    article.title,
    article.summary,
    article.heroSummary,
    article.lead,
    ...article.sections.map((section: EditorialArticleSection) => section.title),
    ...article.takeaways,
  ]
    .join(' ')
    .toLowerCase()

  const scored = iconLibrary
    .map(icon => ({
      icon,
      score: icon.keywords.reduce(
        (total, keyword) => total + (haystack.includes(keyword.toLowerCase()) ? 1 : 0),
        0
      ),
    }))
    .sort((left, right) => right.score - left.score)

  const selected = scored
    .filter(item => item.score > 0)
    .slice(0, 3)
    .map(item => item.icon)
  if (selected.length === 3) return selected

  for (const fallback of iconLibrary) {
    if (selected.some(item => item.label === fallback.label)) continue
    selected.push(fallback)
    if (selected.length === 3) break
  }

  return selected
}

export function buildEditorialHeroArt(
  article: EditorialArticleDetail,
  brand: EditorialBrandTheme
): EditorialHeroArt {
  const categoryKey = article.category
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
  const seed = hashString(
    `${brand.slug}:${brand.name}:${article.slug}:${article.title}:${article.category}`
  )
  const categoryPaletteMatch =
    Object.entries(categoryPalette).find(([key]) => categoryKey.includes(key))?.[1] ??
    categoryPalette.presentacion
  const brandAccent = normalizeHex(brand.themeTokens?.accent || brand.palette?.accent, '#17483a')
  const brandSurface = normalizeHex(brand.themeTokens?.surface || brand.palette?.surface, '#ffffff')
  const brandInk = normalizeHex(brand.themeTokens?.ink || brand.palette?.ink, '#111111')
  const accent = mixHex(categoryPaletteMatch.accent, brandAccent, 0.58)
  const secondary = mixHex(
    categoryPaletteMatch.secondary,
    brandSurface,
    0.28 + ((seed >> 2) % 10) / 100
  )
  const motifIndex = seed % 3
  const motif: EditorialHeroArt['motif'] =
    motifIndex === 0 ? 'contour' : motifIndex === 1 ? 'beams' : 'topography'
  const accentImage = unsplashImageSet[(seed >> 3) % unsplashImageSet.length]

  return {
    accent,
    secondary,
    glow: rgba(
      mixHex(categoryPaletteMatch.accent, brandAccent, 0.72),
      0.22 + ((seed >> 4) % 4) * 0.03
    ),
    veil: rgba(mixHex(brandSurface, brandInk, 0.08 + ((seed >> 6) % 5) * 0.02), 0.16),
    spotlightX: clampPercent(18 + (seed % 38), 18, 62),
    spotlightY: clampPercent(24 + (seed % 16), 20, 42),
    orbitX: clampPercent(58 + (seed % 20), 56, 82),
    orbitY: clampPercent(22 + (seed % 18), 20, 46),
    patternRotation: `${(seed % 18) - 9}deg`,
    patternOpacity: `${0.15 + ((seed >> 3) % 6) * 0.04}`,
    textureOpacity: `${0.08 + ((seed >> 5) % 4) * 0.03}`,
    motif,
    icons: pickIcons(article),
    accentImage,
  }
}
