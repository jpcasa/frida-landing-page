import { useEffect, useRef, useState } from 'react'

import {
  Building07,
  ChartBreakoutSquare,
  ChevronDown,
  Moon01,
  Share03,
  Sun,
  Users01,
} from '@untitledui/icons'
import {
  Button as AriaButton,
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Popover as AriaPopover,
} from 'react-aria-components'
import type { Lang } from '~/i18n/translations'
import { getTranslations } from '~/i18n/utils'
import { CONTACT_HREF } from '~/utils/site'

import { Button } from '@/components/base/buttons/button'
import { Dropdown } from '@/components/base/dropdown/dropdown'
import { FridaLogo } from '@/components/foundations/logo/frida-logo'
import { NavMenuItemLink } from '@/components/marketing/header-navigation/base-components/nav-menu-item'
import { cx } from '@/utils/cx'

const languages = [
  { id: 'es', label: 'Español', shortLabel: 'Es' },
  { id: 'en', label: 'English', shortLabel: 'En' },
] as const

const featureIcons = [Building07, Users01, Share03, ChartBreakoutSquare, Users01]

interface FridaHeaderProps {
  lang: Lang
}

export const FridaHeader = ({ lang }: FridaHeaderProps) => {
  const t = getTranslations(lang)
  const headerRef = useRef<HTMLElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark-mode'))
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark-mode', next)
    localStorage.theme = next ? 'dark' : 'light'
  }

  const langLabel = lang === 'en' ? 'En' : 'Es'

  return (
    <header
      ref={headerRef}
      className={cx(
        'relative flex h-18 w-full items-center justify-center md:h-20',
        mobileOpen && 'bg-primary'
      )}
    >
      <div className="flex size-full max-w-container flex-1 items-center pr-3 pl-4 md:px-8">
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-6">
            <a href={lang === 'en' ? '/en/' : '/'} aria-label="Frida Home">
              <FridaLogo className="h-8 dark:hidden" theme="light" />
              <FridaLogo className="hidden h-8 dark:block" theme="dark" />
            </a>

            {/* Desktop navigation */}
            <nav className="max-md:hidden">
              <ul className="flex items-center gap-0.5">
                {/* Features dropdown */}
                <li>
                  <AriaDialogTrigger>
                    <AriaButton className="flex cursor-pointer items-center gap-0.5 rounded-lg px-3 py-2 text-md font-semibold text-secondary outline-focus-ring transition duration-100 ease-linear hover:text-secondary_hover focus-visible:outline-2 focus-visible:outline-offset-2">
                      <span>{t.nav.features}</span>
                      <ChevronDown className="size-4 rotate-0 stroke-[2.625px] text-fg-quaternary transition duration-100 ease-linear in-aria-expanded:-rotate-180" />
                    </AriaButton>
                    <AriaPopover
                      className={({ isEntering, isExiting }) =>
                        cx(
                          'hidden origin-top will-change-transform md:block',
                          isEntering &&
                            'duration-200 ease-out animate-in fade-in slide-in-from-top-1',
                          isExiting &&
                            'duration-150 ease-in animate-out fade-out slide-out-to-top-1'
                        )
                      }
                      offset={8}
                      containerPadding={0}
                    >
                      {({ isEntering, isExiting }) => (
                        <AriaDialog
                          className={cx(
                            'origin-top outline-hidden',
                            isEntering && 'duration-200 ease-out animate-in zoom-in-95',
                            isExiting && 'duration-150 ease-in animate-out zoom-out-95'
                          )}
                        >
                          <div className="px-3 pb-2 md:p-0">
                            <nav className="overflow-hidden rounded-2xl bg-primary py-2 shadow-lg ring-1 ring-secondary_alt md:p-2">
                              <ul className="flex flex-col gap-0.5">
                                {t.nav.featuresDropdown.map((item, index) => (
                                  <li key={item.title}>
                                    <NavMenuItemLink
                                      icon={featureIcons[index]}
                                      title={item.title}
                                      subtitle={item.subtitle}
                                      href={item.href}
                                    />
                                  </li>
                                ))}
                              </ul>
                            </nav>
                          </div>
                        </AriaDialog>
                      )}
                    </AriaPopover>
                  </AriaDialogTrigger>
                </li>

                {/* Pricing link */}
                <li>
                  <a
                    href={t.nav.pricingHref}
                    className="rounded-lg px-3 py-2 text-md font-semibold text-secondary transition duration-100 ease-linear hover:text-secondary_hover"
                  >
                    {t.nav.pricing}
                  </a>
                </li>

                {/* Contact link */}
                <li>
                  <a
                    href={CONTACT_HREF}
                    className="rounded-lg px-3 py-2 text-md font-semibold text-secondary transition duration-100 ease-linear hover:text-secondary_hover"
                  >
                    {t.nav.contact}
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Dropdown.Root>
              <AriaButton className="flex cursor-pointer items-center gap-0.5 rounded-lg px-2 py-1.5 text-sm font-semibold text-tertiary outline-focus-ring transition hover:text-secondary_hover focus-visible:outline-2 focus-visible:outline-offset-2">
                {langLabel}
                <ChevronDown className="size-3.5 text-fg-quaternary" />
              </AriaButton>
              <Dropdown.Popover placement="bottom end" className="w-40">
                <Dropdown.Menu
                  items={languages}
                  onAction={key => {
                    if (key !== lang) {
                      window.location.href = key === 'en' ? '/en/' : '/'
                    }
                  }}
                >
                  {item => (
                    <Dropdown.Item key={item.id} id={item.id} isSelected={item.id === lang}>
                      {item.label}
                    </Dropdown.Item>
                  )}
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown.Root>
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex cursor-pointer items-center justify-center rounded-lg p-2 text-tertiary transition hover:text-secondary_hover"
            >
              {isDark ? <Sun className="size-5" /> : <Moon01 className="size-5" />}
            </button>
            <Button color="secondary" size="lg">
              {t.nav.login}
            </Button>
            <Button color="primary" size="lg">
              {t.nav.cta}
            </Button>
          </div>

          {/* Mobile menu */}
          <AriaDialogTrigger>
            <AriaButton
              aria-label="Toggle navigation menu"
              onPress={() => setMobileOpen(prev => !prev)}
              className={({ isFocusVisible, isHovered }) =>
                cx(
                  'group ml-auto cursor-pointer rounded-lg p-2 md:hidden',
                  isHovered && 'bg-primary_hover',
                  isFocusVisible && 'outline-2 outline-offset-2 outline-focus-ring'
                )
              }
            >
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  className="hidden text-secondary group-aria-expanded:block"
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  className="text-secondary group-aria-expanded:hidden"
                  d="M3 12H21M3 6H21M3 18H21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </AriaButton>
            <AriaPopover
              triggerRef={headerRef}
              className="scrollbar-hide w-full overflow-y-auto shadow-lg md:hidden"
              offset={0}
              crossOffset={20}
              containerPadding={0}
              placement="bottom left"
            >
              <AriaDialog className="outline-hidden">
                <nav className="w-full bg-primary shadow-lg">
                  <ul className="flex flex-col gap-0.5 py-5">
                    {/* Features with expandable dropdown */}
                    <li className="flex flex-col gap-0.5">
                      <button
                        aria-expanded={mobileDropdownOpen}
                        onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-md font-semibold text-primary hover:bg-primary_hover"
                      >
                        {t.nav.features}
                        <ChevronDown
                          className={cx(
                            'size-4 stroke-[2.625px] text-fg-quaternary transition duration-100 ease-linear',
                            mobileDropdownOpen ? '-rotate-180' : 'rotate-0'
                          )}
                        />
                      </button>
                      {mobileDropdownOpen && (
                        <ul className="flex flex-col gap-0.5 pb-2">
                          {t.nav.featuresDropdown.map((item, index) => {
                            const Icon = featureIcons[index]
                            return (
                              <li key={item.title}>
                                <a
                                  href={item.href}
                                  className="flex items-start gap-3 px-6 py-2.5 hover:bg-primary_hover"
                                >
                                  <Icon className="mt-0.5 size-4 shrink-0 text-fg-brand-primary" />
                                  <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-primary">
                                      {item.title}
                                    </span>
                                    <span className="text-xs text-tertiary">{item.subtitle}</span>
                                  </div>
                                </a>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </li>

                    {/* Pricing link */}
                    <li>
                      <a
                        href={t.nav.pricingHref}
                        className="flex items-center px-4 py-3 text-md font-semibold text-primary hover:bg-primary_hover"
                      >
                        {t.nav.pricing}
                      </a>
                    </li>

                    {/* Contact link */}
                    <li>
                      <a
                        href={CONTACT_HREF}
                        className="flex items-center px-4 py-3 text-md font-semibold text-primary hover:bg-primary_hover"
                      >
                        {t.nav.contact}
                      </a>
                    </li>
                  </ul>

                  <div className="flex flex-col gap-3 border-t border-secondary px-4 py-6">
                    <div className="flex items-center gap-3 px-1 py-2">
                      {languages.map(l => (
                        <a
                          key={l.id}
                          href={l.id === 'en' ? '/en/' : '/'}
                          className={cx(
                            'rounded-lg px-2 py-1.5 text-sm font-semibold transition',
                            l.id === lang
                              ? 'bg-primary_hover text-primary'
                              : 'text-tertiary hover:text-secondary_hover'
                          )}
                        >
                          {l.shortLabel}
                        </a>
                      ))}
                      <button
                        onClick={toggleTheme}
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        className="flex cursor-pointer items-center justify-center rounded-lg p-1 text-tertiary transition hover:text-secondary_hover"
                      >
                        {isDark ? <Sun className="size-5" /> : <Moon01 className="size-5" />}
                      </button>
                    </div>
                    <Button size="lg">{t.nav.cta}</Button>
                    <Button color="secondary" size="lg">
                      {t.nav.login}
                    </Button>
                  </div>
                </nav>
              </AriaDialog>
            </AriaPopover>
          </AriaDialogTrigger>
        </div>
      </div>
    </header>
  )
}
