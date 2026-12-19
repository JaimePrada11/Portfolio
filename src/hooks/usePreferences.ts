import { useState, useLayoutEffect } from 'react'

export function usePreferences() {
  const [en, setEn] = useState(() => document.documentElement.lang === 'en')
  const [light, setLight] = useState(
    () => document.documentElement.dataset.theme === 'light',
  )
  useLayoutEffect(() => {
    const root = document.documentElement
    root.lang = en ? 'en' : 'es'
    root.dataset.theme = light ? 'light' : 'dark'
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', light ? '#faf8f2' : '#10100f')
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        en
          ? 'Jaime Prada — Full stack development, automation, data analysis and AI agents.'
          : 'Jaime Prada — Desarrollo Full Stack, automatización, análisis de datos y agentes de IA.',
      )
    try {
      localStorage.setItem('lang', root.lang)
      localStorage.setItem('theme', root.dataset.theme)
    } catch {
      /* Preferences still work in memory when storage is blocked. */
    }
  }, [en, light])
  return {
    en,
    light,
    toggleLanguage: () => setEn((v) => !v),
    toggleTheme: () => setLight((v) => !v),
  }
}
