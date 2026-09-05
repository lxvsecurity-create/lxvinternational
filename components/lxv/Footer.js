import Link from 'next/link'
import Image from 'next/image'
import { SITE, IMAGES } from '@/lib/site'
import { SERVICES } from '@/lib/content'

const cols = [
  { title: 'Unternehmen', links: [
    { href: '/unternehmen', label: 'Unternehmen' },
    { href: '/founder', label: 'Founder' },
    { href: '/technologie', label: 'Technologie' },
    { href: '/academy', label: 'LXV Academy' },
    { href: '/branchen', label: 'Branchen' },
    { href: '/karriere', label: 'Karriere' },
  ] },
  { title: 'Dienstleistungen', links: SERVICES.map((s) => ({ href: `/dienstleistungen/${s.slug}`, label: s.title })) },
  { title: 'Rechtliches', links: [
    { href: '/kontakt', label: 'Kontakt' },
    { href: '/impressum', label: 'Impressum' },
    { href: '/datenschutz', label: 'Datenschutz' },
  ] },
]

const Footer = () => (
  <footer className="border-t border-white/[0.06] bg-lxv-black" role="contentinfo">
    <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <Image src={IMAGES.logo} alt="LXV Emblem" width={40} height={56} className="h-12 w-auto opacity-90" />
            <div>
              <p className="text-lg font-semibold tracking-[0.28em]">LXV</p>
              <p className="text-[9px] uppercase tracking-[0.24em] text-lxv-muted">International Security Management</p>
            </div>
          </div>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-lxv-muted">{SITE.claim}</p>
          <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-lxv-gold/80">Sicherheit · Diskretion · Präzision · Vertrauen</p>
        </div>
        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          {cols.map((c) => (
            <nav key={c.title} aria-label={`Footer ${c.title}`}>
              <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-lxv-text">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="text-sm text-lxv-muted transition-colors hover:text-lxv-gold">{l.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.06] pt-8 text-xs text-lxv-muted md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {SITE.name}. {SITE.address.country}.</p>
        <p className="uppercase tracking-[0.2em]">Precision over noise. Credibility over exaggeration.</p>
      </div>
      <p className="mt-6 text-center text-[10px] uppercase tracking-[0.24em] text-lxv-muted/70" data-testid="powered-by">
        Powered by <span className="text-lxv-champagne">Blueether</span>
      </p>
    </div>
  </footer>
)

export default Footer
