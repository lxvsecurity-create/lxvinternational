import PageHeader from '@/components/lxv/PageHeader'
import ServiceCard from '@/components/lxv/ServiceCard'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { getContent } from '@/lib/content'
import { IMAGES } from '@/lib/site'

const T = {
  de: {
    header: { eyebrow: 'Dienstleistungen', title: ['Sicherheitslösungen', 'für anspruchsvolle', 'Umgebungen.'], lead: 'Sechs Leistungsbereiche, ein Prinzip: Jede Leistung wird geplant, geführt, dokumentiert und kontrolliert.', alt: 'Sicherheitsprofi begleitet eine Familie in einem Privatjet' },
    steps: { eyebrow: 'Vorgehen', title: ['Ein Prozess.', 'Jede Leistung.'], lead: 'Unabhängig vom Leistungsbereich folgt LXV einem einheitlichen Vorgehen – damit Qualität planbar und kontrollierbar bleibt.', items: [
      { t: 'Analyse', d: 'Vertrauliche Aufnahme von Anforderungen, Umgebung und Risiko.' },
      { t: 'Konzept', d: 'Massnahmen, Personal, Abläufe und Verantwortlichkeiten.' },
      { t: 'Einsatz', d: 'Geführte Umsetzung mit Einsatzleitung und klaren Standards.' },
      { t: 'Kontrolle', d: 'Reporting, Qualitätskontrolle und kontinuierliche Anpassung.' },
    ] },
  },
  en: {
    header: { eyebrow: 'Services', title: ['Security solutions', 'for demanding', 'environments.'], lead: 'Six service areas, one principle: every service is planned, led, documented and controlled.', alt: 'Security professional accompanying a family on a private jet' },
    steps: { eyebrow: 'Approach', title: ['One process.', 'Every service.'], lead: 'Regardless of the service area, LXV follows a consistent approach – so that quality remains plannable and controllable.', items: [
      { t: 'Analysis', d: 'Confidential assessment of requirements, environment and risk.' },
      { t: 'Concept', d: 'Measures, personnel, procedures and responsibilities.' },
      { t: 'Operation', d: 'Managed delivery with on-site leadership and clear standards.' },
      { t: 'Control', d: 'Reporting, quality control and continuous adjustment.' },
    ] },
  },
}

const ServicesPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const c = getContent(lang)
  return (
    <>
      <PageHeader eyebrow={t.header.eyebrow} title={t.header.title} lead={t.header.lead} image={IMAGES.jet} imageAlt={t.header.alt} />
      <section className="border-t border-white/[0.06] bg-lxv-900">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {c.SERVICES.map((s, i) => <ServiceCard key={s.slug} service={s} lang={lang} index={i} />)}
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.06] bg-lxv-black">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <SectionHeader eyebrow={t.steps.eyebrow} title={t.steps.title} lead={t.steps.lead} />
          <div className="mt-14 grid gap-px bg-white/[0.06] md:grid-cols-4">
            {t.steps.items.map((s, i) => (
              <Reveal key={s.t} delay={i * 80} className="h-full"><div className="h-full bg-lxv-black p-8"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span><h3 className="mt-8 text-xl font-semibold uppercase tracking-[0.08em]">{s.t}</h3><p className="mt-4 text-sm leading-relaxed text-lxv-muted">{s.d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection lang={lang} />
    </>
  )
}

export default ServicesPage
