'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getLangFromPath } from '@/lib/i18n'

// Keeps <html lang> in sync with the active language (root layout is shared by DE and EN routes).
const LangHtml = () => {
  const pathname = usePathname()
  useEffect(() => {
    const lang = getLangFromPath(pathname)
    document.documentElement.lang = lang === 'en' ? 'en' : 'de-CH'
  }, [pathname])
  return null
}

export default LangHtml
