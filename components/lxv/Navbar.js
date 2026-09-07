'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { IMAGES } from '@/lib/site'
import { ui, href, getLangFromPath, switchLangPath, LANGS } from '@/lib/i18n'

const Logo = ({ lang, onClick }) => (
  <Link href={href(lang, 'home')} onClick={onClick} className="group flex shrink-0 items-center gap-3" aria-label="LXV International Security Management">
    <Image src={IMAGES.logo} alt="" width={34} height={48} className="h-9 w-auto opacity-90 transition-opacity group-hover:opacity-100" priority />
    <span className="flex flex-col leading-none">
      <span className="text-[17px] font-semibold tracking-[0.28em] text-lxv-text">LXV</span>
      <span className="mt-1 hidden text-[8.5px] font-medium uppercase tracking-[0.24em] text-lxv-muted sm:block 2xl:hidden min-[1720px]:block">International Security Management</span>
    </span>
  </Link>
)

const LangSwitch = ({ lang, pathname, className = '', onSelect }) => {
  const t = ui(lang)
  return (
    <nav aria-label={t.langSwitch} className={`flex items-center text-[11px] font-medium uppercase tracking-[0.18em] ${className}`} data-testid="lang-switch">
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-2 h-3 w-px bg-white/20" aria-hidden="true" />}
          <Link
            href={switchLangPath(pathname, l)}
            hrefLang={l}
            lang={l}
            onClick={onSelect}
            aria-current={l === lang ? 'true' : undefined}
            className={`px-1 py-2 transition-colors hover:text-lxv-gold ${l === lang ? 'text-lxv-gold' : 'text-lxv-muted'}`}
            data-testid={`lang-${l}`}
          >
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  )
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname() || '/'
  const lang = getLangFromPath(pathname)
  const t = ui(lang)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (key) => {
    const h = href(lang, key)
    if (key === 'home') return pathname === h
    return pathname === h || pathname.startsWith(`${h}/`)
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lxv-gold focus:px-4 focus:py-2 focus:text-lxv-black">{t.skip}</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'border-b border-white/[0.06] bg-lxv-black/90 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <Logo lang={lang} />
          <nav aria-label={t.mainNav} className="hidden flex-1 items-center justify-center gap-5 px-8 2xl:flex">
            {t.nav.filter((n) => n.key !== 'home').map((n) => (
              <Link key={n.key} href={href(lang, n.key)} className={`relative whitespace-nowrap py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors hover:text-lxv-text ${isActive(n.key) ? 'text-lxv-text' : 'text-lxv-muted'}`}>
                {n.label}
                <span className={`absolute -bottom-0.5 left-0 h-px bg-lxv-gold transition-all duration-300 ${isActive(n.key) ? 'w-full' : 'w-0'}`} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-3 md:gap-5">
            <LangSwitch lang={lang} pathname={pathname} className="hidden md:flex" />
            <Link href={href(lang, 'contact')} className="btn-gold hidden whitespace-nowrap !px-5 !py-3 md:inline-flex" data-testid="nav-cta">{t.cta.nav}</Link>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.menuClose : t.menuOpen} className="flex h-11 w-11 items-center justify-center border border-white/10 text-lxv-text transition-colors hover:border-lxv-gold 2xl:hidden" data-testid="mobile-menu-toggle">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu (outside header: backdrop-filter would otherwise create a containing block) */}
      <div id="mobile-menu" className={`fixed inset-0 top-[76px] z-40 bg-lxv-black transition-all duration-500 2xl:hidden ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={!open}>
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-6">
          <div>
            <LangSwitch lang={lang} pathname={pathname} className="mb-4 justify-end md:hidden" onSelect={() => setOpen(false)} />
            <nav aria-label={t.mainNav} className="flex flex-col">
              {t.nav.map((n, i) => (
                <Link key={n.key} href={href(lang, n.key)} onClick={() => setOpen(false)} className={`flex items-center justify-between border-b border-white/[0.06] py-5 text-2xl font-medium uppercase tracking-[0.06em] transition-all ${isActive(n.key) ? 'text-lxv-gold' : 'text-lxv-text'}`} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms', opacity: open ? 1 : 0, transform: open ? 'none' : 'translateY(10px)' }}>
                  {n.label}
                  <ArrowUpRight className="h-5 w-5 text-lxv-muted" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-10 space-y-6">
            <Link href={href(lang, 'contact')} onClick={() => setOpen(false)} className="btn-gold w-full">{t.cta.nav}</Link>
            <p className="text-center text-[10px] uppercase tracking-[0.3em] text-lxv-muted">{t.values}</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
