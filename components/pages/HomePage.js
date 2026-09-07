import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Hero from '@/components/lxv/Hero'
import SectionHeader from '@/components/lxv/SectionHeader'
import ServiceCard from '@/components/lxv/ServiceCard'
import IndustryCard from '@/components/lxv/IndustryCard'
import SecuritySystem from '@/components/lxv/SecuritySystem'
import TechnologyDashboard from '@/components/lxv/TechnologyDashboard'
import FounderSection from '@/components/lxv/FounderSection'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { getContent } from '@/lib/content'
import { IMAGES } from '@/lib/site'
import { ui, href } from '@/lib/i18n'

const T = {
  de: {
    pos: { eyebrow: 'LXV Security Management', title: ['Mehr als', 'Sicherheitspersonal.'], p1: 'Professionelle Sicherheit beginnt nicht erst beim Einsatz.', p2: 'Sie beginnt bei Risikoanalyse, Planung, Führung, Kommunikation, Kontrolle und klar definierten Prozessen.', p3: 'LXV verfolgt einen integrierten Ansatz, bei dem Personal, operative Führung und moderne Sicherheitsstrukturen gemeinsam funktionieren.' },
    services: { eyebrow: 'Dienstleistungen', title: ['Sicherheitslösungen', 'für anspruchsvolle', 'Umgebungen.'] },
    system: { eyebrow: 'Integriertes Betriebsmodell', title: ['Das LXV', 'Security System'], lead: 'Vier verbundene Ebenen, die gemeinsam funktionieren – vom eingesetzten Personal bis zur kontrollierten Qualität.' },
    tech: { eyebrow: 'Technologie', title: ['Technologie für', 'mehr operative', 'Kontrolle.'], lead: 'LXV entwickelt schrittweise eine eigene digitale Infrastruktur, um Einsätze, Mitarbeitende, Standorte, Rundgänge und Vorfälle transparent zu verbinden.', badge: 'LXV Digital Infrastructure · im Aufbau', link: 'Digitale Security Infrastructure', note: 'Digitale Infrastruktur im schrittweisen Aufbau. Darstellung zeigt das Zielbild – keine aktuell produktive Plattform.' },
    industries: { eyebrow: 'Branchen & Umgebungen', title: ['Jede Umgebung', 'erfordert ein anderes', 'Sicherheitskonzept.'], lead: 'LXV entwickelt Konzepte für Umgebungen mit hohem Anspruch an Diskretion, Ordnung und Verlässlichkeit. Die folgenden Bereiche sind Zielumgebungen unserer Arbeit.' },
    academy: { eyebrow: 'LXV Academy', title: ['Qualität beginnt', 'mit Ausbildung.'], lead: 'Die LXV Academy ist als internes Ausbildungs- und Qualitätssystem konzipiert. Sie definiert, wie LXV Mitarbeitende vorbereitet, führt und weiterentwickelt.', badge: 'LXV Academy · im Aufbau', link: 'Zur Academy' },
    quality: { eyebrow: 'Standards', title: ['Vertrauen', 'braucht Standards.'], lead: 'Orientierung an professionellen Sicherheits-, Qualitäts- und Compliance-Standards.' },
    why: { eyebrow: 'Differenzierung', title: 'Warum LXV?', q1: 'Premium bedeutet für LXV nicht Luxus um seiner selbst willen.', q2: 'Premium bedeutet Vorbereitung, Zuverlässigkeit, Diskretion, Kontrolle und konstant hohe Qualität.' },
  },
  en: {
    pos: { eyebrow: 'LXV Security Management', title: ['More than', 'security personnel.'], p1: 'Professional security does not begin with the assignment.', p2: 'It begins with risk analysis, planning, leadership, communication, control and clearly defined processes.', p3: 'LXV follows an integrated approach in which personnel, operational leadership and modern security structures work together.' },
    services: { eyebrow: 'Services', title: ['Security solutions', 'for demanding', 'environments.'] },
    system: { eyebrow: 'Integrated Operating Model', title: ['The LXV', 'Security System'], lead: 'Four connected layers that work together – from deployed personnel to controlled quality.' },
    tech: { eyebrow: 'Technology', title: ['Technology for', 'greater operational', 'control.'], lead: 'LXV is progressively developing its own digital infrastructure to connect assignments, personnel, sites, patrols and incidents transparently.', badge: 'LXV Digital Infrastructure · in development', link: 'Digital Security Infrastructure', note: 'Digital infrastructure in progressive development. The view shows the target state – not a platform currently in production.' },
    industries: { eyebrow: 'Industries & Environments', title: ['Every environment', 'requires a different', 'security concept.'], lead: 'LXV develops concepts for environments with high demands on discretion, order and reliability. The following areas are target environments of our work.' },
    academy: { eyebrow: 'LXV Academy', title: ['Quality begins', 'with training.'], lead: 'The LXV Academy is designed as an internal training and quality framework. It defines how LXV prepares, leads and develops its personnel.', badge: 'LXV Academy · in development', link: 'To the Academy' },
    quality: { eyebrow: 'Standards', title: ['Trust', 'requires standards.'], lead: 'Guided by professional security, quality and compliance standards.' },
    why: { eyebrow: 'Differentiation', title: 'Why LXV?', q1: 'For LXV, premium does not mean luxury for its own sake.', q2: 'Premium means preparation, reliability, discretion, control and consistently high quality.' },
  },
}

