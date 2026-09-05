'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NAV, IMAGES } from '@/lib/site'

const Logo = ({ onClick }) => (
  <Link href="/" onClick={onClick} className="group flex shrink-0 items-center gap-3" aria-label="LXV International Security Management – Startseite">
    <Image src={IMAGES.logo} alt="" width={34} height={48} className="h-9 w-auto opacity-90 transition-opacity group-hover:opacity-100" priority />
    <span className="flex flex-col leading-none">
      <span className="text-[17px] font-semibold tracking-[0.28em] text-lxv-text">LXV</span>
      <span className="mt-1 hidden text-[8.5px] font-medium uppercase tracking-[0.24em] text-lxv-muted sm:block 2xl:hidden min-[1720px]:block">International Security Management</span>
    </span>
  </Link>
)

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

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

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname?.startsWith(href))

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'border-b border-white/[0.06] bg-lxv-black/90 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-6 lg:px-10">
        <Logo />
        <nav aria-label="Hauptnavigation" className="hidden flex-1 items-center justify-center gap-5 px-8 2xl:flex">
          {NAV.filter((n) => n.href !== '/').map((n) => (
            <Link key={n.href} href={n.href} className={`relative whitespace-nowrap py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors hover:text-lxv-text ${isActive(n.href) ? 'text-lxv-text' : 'text-lxv-muted'}`}>
              {n.label}
              <span className={`absolute -bottom-0.5 left-0 h-px bg-lxv-gold transition-all duration-300 ${isActive(n.href) ? 'w-full' : 'w-0'}`} />
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-4">
          <Link href="/kontakt" className="btn-gold hidden whitespace-nowrap !px-5 !py-3 md:inline-flex" data-testid="nav-cta">Sicherheitsberatung anfragen</Link>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Menü schliessen' : 'Menü öffnen'} className="flex h-11 w-11 items-center justify-center border border-white/10 text-lxv-text transition-colors hover:border-lxv-gold 2xl:hidden" data-testid="mobile-menu-toggle">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu (outside header: backdrop-filter would otherwise create a containing block) */}
      <div id="mobile-menu" className={`fixed inset-0 top-[76px] z-40 bg-lxv-black transition-all duration-500 2xl:hidden ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={!open}>
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-8">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV.map((n, i) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`flex items-center justify-between border-b border-white/[0.06] py-5 text-2xl font-medium uppercase tracking-[0.06em] transition-all ${isActive(n.href) ? 'text-lxv-gold' : 'text-lxv-text'}`} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms', opacity: open ? 1 : 0, transform: open ? 'none' : 'translateY(10px)' }}>
                {n.label}
                <ArrowUpRight className="h-5 w-5 text-lxv-muted" />
              </Link>
            ))}
          </nav>
          <div className="mt-10 space-y-6">
            <Link href="/kontakt" onClick={() => setOpen(false)} className="btn-gold w-full">Sicherheitsberatung anfragen</Link>
            <p className="text-center text-[10px] uppercase tracking-[0.3em] text-lxv-muted">Sicherheit · Diskretion · Präzision · Vertrauen</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
