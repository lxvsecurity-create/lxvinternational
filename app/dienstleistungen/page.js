import PageHeader from '@/components/lxv/PageHeader'
import ServiceCard from '@/components/lxv/ServiceCard'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { SERVICES } from '@/lib/content'
import { IMAGES } from '@/lib/site'

export const metadata = {
  title: 'Dienstleistungen – Sicherheitsdienst & Security Management Schweiz',
  description: 'Sicherheitslösungen von LXV: Executive Protection, Objektschutz, Event Security, Secure Mobility, Risk & Security Consulting und Operational Security Management in der Schweiz.',
  alternates: { canonical: '/dienstleistungen' },
}

const STEPS = [
  { t: 'Analyse', d: 'Vertrauliche Aufnahme von Anforderungen, Umgebung und Risiko.' },
  { t: 'Konzept', d: 'Massnahmen, Personal, Abläufe und Verantwortlichkeiten.' },
  { t: 'Einsatz', d: 'Geführte Umsetzung mit Einsatzleitung und klaren Standards.' },
  { t: 'Kontrolle', d: 'Reporting, Qualitätskontrolle und kontinuierliche Anpassung.' },
]

const Page = () => (
  <>
    <PageHeader eyebrow="Dienstleistungen" title={['Sicherheitslösungen', 'für anspruchsvolle', 'Umgebungen.']} lead="Sechs Leistungsbereiche, ein Prinzip: Jede Leistung wird geplant, geführt, dokumentiert und kontrolliert." image={IMAGES.jet} imageAlt="Sicherheitsprofi begleitet eine Familie in einem Privatjet" />
    <section className="border-t border-white/[0.06] bg-lxv-900">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
        </div>
      </div>
    </section>
    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader eyebrow="Vorgehen" title={['Ein Prozess.', 'Jede Leistung.']} lead="Unabhängig vom Leistungsbereich folgt LXV einem einheitlichen Vorgehen – damit Qualität planbar und kontrollierbar bleibt." />
        <div className="mt-14 grid gap-px bg-white/[0.06] md:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 80} className="h-full"><div className="h-full bg-lxv-black p-8"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span><h3 className="mt-8 text-xl font-semibold uppercase tracking-[0.08em]">{s.t}</h3><p className="mt-4 text-sm leading-relaxed text-lxv-muted">{s.d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
    <CTASection />
  </>
)

export default Page
