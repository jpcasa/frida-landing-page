import { type Lang, type Translations, translations } from './translations'

export function getTranslations(lang: Lang): Translations {
  return translations[lang]
}

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/')
  if (lang === 'en') return 'en'
  return 'es'
}
