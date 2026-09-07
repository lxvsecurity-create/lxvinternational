'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ui, href, getLangFromPath } from '@/lib/i18n'

const NotFound = () => {
  const lang = getLangFromPath(usePathname() || '/')
  const t = ui(lang).notFound
  return (
    <section className="flex min-h-[80vh] items-center bg-lxv-black pt-24">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <p className="eyebrow">404</p>
        <h1 className="h-display mt-6 text-5xl md:text-7xl">{t.title}</h1>
        <p className="mt-6 max-w-md text-lxv-muted">{t.body}</p>
        <Link href={href(lang, 'home')} className="btn-gold mt-10">{t.cta}</Link>
      </div>
    </section>
  )
}

export default NotFound
