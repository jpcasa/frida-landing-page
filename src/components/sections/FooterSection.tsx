import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'

import { Button } from '@/components/base/buttons/button'
import { Form } from '@/components/base/form/form'
import { Input } from '@/components/base/input/input'
import { FridaLogo } from '@/components/foundations/logo/frida-logo'
import { Facebook, Instagram, LinkedIn, TikTok, X } from '@/components/foundations/social-icons'

interface FooterSectionProps {
  lang: Lang
}

const footerSocials = [
  { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', icon: LinkedIn, href: 'https://www.linkedin.com/' },
  { label: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/' },
  { label: 'X (formerly Twitter)', icon: X, href: 'https://x.com/' },
  { label: 'TikTok', icon: TikTok, href: 'https://www.tiktok.com/' },
]

export const FooterSection = ({ lang }: FooterSectionProps) => {
  const t = getTranslations(lang)

  return (
    <footer>
      {/* Newsletter */}
      <div className="bg-secondary_alt py-10 md:py-12">
        <div className="mx-auto max-w-container px-4 md:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
            <div className="flex flex-col gap-2">
              <p id="newsletter-label" className="text-lg font-semibold text-primary md:text-xl">
                {t.footer.newsletter.title}
              </p>
              <p id="newsletter-hint" className="text-md text-tertiary">
                {t.footer.newsletter.subtitle}
              </p>
            </div>
            <Form
              onSubmit={e => {
                e.preventDefault()
                const data = Object.fromEntries(new FormData(e.currentTarget))
                console.log('Newsletter signup:', data)
              }}
              className="w-full sm:w-100"
            >
              <div className="flex flex-col gap-4 sm:flex-row">
                <Input
                  isRequired
                  aria-labelledby="newsletter-label"
                  aria-describedby="newsletter-hint"
                  id="email"
                  name="email"
                  type="email"
                  placeholder={t.footer.newsletter.placeholder}
                  size="md"
                  wrapperClassName="flex-1"
                />
                <Button type="submit" size="lg">
                  {t.footer.newsletter.cta}
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-primary py-12 md:pt-16">
        <div className="mx-auto max-w-container px-4 md:px-8">
          <div className="flex flex-col gap-12 md:gap-16 xl:flex-row">
            <div className="flex flex-col items-start gap-6 md:w-80">
              <FridaLogo className="h-8 w-min shrink-0 dark:hidden" theme="light" />
              <FridaLogo className="hidden h-8 w-min shrink-0 dark:block" theme="dark" />
              <p className="text-md text-tertiary">{t.footer.description}</p>
            </div>
            <nav className="flex-1">
              <ul className="grid grid-cols-2 gap-8 md:grid-cols-3">
                {t.footer.nav.map(category => (
                  <li key={category.label}>
                    <h4 className="text-sm font-semibold text-quaternary">{category.label}</h4>
                    <ul className="mt-4 flex flex-col gap-3">
                      {category.items.map(item => (
                        <li key={item.label}>
                          <Button color="link-gray" size="lg" href={item.href}>
                            {item.label}
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="relative mt-12 flex flex-col-reverse justify-between gap-6 pt-8 md:mt-16 md:flex-row">
            <div className="absolute top-0 left-0 h-px w-full bg-border-secondary" />
            <p className="text-md text-quaternary">{t.footer.copyright}</p>
            <div className="flex items-center gap-6">
              <a
                href={t.footer.langSwitch.href}
                className="text-sm font-medium text-tertiary transition hover:text-secondary_hover"
              >
                {t.footer.langSwitch.label}
              </a>
              <ul className="flex gap-6">
                {footerSocials.map(({ label, icon: Icon, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-fg-quaternary outline-focus-ring transition duration-100 ease-linear hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <Icon size={24} aria-label={label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
