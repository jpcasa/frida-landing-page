const ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'gclid',
  'fbclid',
  'msclkid',
  'ttclid',
  'li_fat_id',
] as const

const FIRST_TOUCH_STORAGE_KEY = 'frida_landing_first_touch_v1'
const LAST_TOUCH_STORAGE_KEY = 'frida_landing_last_touch_v1'

type AttributionKey = (typeof ATTRIBUTION_KEYS)[number]
export type AttributionRecord = Record<string, string>
export type AttributionValues = Record<AttributionKey, string | undefined>

const emptyAttributionValues = (): AttributionValues => ({
  utm_source: undefined,
  utm_medium: undefined,
  utm_campaign: undefined,
  utm_term: undefined,
  utm_content: undefined,
  utm_id: undefined,
  gclid: undefined,
  fbclid: undefined,
  msclkid: undefined,
  ttclid: undefined,
  li_fat_id: undefined,
})

const parseJsonRecord = (value: string | null): AttributionRecord => {
  if (!value) return {}
  try {
    const parsed = JSON.parse(value)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}

    const result: AttributionRecord = {}
    for (const [key, rawValue] of Object.entries(parsed)) {
      if (typeof rawValue !== 'string') continue
      const trimmed = rawValue.trim()
      if (!trimmed) continue
      result[key] = trimmed
    }
    return result
  } catch {
    return {}
  }
}

const hasAttributionValues = (values: AttributionValues) => {
  return ATTRIBUTION_KEYS.some(key => Boolean(values[key]))
}

const pickAttributionValues = (params: URLSearchParams): AttributionValues => {
  const values = emptyAttributionValues()
  for (const key of ATTRIBUTION_KEYS) {
    const current = params.get(key)
    values[key] = current ? current.trim() || undefined : undefined
  }
  return values
}

const toRecord = (values: AttributionValues): AttributionRecord => {
  const result: AttributionRecord = {}
  for (const key of ATTRIBUTION_KEYS) {
    const value = values[key]
    if (!value) continue
    result[key] = value
  }
  return result
}

const readStorageRecord = (key: string): AttributionRecord => {
  if (typeof window === 'undefined') return {}
  return parseJsonRecord(window.sessionStorage.getItem(key))
}

const writeStorageRecord = (key: string, value: AttributionRecord) => {
  if (typeof window === 'undefined') return
  window.sessionStorage.setItem(key, JSON.stringify(value))
}

export interface LandingAttributionPayload extends AttributionValues {
  firstTouch: AttributionRecord
  lastTouch: AttributionRecord
  rawQuery: AttributionRecord
}

export const captureLandingAttribution = (): LandingAttributionPayload => {
  if (typeof window === 'undefined') {
    return {
      ...emptyAttributionValues(),
      firstTouch: {},
      lastTouch: {},
      rawQuery: {},
    }
  }

  const params = new URLSearchParams(window.location.search)
  const currentValues = pickAttributionValues(params)
  const rawQuery: AttributionRecord = {}

  params.forEach((value, key) => {
    const trimmed = value.trim()
    if (!trimmed) return
    rawQuery[key] = trimmed
  })

  let firstTouch = readStorageRecord(FIRST_TOUCH_STORAGE_KEY)
  let lastTouch = readStorageRecord(LAST_TOUCH_STORAGE_KEY)

  if (!Object.keys(firstTouch).length && hasAttributionValues(currentValues)) {
    firstTouch = toRecord(currentValues)
    writeStorageRecord(FIRST_TOUCH_STORAGE_KEY, firstTouch)
  }

  if (hasAttributionValues(currentValues)) {
    lastTouch = toRecord(currentValues)
    writeStorageRecord(LAST_TOUCH_STORAGE_KEY, lastTouch)
  }

  return {
    ...currentValues,
    firstTouch,
    lastTouch,
    rawQuery,
  }
}