const Section = ({ children, className = '', id }) => (
  <section id={id} className={`border-t border-white/[0.06] ${className}`}>
    <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">{children}</div>
  </section>
)

const Badge = ({ children }) => (
  <Reveal delay={150} className="mt-10 inline-flex items-center gap-3 border border-lxv-gold/40 px-4 py-2.5">
    <span className="h-1.5 w-1.5 rounded-full bg-lxv-gold animate-pulse-soft" aria-hidden="true" />
    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-lxv-gold">{children}</span>
  </Reveal>
)

const HomePage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const c = getContent(lang)
  const u = ui(lang)

  return (
    <>
      <Hero lang={lang} />

      <Section className="bg-lxv-black" id="positioning">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6"><SectionHeader eyebrow={t.pos.eyebrow} title={t.pos.title} /></div>
          <Reveal delay={120} className="prose-lxv lg:col-span-5 lg:col-start-8 lg:pt-16">
            <p><strong>{t.pos.p1}</strong></p><p>{t.pos.p2}</p><p>{t.pos.p3}</p>
          </Reveal>
        </div>
        <div className="mt-20 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {c.POSITIONING_CARDS.map((x, i) => (
            <Reveal key={x.t} delay={i * 90} className="h-full">
              <div className="card-hover group flex h-full flex-col bg-lxv-black p-8 lg:p-10" data-testid={`positioning-card-${i}`}>
                <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span>
                <h3 className="mt-10 text-2xl font-semibold uppercase tracking-[0.06em]">{x.t}</h3>
                <div className="mt-5 h-px w-10 bg-lxv-gold/50 transition-all duration-500 group-hover:w-16 group-hover:bg-lxv-gold" aria-hidden="true" />
                <p className="mt-6 text-sm leading-relaxed text-lxv-muted">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-lxv-900" id="services">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow={t.services.eyebrow} title={t.services.title} />
          <Reveal delay={150}><Link href={href(lang, 'services')} className="btn-ghost">{u.cta.allServices} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Reveal>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {c.SERVICES.map((s, i) => <ServiceCard key={s.slug} service={s} lang={lang} index={i} />)}
        </div>
      </Section>

      <Section className="bg-lxv-black" id="system">
        <SectionHeader eyebrow={t.system.eyebrow} title={t.system.title} lead={t.system.lead} />
        <div className="mt-16"><SecuritySystem lang={lang} /></div>
      </Section>

      <Section className="relative overflow-hidden bg-lxv-900" id="technology">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12]"><Image src={IMAGES.network} alt="" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-b from-lxv-900 via-lxv-900/60 to-lxv-900" /></div>
        <div className="relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow={t.tech.eyebrow} title={t.tech.title} lead={t.tech.lead} />
            <Badge>{t.tech.badge}</Badge>
            <Reveal delay={200} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3">
              {c.TECH_MODULES.map((m) => (
                <span key={m} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-lxv-muted"><span className="h-px w-3 shrink-0 bg-lxv-gold/60" aria-hidden="true" />{m}</span>
              ))}
            </Reveal>
            <Reveal delay={250} className="mt-10"><Link href={href(lang, 'technology')} className="btn-ghost">{t.tech.link} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Reveal>
          </div>
          <Reveal delay={200} className="lg:col-span-7">
            <TechnologyDashboard lang={lang} />
            <p className="mt-4 text-xs text-lxv-muted">{t.tech.note}</p>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-lxv-black" id="industries">
        <SectionHeader eyebrow={t.industries.eyebrow} title={t.industries.title} lead={t.industries.lead} />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.INDUSTRIES.map((ind, i) => <IndustryCard key={ind.t} industry={ind} lang={lang} index={i} />)}
        </div>
      </Section>

      <FounderSection lang={lang} />

      <Section className="bg-lxv-900" id="academy">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeader eyebrow={t.academy.eyebrow} title={t.academy.title} lead={t.academy.lead} />
            <Badge>{t.academy.badge}</Badge>
            <Reveal delay={200} className="mt-10"><Link href={href(lang, 'academy')} className="btn-ghost">{t.academy.link} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Reveal>
          </div>
          <Reveal delay={150} className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-px bg-white/[0.06] sm:grid-cols-3">
              {c.ACADEMY_THEMES.map((x, i) => (
                <div key={x} className="flex min-h-[110px] items-end bg-lxv-900 p-5">
                  <div><span className="text-[10px] tracking-[0.3em] text-lxv-gold/70">0{i + 1}</span><p className="mt-2 text-sm font-medium uppercase tracking-[0.08em]">{x}</p></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-lxv-black" id="quality">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader eyebrow={t.quality.eyebrow} title={t.quality.title} lead={t.quality.lead} /></div>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-px bg-white/[0.06] md:grid-cols-4">
              {c.QUALITY_GRID.map((q, i) => (
                <div key={q} className="group flex aspect-square flex-col justify-between bg-lxv-black p-5 transition-colors hover:bg-lxv-900" data-testid={`quality-${i}`}>
                  <span className="h-px w-6 bg-lxv-gold/60 transition-all group-hover:w-10" aria-hidden="true" />
                  <p className="text-xs font-medium uppercase tracking-[0.14em] leading-relaxed">{q}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-lxv-900" id="why">
        <SectionHeader eyebrow={t.why.eyebrow} title={t.why.title} />
        <div className="mt-14 grid gap-px bg-white/[0.06] md:grid-cols-5">
          {c.WHY_LXV.map((w, i) => (
            <Reveal key={w.t} delay={i * 80} className="h-full">
              <div className="flex h-full flex-col bg-lxv-900 p-7">
                <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span>
                <h3 className="mt-8 text-base font-semibold uppercase tracking-[0.08em]">{w.t}</h3>
                <p className="mt-4 text-sm leading-relaxed text-lxv-muted">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 max-w-3xl border-l border-lxv-gold/60 pl-8">
          <p className="font-serif text-2xl italic leading-snug text-lxv-text/90 md:text-3xl">{t.why.q1}</p>
          <p className="mt-4 text-base leading-relaxed text-lxv-muted md:text-lg">{t.why.q2}</p>
        </Reveal>
      </Section>

      <CTASection lang={lang} image={IMAGES.zurichNight} />
    </>
  )
}

export default HomePage
