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
import { SERVICES, POSITIONING_CARDS, TECH_MODULES, INDUSTRIES, ACADEMY_THEMES, QUALITY_GRID, WHY_LXV } from '@/lib/content'
import { IMAGES } from '@/lib/site'

const Section = ({ children, className = '', id, labelledBy }) => (
  <section id={id} aria-labelledby={labelledBy} className={`border-t border-white/[0.06] ${className}`}>
    <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">{children}</div>
  </section>
)

const App = () => {
  return (
    <>
      <Hero />

      {/* 2 – Positioning */}
      <Section className="bg-lxv-black" id="positionierung">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader eyebrow="LXV Security Management" title={['Mehr als', 'Sicherheitspersonal.']} />
          </div>
          <Reveal delay={120} className="prose-lxv lg:col-span-5 lg:col-start-8 lg:pt-16">
            <p><strong>Professionelle Sicherheit beginnt nicht erst beim Einsatz.</strong></p>
            <p>Sie beginnt bei Risikoanalyse, Planung, Führung, Kommunikation, Kontrolle und klar definierten Prozessen.</p>
            <p>LXV verfolgt einen integrierten Ansatz, bei dem Personal, operative Führung und moderne Sicherheitsstrukturen gemeinsam funktionieren.</p>
          </Reveal>
        </div>
        <div className="mt-20 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {POSITIONING_CARDS.map((c, i) => (
            <Reveal key={c.t} delay={i * 90} className="h-full">
              <div className="card-hover group flex h-full flex-col bg-lxv-black p-8 lg:p-10" data-testid={`positioning-card-${i}`}>
                <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span>
                <h3 className="mt-10 text-2xl font-semibold uppercase tracking-[0.06em]">{c.t}</h3>
                <div className="mt-5 h-px w-10 bg-lxv-gold/50 transition-all duration-500 group-hover:w-16 group-hover:bg-lxv-gold" />
                <p className="mt-6 text-sm leading-relaxed text-lxv-muted">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3 – Services */}
      <Section className="bg-lxv-900" id="leistungen">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow="Dienstleistungen" title={['Sicherheitslösungen', 'für anspruchsvolle', 'Umgebungen.']} />
          <Reveal delay={150}><Link href="/dienstleistungen" className="btn-ghost">Alle Leistungen <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
        </div>
      </Section>

      {/* 4 – Security System */}
      <Section className="bg-lxv-black" id="system">
        <SectionHeader eyebrow="Integriertes Betriebsmodell" title={['Das LXV', 'Security System']} lead="Vier verbundene Ebenen, die gemeinsam funktionieren – vom eingesetzten Personal bis zur kontrollierten Qualität." />
        <div className="mt-16"><SecuritySystem /></div>
      </Section>

      {/* 5 – Technology */}
      <Section className="relative overflow-hidden bg-lxv-900" id="technologie">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12]"><Image src={IMAGES.network} alt="" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-b from-lxv-900 via-lxv-900/60 to-lxv-900" /></div>
        <div className="relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Technologie" title={['Technologie für', 'mehr operative', 'Kontrolle.']} lead="LXV entwickelt schrittweise eine eigene digitale Infrastruktur, um Einsätze, Mitarbeitende, Standorte, Rundgänge und Vorfälle transparent zu verbinden." />
            <Reveal delay={150} className="mt-10 inline-flex items-center gap-3 border border-lxv-gold/40 px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lxv-gold animate-pulse-soft" />
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-lxv-gold">LXV Digital Infrastructure · im Aufbau</span>
            </Reveal>
            <Reveal delay={200} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3">
              {TECH_MODULES.map((m) => (
                <span key={m} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-lxv-muted"><span className="h-px w-3 shrink-0 bg-lxv-gold/60" />{m}</span>
              ))}
            </Reveal>
            <Reveal delay={250} className="mt-10"><Link href="/technologie" className="btn-ghost">Digitale Security Infrastructure <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <Reveal delay={200} className="lg:col-span-7">
            <TechnologyDashboard />
            <p className="mt-4 text-xs text-lxv-muted">Digitale Infrastruktur im schrittweisen Aufbau. Darstellung zeigt das Zielbild – keine aktuell produktive Plattform.</p>
          </Reveal>
        </div>
      </Section>

      {/* 6 – Industries */}
      <Section className="bg-lxv-black" id="branchen">
        <SectionHeader eyebrow="Branchen & Umgebungen" title={['Jede Umgebung', 'erfordert ein anderes', 'Sicherheitskonzept.']} lead="LXV entwickelt Konzepte für Umgebungen mit hohem Anspruch an Diskretion, Ordnung und Verlässlichkeit. Die folgenden Bereiche sind Zielumgebungen unserer Arbeit." />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => <IndustryCard key={ind.t} industry={ind} index={i} />)}
        </div>
      </Section>

      {/* 7 – Founder */}
      <FounderSection />

      {/* 8 – Academy */}
      <Section className="bg-lxv-900" id="academy">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeader eyebrow="LXV Academy" title={['Qualität beginnt', 'mit Ausbildung.']} lead="Die LXV Academy ist als internes Ausbildungs- und Qualitätssystem konzipiert. Sie definiert, wie LXV Mitarbeitende vorbereitet, führt und weiterentwickelt." />
            <Reveal delay={150} className="mt-8 inline-flex items-center gap-3 border border-lxv-gold/40 px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lxv-gold animate-pulse-soft" />
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-lxv-gold">LXV Academy · im Aufbau</span>
            </Reveal>
            <Reveal delay={200} className="mt-10"><Link href="/academy" className="btn-ghost">Zur Academy <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <Reveal delay={150} className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-px bg-white/[0.06] sm:grid-cols-3">
              {ACADEMY_THEMES.map((t, i) => (
                <div key={t} className="flex min-h-[110px] items-end bg-lxv-900 p-5">
                  <div>
                    <span className="text-[10px] tracking-[0.3em] text-lxv-gold/70">0{i + 1}</span>
                    <p className="mt-2 text-sm font-medium uppercase tracking-[0.08em]">{t}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 9 – Quality */}
      <Section className="bg-lxv-black" id="qualitaet">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Standards" title={['Vertrauen', 'braucht Standards.']} lead="Orientierung an professionellen Sicherheits-, Qualitäts- und Compliance-Standards." />
          </div>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-px bg-white/[0.06] md:grid-cols-4">
              {QUALITY_GRID.map((q, i) => (
                <div key={q} className="group flex aspect-square flex-col justify-between bg-lxv-black p-5 transition-colors hover:bg-lxv-900" data-testid={`quality-${i}`}>
                  <span className="h-px w-6 bg-lxv-gold/60 transition-all group-hover:w-10" />
                  <p className="text-xs font-medium uppercase tracking-[0.14em] leading-relaxed">{q}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 10 – Why LXV */}
      <Section className="bg-lxv-900" id="warum">
        <SectionHeader eyebrow="Differenzierung" title="Warum LXV?" />
        <div className="mt-14 grid gap-px bg-white/[0.06] md:grid-cols-5">
          {WHY_LXV.map((w, i) => (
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
          <p className="font-serif text-2xl italic leading-snug text-lxv-text/90 md:text-3xl">Premium bedeutet für LXV nicht Luxus um seiner selbst willen.</p>
          <p className="mt-4 text-base leading-relaxed text-lxv-muted md:text-lg">Premium bedeutet Vorbereitung, Zuverlässigkeit, Diskretion, Kontrolle und konstant hohe Qualität.</p>
        </Reveal>
      </Section>

      <CTASection image={IMAGES.zurichNight} />
    </>
  )
}

export default App
