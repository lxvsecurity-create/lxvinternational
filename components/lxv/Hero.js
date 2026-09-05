import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { IMAGES } from '@/lib/site'

const TRUST = ['Schweizer Qualitätsanspruch', 'Operative Erfahrung', 'Diskretion', 'Strukturierte Einsatzführung']

const Hero = () => (
  <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-lxv-black" aria-labelledby="hero-title">
    <div className="absolute inset-0">
      <Image src={IMAGES.heroArchitecture} alt="Moderne Glasarchitektur bei Nacht – Sinnbild für strukturierte, diskrete Sicherheit" fill priority sizes="100vw" className="object-cover object-center opacity-[0.55] scale-[1.03] animate-[fade-up_1.6s_ease-out]" />
      <div className="absolute inset-0 bg-gradient-to-r from-lxv-black via-lxv-black/70 to-lxv-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-lxv-black via-lxv-black/40 to-lxv-black/30" />
    </div>

    <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-14 pt-40 lg:px-10 lg:pb-20">
      <div className="max-w-4xl">
        <p className="eyebrow animate-fade-up" style={{ animationDelay: '150ms', opacity: 0 }}>LXV International Security Management · Schweiz</p>
        <h1 id="hero-title" className="h-display mt-8 text-[3.2rem] sm:text-7xl lg:text-[7rem]">
          {['Sicherheit.', 'Diskretion.', 'Präzision.'].map((w, i) => (
            <span key={w} className="block animate-fade-up" style={{ animationDelay: `${300 + i * 140}ms`, opacity: 0 }}>{w}</span>
          ))}
        </h1>
        <div className="mt-10 h-px w-24 origin-left bg-lxv-gold animate-gold-line" style={{ animationDelay: '900ms', transform: 'scaleX(0)' }} />
        <p className="mt-8 max-w-2xl text-lg font-medium leading-snug text-lxv-text animate-fade-up md:text-2xl" style={{ animationDelay: '950ms', opacity: 0 }}>
          Professionelles Security Management für Unternehmen, Privatkunden und anspruchsvolle Einsatzumgebungen.
        </p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-lxv-muted animate-fade-up" style={{ animationDelay: '1100ms', opacity: 0 }}>
          LXV International Security Management verbindet operative Erfahrung, professionelle Führung und moderne Sicherheitsstrukturen mit Schweizer Qualitätsanspruch.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row animate-fade-up" style={{ animationDelay: '1250ms', opacity: 0 }}>
          <Link href="/kontakt" className="btn-gold" data-testid="hero-cta-primary">Sicherheitsberatung anfragen <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/dienstleistungen" className="btn-outline" data-testid="hero-cta-secondary">Leistungen entdecken</Link>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-7 md:grid-cols-4 animate-fade-up" style={{ animationDelay: '1400ms', opacity: 0 }} aria-label="Vertrauensmerkmale">
        {TRUST.map((t) => (
          <div key={t} className="flex items-start gap-3">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-lxv-gold" />
            <span className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-lxv-text/80">{t}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Hero
