import posthogClient from 'posthog-js'

type MarketingEventName =
  | 'landing_view'
  | 'lead_form_started'
  | 'lead_submitted'
  | 'lead_submit_failed'
  | 'feedback_opened'
  | 'feedback_submitted'

type MarketingEventProperties = Record<string, unknown>

export type MarketingRuntimeConfig = {
  posthog: {
    enabled: boolean
    projectApiKey: string
    apiHost: string
    uiHost: string
    feedbackEnabled: boolean
    feedbackSurveyId: string
  }
  trackingTags: {
    enabled: boolean
    metaPixelId: string
    googleTagId: string
  }
}

type VendorPrimitive = string | number | boolean

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    _fbq?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const DEFAULT_RUNTIME_CONFIG: MarketingRuntimeConfig = {
  posthog: {
    enabled: true,
    projectApiKey: '',
    apiHost: 'https://us.i.posthog.com',
    uiHost: 'https://us.posthog.com',
    feedbackEnabled: true,
    feedbackSurveyId: '',
  },
  trackingTags: {
    enabled: true,
    metaPixelId: '',
    googleTagId: '',
  },
}

let currentRuntimeConfig: MarketingRuntimeConfig = DEFAULT_RUNTIME_CONFIG
let currentEventContext: MarketingEventProperties = {}
let posthogCaptureHookAttached = false
let cachedRuntimeConfig: MarketingRuntimeConfig | null = null
let initializedPosthogToken = ''
let initializedMetaPixelId = ''
let initializedGoogleTagId = ''

const ensureBrowser = () => typeof window !== 'undefined' && typeof document !== 'undefined'

const hasPosthog = () =>
  Boolean(
    currentRuntimeConfig.posthog.enabled &&
    currentRuntimeConfig.posthog.projectApiKey &&
    currentRuntimeConfig.posthog.apiHost
  )

const hasMetaPixel = () =>
  Boolean(
    currentRuntimeConfig.trackingTags.enabled && currentRuntimeConfig.trackingTags.metaPixelId
  )

const hasGoogleTag = () =>
  Boolean(
    currentRuntimeConfig.trackingTags.enabled && currentRuntimeConfig.trackingTags.googleTagId
  )

const loadScriptOnce = (id: string, src: string) => {
  if (!ensureBrowser()) return
  if (document.getElementById(id)) return

  const script = document.createElement('script')
  script.id = id
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

const toVendorPayload = (properties: MarketingEventProperties) => {
  const payload: Record<string, VendorPrimitive> = {}

  for (const [key, value] of Object.entries(properties)) {
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      payload[key] = value
    }
  }

  return payload
}

const ensureMetaPixel = (pixelId: string) => {
  if (!ensureBrowser() || !pixelId) return

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if ((fbq as any).callMethod) {
        ;(fbq as any).callMethod.apply(fbq, args)
      } else {
        ;(fbq as any).queue.push(args)
      }
    }

    ;(fbq as any).push = fbq
    ;(fbq as any).loaded = true
    ;(fbq as any).version = '2.0'
    ;(fbq as any).queue = []

    window.fbq = fbq as unknown as NonNullable<typeof window.fbq>
    window._fbq = fbq as unknown as NonNullable<typeof window._fbq>
    loadScriptOnce('frida-meta-pixel', 'https://connect.facebook.net/en_US/fbevents.js')
  }

  if (initializedMetaPixelId !== pixelId) {
    window.fbq?.('init', pixelId)
    initializedMetaPixelId = pixelId
  }
}

const ensureGoogleTag = (tagId: string) => {
  if (!ensureBrowser() || !tagId) return

  loadScriptOnce('frida-google-tag', `https://www.googletagmanager.com/gtag/js?id=${tagId}`)

  window.dataLayer = window.dataLayer || []
  window.gtag =
    window.gtag ||
    function (...args: unknown[]) {
      window.dataLayer?.push(args)
    }

  if (initializedGoogleTagId !== tagId) {
    window.gtag('js', new Date())
    window.gtag('config', tagId, { send_page_view: false })
    initializedGoogleTagId = tagId
  }
}

