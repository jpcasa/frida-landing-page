import type { FC } from 'react'
import { useEffect, useState } from 'react'

import { MessageSmileSquare } from '@untitledui/icons'
import { AnalyticsHeroMockup } from '~/components/mockups/features/AnalyticsHeroMockup'
import { AnalyticsWideMockup } from '~/components/mockups/features/AnalyticsWideMockup'
import { CRMHeroMockup } from '~/components/mockups/features/CRMHeroMockup'
import { CRMWideMockup } from '~/components/mockups/features/CRMWideMockup'
import { MarketingHeroMockup } from '~/components/mockups/features/MarketingHeroMockup'
import { MarketingWideMockup } from '~/components/mockups/features/MarketingWideMockup'
import { NetworkHeroMockup } from '~/components/mockups/features/NetworkHeroMockup'
import { NetworkWideMockup } from '~/components/mockups/features/NetworkWideMockup'
import { PropertiesHeroMockup } from '~/components/mockups/features/PropertiesHeroMockup'
import { PropertiesWideMockup } from '~/components/mockups/features/PropertiesWideMockup'
import type { LandingLang } from '~/content/funnel-landings'
import { captureLandingAttribution } from '~/utils/attribution'
import {
  canOpenFeedbackWidget,
  fetchMarketingRuntimeConfig,
  getTrackingProviders,
  initMarketingTracking,
  openFeedbackWidget,
  setMarketingEventContext,
  trackMarketingEvent,
} from '~/utils/tracking'

import { Button } from '@/components/base/buttons/button'
import { FridaLogo } from '@/components/foundations/logo/frida-logo'
import { capturePendingReferralCode, getPendingReferralCode } from '@/utils/referrals'

import { LeadCaptureForm } from './LeadCaptureForm'

interface SingleScreenLeadLandingProps {
  lang: LandingLang
  submitEndpoint: string
  runtimeConfigEndpoint: string
  landing: {
    slug: string
    stage: 'top' | 'mid' | 'bottom'
    name: string
    eyebrow: string
    title: string
    subtitle: string
    cta: string
    highlights: [string, string, string]
    formTitle: string
    formSubtitle: string
    consentLabel: string
    submitLabel: string
    successTitle: string
    successBody: string
    theme: {
      primaryFrom: string
      primaryTo: string
      surface: string
    }
  }
}

const mockupBySlug: Record<string, FC> = {
  'leads-se-enfrian': CRMWideMockup,
  'publicaciones-sin-respuesta': MarketingHeroMockup,
  'seguimiento-desordenado': CRMWideMockup,
  'tasacion-sin-datos': AnalyticsHeroMockup,
  'operacion-centralizada-frida': PropertiesHeroMockup,
  'difusion-multicanal-frida': MarketingWideMockup,
  'seguimiento-automatico-frida': NetworkWideMockup,
  'crm-kanban-8-etapas': CRMHeroMockup,
  'campanas-whatsapp-email-sms': MarketingHeroMockup,
  'analisis-precio-m2-mapa': AnalyticsWideMockup,
}

const fallbackMockupByStage: Record<'top' | 'mid' | 'bottom', FC> = {
  top: PropertiesWideMockup,
  mid: NetworkHeroMockup,
  bottom: AnalyticsWideMockup,
}

