'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { SITE, IMAGES } from '@/lib/site'
import { getContent } from '@/lib/content'
import { ui, href, getLangFromPath } from '@/lib/i18n'

const Footer = () => {
  const pathname = usePathname() || '/'
  const lang = getLangFromPath(pathname)
  const t = ui(lang)
  const c = getContent(lang)
  const navLabel = (key) => t.nav.find((n) => n.key === key)?.label || key

  const cols = [
    { title: t.footer.company, links: [
      { href: href(lang, 'company'), label: navLabel('company') },
      { href: href(lang, 'founder'), label: navLabel('founder') },
      { href: href(lang, 'technology'), label: navLabel('technology') },
      { href: href(lang, 'academy'), label: t.footer.academy },
      { href: href(lang, 'industries'), label: navLabel('industries') },
      { href: href(lang, 'careers'), label: navLabel('careers') },
    ] },
    { title: t.footer.services, links: c.SERVICES.map((s) => ({ href: href(lang, 'service', s.slug), label: s.title })) },
    { title: t.footer.legal, links: [
      { href: href(lang, 'contact'), label: navLabel('contact') },
      { href: href(lang, 'imprint'), label: lang === 'en' ? 'Legal Notice' : 'Impressum' },
      { href: href(lang, 'privacy'), label: lang === 'en' ? 'Privacy Policy' : 'Datenschutz' },
    ] },
  ]

  return (
    <footer className="border-t border-white/[0.06] bg-lxv-black" role="contentinfo">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <Image src={IMAGES.logo} alt="LXV" width={40} height={56} className="h-12 w-auto opacity-90" />
              <div>
                <p className="text-lg font-semibold tracking-[0.28em]">LXV</p>
                <p className="text-[9px] uppercase tracking-[0.24em] text-lxv-muted">International Security Management</p>
              </div>
            </div>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-lxv-muted">{SITE.claim[lang]}</p>
            <address className="mt-8 space-y-2 text-sm not-italic text-lxv-muted">
              <p>{SITE.location[lang]}</p>
              <p><a href={`tel:${SITE.phoneTel}`} className="transition-colors hover:text-lxv-gold" data-testid="footer-phone">{SITE.phoneDisplay}</a></p>
              <p><a href={`mailto:${SITE.email}`} className="transition-colors hover:text-lxv-gold" data-testid="footer-email">{SITE.email}</a></p>
            </address>
            <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-lxv-gold/80">{t.values}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {cols.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-lxv-text">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-sm text-lxv-muted transition-colors hover:text-lxv-gold">{l.label}</Link></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.06] pt-8 text-xs text-lxv-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. {SITE.country[lang]}.</p>
          <p className="uppercase tracking-[0.2em]">Precision over noise. Credibility over exaggeration.</p>
        </div>
        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.24em] text-lxv-muted/70" data-testid="powered-by">
          {t.footer.poweredBy} <span className="text-lxv-champagne">Blueether</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