const attachPosthogCaptureHook = () => {
  if (posthogCaptureHookAttached || !hasPosthog()) {
    return
  }

  const posthogWithHook = posthogClient as typeof posthogClient & {
    _addCaptureHook?: (callback: (eventName: string) => void) => () => void
  }

  posthogWithHook._addCaptureHook?.((eventName: string) => {
    if (eventName === 'survey shown') {
      posthogClient.capture('feedback_opened', currentEventContext)
    }
    if (eventName === 'survey sent') {
      posthogClient.capture('feedback_submitted', currentEventContext)
    }
  })

  posthogCaptureHookAttached = true
}

export const fetchMarketingRuntimeConfig = async (runtimeConfigEndpoint: string) => {
  if (cachedRuntimeConfig) {
    return cachedRuntimeConfig
  }

  try {
    const response = await fetch(runtimeConfigEndpoint)
    if (!response.ok) {
      return DEFAULT_RUNTIME_CONFIG
    }

    const data = (await response.json()) as Partial<MarketingRuntimeConfig>
    cachedRuntimeConfig = {
      posthog: {
        ...DEFAULT_RUNTIME_CONFIG.posthog,
        ...data.posthog,
      },
      trackingTags: {
        ...DEFAULT_RUNTIME_CONFIG.trackingTags,
        ...data.trackingTags,
      },
    }

    return cachedRuntimeConfig
  } catch {
    return DEFAULT_RUNTIME_CONFIG
  }
}

export const initMarketingTracking = (runtimeConfig: MarketingRuntimeConfig) => {
  if (!ensureBrowser()) return

  currentRuntimeConfig = runtimeConfig

  if (hasPosthog()) {
    const token = `${runtimeConfig.posthog.projectApiKey}:${runtimeConfig.posthog.apiHost}`

    if (initializedPosthogToken !== token) {
      posthogClient.init(runtimeConfig.posthog.projectApiKey, {
        api_host: runtimeConfig.posthog.apiHost,
        ui_host: runtimeConfig.posthog.uiHost,
        capture_pageview: false,
        capture_pageleave: false,
        autocapture: true,
        advanced_enable_surveys: true,
        disable_session_recording: true,
      })
      initializedPosthogToken = token
    }

    attachPosthogCaptureHook()
  }

  if (hasMetaPixel()) {
    ensureMetaPixel(runtimeConfig.trackingTags.metaPixelId)
  }

  if (hasGoogleTag()) {
    ensureGoogleTag(runtimeConfig.trackingTags.googleTagId)
  }
}

export const setMarketingEventContext = (context: MarketingEventProperties) => {
  currentEventContext = context
}

export const getTrackingProviders = (runtimeConfig: MarketingRuntimeConfig) => {
  const providers: string[] = []

  if (runtimeConfig.trackingTags.enabled && runtimeConfig.trackingTags.metaPixelId) {
    providers.push('meta')
  }

  if (runtimeConfig.trackingTags.enabled && runtimeConfig.trackingTags.googleTagId) {
    providers.push('google')
  }

  return providers
}

export const canOpenFeedbackWidget = () =>
  Boolean(
    hasPosthog() &&
    currentRuntimeConfig.posthog.feedbackEnabled &&
    currentRuntimeConfig.posthog.feedbackSurveyId
  )

export const openFeedbackWidget = () => {
  if (!canOpenFeedbackWidget()) {
    return
  }

  posthogClient.displaySurvey(currentRuntimeConfig.posthog.feedbackSurveyId)
}

export const trackMarketingEvent = (
  eventName: MarketingEventName,
  properties: MarketingEventProperties = {}
) => {
  const payload = {
    ...currentEventContext,
    ...properties,
  }
  const vendorPayload = toVendorPayload(payload)

  if (hasPosthog()) {
    posthogClient.capture(eventName, payload)
  }

  if (eventName === 'landing_view') {
    if (hasMetaPixel()) {
      window.fbq?.('track', 'PageView')
    }

    if (hasGoogleTag()) {
      window.gtag?.('event', 'page_view', {
        page_path: typeof window !== 'undefined' ? window.location.pathname : undefined,
        page_title: typeof document !== 'undefined' ? document.title : undefined,
      })
    }
  }

  if (eventName === 'lead_submitted') {
    if (hasMetaPixel()) {
      window.fbq?.('track', 'Lead', vendorPayload)
    }

    if (hasGoogleTag()) {
      window.gtag?.('event', 'generate_lead', vendorPayload)
    }
  }
}
