import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FOUNDER } from '@/lib/content'
import { IMAGES } from '@/lib/site'
import Reveal from './Reveal'

const FounderSection = () => (
  <section className="border-t border-white/[0.06] bg-lxv-black" aria-labelledby="founder-title">
    <div className="mx-auto max-w-[1400px] px-6 py-28 lg:px-10 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={IMAGES.founder2} alt={`${FOUNDER.name}, ${FOUNDER.role}`} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top grayscale-[20%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-lxv-black/70 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 border border-white/10 bg-lxv-900/95 p-5 backdrop-blur md:left-10 md:right-auto md:max-w-xs">
            <p className="text-sm font-semibold uppercase tracking-[0.08em]">{FOUNDER.name}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-lxv-gold">{FOUNDER.role}</p>
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-7 lg:pl-8">
          <p className="eyebrow">Founder</p>
          <h2 id="founder-title" className="h-display mt-6 text-4xl md:text-5xl lg:text-[3.6rem]">
            <span className="block">Operative Erfahrung.</span>
            <span className="block">Strategische Führung.</span>
          </h2>
          <p className="mt-8 text-base leading-relaxed text-lxv-muted md:text-lg">
            LXV wurde von einem Praktiker gegründet. Die Erfahrung aus operativer Sicherheitsarbeit, Schichtleitung und Krisenintervention prägt, wie LXV Sicherheit plant, führt und kontrolliert.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {FOUNDER.experience.map((e) => (
              <li key={e} className="flex items-start gap-3 text-sm text-lxv-text/85"><span className="mt-[9px] h-px w-4 shrink-0 bg-lxv-gold" />{e}</li>
            ))}
          </ul>
          <blockquote className="mt-10 border-l border-lxv-gold/60 pl-6 font-serif text-2xl italic leading-snug text-lxv-text/90 md:text-[1.75rem]">
            „{FOUNDER.quote}“
          </blockquote>
          <Link href="/founder" className="btn-ghost mt-10" data-testid="founder-more">Mehr über den Founder <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </div>
    </div>
  </section>
)

export default FounderSection