export const SingleScreenLeadLanding = ({
  lang,
  submitEndpoint,
  runtimeConfigEndpoint,
  landing,
}: SingleScreenLeadLandingProps) => {
  const Mockup = mockupBySlug[landing.slug] ?? fallbackMockupByStage[landing.stage]
  const [trackingProviders, setTrackingProviders] = useState<string[]>([])
  const [showFeedbackButton, setShowFeedbackButton] = useState(false)

  useEffect(() => {
    let cancelled = false

    const attribution = captureLandingAttribution()
    capturePendingReferralCode(window.location.search)

    setMarketingEventContext({
      language: lang,
      landing_slug: landing.slug,
      landing_stage: landing.stage,
      landing_name: landing.name,
      page_path: window.location.pathname,
      page_title: document.title,
      referrer: document.referrer || undefined,
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
      utm_term: attribution.utm_term,
      utm_content: attribution.utm_content,
      utm_id: attribution.utm_id,
      gclid: attribution.gclid,
      fbclid: attribution.fbclid,
      msclkid: attribution.msclkid,
      ttclid: attribution.ttclid,
      li_fat_id: attribution.li_fat_id,
      referral_code: getPendingReferralCode() || undefined,
    })

    const initializeTracking = async () => {
      const runtimeConfig = await fetchMarketingRuntimeConfig(runtimeConfigEndpoint)
      if (cancelled) {
        return
      }

      initMarketingTracking(runtimeConfig)
      setTrackingProviders(getTrackingProviders(runtimeConfig))
      setShowFeedbackButton(canOpenFeedbackWidget())
      trackMarketingEvent('landing_view')
    }

    void initializeTracking()

    return () => {
      cancelled = true
    }
  }, [lang, landing.name, landing.slug, landing.stage, runtimeConfigEndpoint])

  return (
    <section className="relative h-dvh overflow-hidden bg-primary">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="mx-auto flex h-full max-w-container items-center px-4 py-4 md:px-8 md:py-6">
        <div className="grid h-full min-h-0 w-full grid-cols-1 items-center gap-6 lg:grid-cols-[0.96fr_1.04fr] lg:gap-12">
          <article className="flex min-h-0 flex-col justify-center">
            <FridaLogo theme="light" size="sm" className="h-8 w-min shrink-0" />

            <span className="text-xs font-semibold tracking-wide text-brand-secondary uppercase">
              {landing.eyebrow}
            </span>

            <h1 className="mt-2 max-w-xl text-display-xs font-semibold text-primary md:text-display-sm">
              {landing.title}
            </h1>

            <p className="mt-2 max-w-xl text-sm text-tertiary md:text-md">{landing.subtitle}</p>

            <div className="mt-3 hidden flex-wrap gap-2 md:flex">
              {landing.highlights.map(item => (
                <span
                  key={item}
                  className="rounded-full border border-secondary bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-5 max-w-xl md:mt-6">
              <LeadCaptureForm
                lang={lang}
                stage={landing.stage}
                slug={landing.slug}
                landingName={landing.name}
                submitEndpoint={submitEndpoint}
                trackingProviders={trackingProviders}
                onFormStarted={() => {
                  trackMarketingEvent('lead_form_started')
                }}
                onSubmitSuccess={({ duplicate }) => {
                  trackMarketingEvent('lead_submitted', { duplicate })
                }}
                onSubmitError={({ error }) => {
                  trackMarketingEvent('lead_submit_failed', { error })
                }}
                title={landing.formTitle}
                subtitle={landing.formSubtitle}
                consentLabel={landing.consentLabel}
                submitLabel={landing.submitLabel}
                successTitle={landing.successTitle}
                successBody={landing.successBody}
              />
            </div>
          </article>

          <div className="relative hidden min-h-0 items-center lg:flex">
            <div
              className="pointer-events-none absolute inset-0 rounded-[28px] opacity-20 blur-3xl"
              style={{
                background: `linear-gradient(135deg, ${landing.theme.primaryFrom}, ${landing.theme.primaryTo})`,
              }}
            />

            <div className="relative h-[38vh] max-h-[460px] min-h-[300px] w-full">
              <div className="size-full">
                <Mockup />
              </div>
            </div>
          </div>
        </div>
      </div>

      {showFeedbackButton ? (
        <div className="pointer-events-none fixed right-4 bottom-4 z-30 md:right-6 md:bottom-6">
          <Button
            color="secondary"
            size="sm"
            iconLeading={MessageSmileSquare}
            className="pointer-events-auto shadow-lg"
            onClick={openFeedbackWidget}
          >
            {lang === 'es' ? 'Feedback' : 'Feedback'}
          </Button>
        </div>
      ) : null}
    </section>
  )
}
