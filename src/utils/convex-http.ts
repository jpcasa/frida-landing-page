function normalizeUrl(value: string): string {
  return value.trim().replace(/\/$/, '')
}

function toConvexSiteUrl(value: string): string {
  const normalized = normalizeUrl(value)
  if (!normalized) return ''
  if (normalized.includes('.convex.site')) return normalized
  if (normalized.includes('.convex.cloud')) {
    return normalized.replace('.convex.cloud', '.convex.site')
  }
  return normalized
}

export function getConvexHttpBaseUrl(): string {
  const runtimeEnv =
    typeof process !== 'undefined' && process.env
      ? process.env
      : ({} as Record<string, string | undefined>)

  const explicitSiteUrl = normalizeUrl(
    import.meta.env.PUBLIC_CONVEX_SITE_URL ||
      runtimeEnv.PUBLIC_CONVEX_SITE_URL ||
      runtimeEnv.CONVEX_SITE_URL ||
      ''
  )
  if (explicitSiteUrl) return explicitSiteUrl

  const explicitPublicUrl = normalizeUrl(
    import.meta.env.PUBLIC_CONVEX_URL || runtimeEnv.PUBLIC_CONVEX_URL || ''
  )
  if (explicitPublicUrl) return toConvexSiteUrl(explicitPublicUrl)

  const viteUrl = normalizeUrl(import.meta.env.VITE_CONVEX_URL || runtimeEnv.VITE_CONVEX_URL || '')
  if (viteUrl) return toConvexSiteUrl(viteUrl)

  return ''
}
