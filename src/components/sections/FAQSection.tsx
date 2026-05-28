import { useState } from 'react'

import { motion } from 'motion/react'
import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'
import { CONTACT_HREF } from '~/utils/site'

import { cx } from '@/utils/cx'

interface FAQSectionProps {
  lang: Lang
}

export const FAQSection = ({ lang }: FAQSectionProps) => {
  const t = getTranslations(lang)
  const [openQuestions, setOpenQuestions] = useState(new Set([0]))

  const handleToggle = (index: number) => {
    const next = new Set(openQuestions)
    if (next.has(index)) {
      next.delete(index)
    } else {
      next.add(index)
    }
    setOpenQuestions(next)
  }

  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <div className="flex w-full max-w-3xl flex-col lg:max-w-xl">
            <span className="text-sm font-semibold text-brand-secondary md:text-md">
              {t.pricingPage.faq.label}
            </span>
            <h2 className="mt-3 text-display-sm font-semibold text-primary md:text-display-md">
              {t.pricingPage.faq.title}
            </h2>
            <p className="mt-4 text-lg text-tertiary md:mt-5">
              {t.pricingPage.faq.subtitle}{' '}
              <a
                href={CONTACT_HREF}
                className="rounded-xs underline underline-offset-4 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {t.pricingPage.faq.contactLink}
              </a>
              .
            </p>
          </div>

          <div className="flex w-full flex-col gap-8">
            {t.pricingPage.faq.items.map((faq, index) => (
              <div key={faq.question}>
                <h3>
                  <button
                    onClick={() => handleToggle(index)}
                    className="flex w-full cursor-pointer items-start justify-between gap-6 rounded-md text-left outline-focus-ring select-none focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span className="text-lg font-medium text-primary">{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-6 shrink-0 items-center text-fg-quaternary"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line
                          className={cx(
                            'origin-center rotate-0 transition duration-150 ease-out',
                            openQuestions.has(index) && '-rotate-90'
                          )}
                          x1="12"
                          y1="8"
                          x2="12"
                          y2="16"
                        />
                        <line x1="8" y1="12" x2="16" y2="12" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <motion.div
                  className="overflow-hidden"
                  initial={false}
                  animate={{
                    height: openQuestions.has(index) ? 'auto' : 0,
                    opacity: openQuestions.has(index) ? 1 : 0,
                  }}
                  transition={{ type: 'spring', damping: 24, stiffness: 240, bounce: 0.4 }}
                >
                  <div className="pt-2 pr-12">
                    <p className="text-md text-tertiary">{faq.answer}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
