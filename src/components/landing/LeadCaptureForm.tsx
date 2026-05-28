import { useEffect, useRef, useState } from 'react'

import type { FunnelStage, LandingLang } from '~/content/funnel-landings'
import { captureLandingAttribution } from '~/utils/attribution'

import { Button } from '@/components/base/buttons/button'
import { Checkbox } from '@/components/base/checkbox/checkbox'
import { Input } from '@/components/base/input/input'

type LeadCaptureFormLabels = {
  email: string
  genericError: string
  consentRequired: string
}

const labelsByLang: Record<LandingLang, LeadCaptureFormLabels> = {
  es: {
    email: 'Correo electrónico',
    genericError: 'No se pudo enviar. Inténtalo nuevamente.',
    consentRequired: 'Debes aceptar el consentimiento para continuar.',
  },
  en: {
    email: 'Email address',
    genericError: 'Submission failed. Please try again.',
    consentRequired: 'You must accept consent to continue.',
  },
}

interface LeadCaptureFormProps {
  lang: LandingLang
  stage: FunnelStage
  slug: string
  landingName: string
  submitEndpoint: string
  trackingProviders?: string[]
  onFormStarted?: () => void
  onSubmitSuccess?: (result: { duplicate: boolean }) => void
  onSubmitError?: (result: { error: string }) => void
  title: string
  subtitle: string
  consentLabel: string
  submitLabel: string
  successTitle: string
  successBody: string
}

type SubmitEventLike = {
  preventDefault: () => void
}

const deriveFirstNameFromEmail = (email: string) => {
  const local = email.split('@')[0] || ''
  const sanitized = local.replace(/[^a-zA-Z0-9]+/g, ' ').trim()
  if (!sanitized) return 'Lead'
  const [firstToken] = sanitized.split(/\s+/)
  return firstToken ? firstToken.slice(0, 40) : 'Lead'
}

export const LeadCaptureForm = ({
  lang,
  stage,
  slug,
  landingName,
  submitEndpoint,
  trackingProviders = [],
  onFormStarted,
  onSubmitSuccess,
  onSubmitError,
  title,
  subtitle,
  consentLabel,
  submitLabel,
  successTitle,
  successBody,
}: LeadCaptureFormProps) => {
  const labels = labelsByLang[lang]

  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [done, setDone] = useState(false)
  const startedRef = useRef(false)

  useEffect(() => {
    captureLandingAttribution()
  }, [])

  const markStarted = () => {
    if (startedRef.current) {
      return
    }

    startedRef.current = true
    onFormStarted?.()
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)

    if (value.trim()) {
      markStarted()
    }
  }

  const handleSubmit = async (event: SubmitEventLike) => {
    event.preventDefault()

    if (!consent) {
      setErrorMessage(labels.consentRequired)
      return
    }

    setSubmitting(true)
    setErrorMessage('')

    try {
      const attribution = captureLandingAttribution()
      const payload = {
        firstName: deriveFirstNameFromEmail(email),
        email,
        consent: true,
        language: lang,
        funnelStage: stage,
        landingSlug: slug,
        landingName,
        pagePath: window.location.pathname,
        referrer: document.referrer || undefined,
        attribution,
        tracking: {
          pixelPlanned: trackingProviders.length > 0,
          pixelStatus: 'pending',
          providers: trackingProviders,
          eventName: 'Lead',
        },
        honeypot,
      }

      const response = await fetch(submitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      let data: {
        ok?: boolean
        duplicate?: boolean
        error?: string
      }
      try {
        data = (await response.json()) as typeof data
      } catch {
        data = {}
      }

      if (!response.ok || !data.ok) {
        const error = data.error || labels.genericError
        setErrorMessage(error)
        onSubmitError?.({ error })
        return
      }

      setDone(true)
      onSubmitSuccess?.({ duplicate: Boolean(data.duplicate) })
    } catch {
      setErrorMessage(labels.genericError)
      onSubmitError?.({ error: labels.genericError })
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="flex w-full max-w-md flex-col gap-2">
        <h3 className="text-lg font-semibold text-primary md:text-xl">{successTitle}</h3>
        <p className="text-sm text-tertiary md:text-md">{successBody}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-primary">{title}</h3>
        <p className="text-sm text-tertiary">{subtitle}</p>
      </div>

      <Input
        label={labels.email}
        value={email}
        onChange={handleEmailChange}
        type="email"
        isRequired
        size="md"
        placeholder={lang === 'es' ? 'tu@email.com' : 'your@email.com'}
      />

      <input
        type="text"
        value={honeypot}
        onChange={event => setHoneypot(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <Checkbox
        size="sm"
        isSelected={consent}
        onChange={setConsent}
        label={<span className="text-xs">{consentLabel}</span>}
      />

      {errorMessage ? <p className="text-error text-xs font-medium">{errorMessage}</p> : null}

      <Button
        type="submit"
        size="lg"
        isLoading={submitting}
        isDisabled={submitting}
        className="w-full"
      >
        {submitLabel}
      </Button>
    </form>
  )
}
