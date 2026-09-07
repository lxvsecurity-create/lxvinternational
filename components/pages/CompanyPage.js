import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { IMAGES } from '@/lib/site'
import { getContent } from '@/lib/content'
import { ui, href } from '@/lib/i18n'

const T = {
  de: {
    header: { eyebrow: 'Unternehmen', title: ['Sicherheit wird', 'geführt –', 'nicht nur gestellt.'], lead: 'LXV International Security Management ist ein Schweizer Sicherheitsunternehmen, das professionell und langfristig aufgebaut wird: mit operativer Erfahrung, klarer Führung und dem Anspruch, Sicherheit strukturierter und kontrollierbarer zu gestalten.', alt: 'Beleuchtete Hochhäuser bei Nacht' },
    pos: { eyebrow: 'Positionierung', title: ['Premium', 'Security', 'Management.'], p1: 'LXV stellt nicht einfach Sicherheitspersonal. LXV managt Sicherheitsoperationen.', p2: 'Das bedeutet: Jede Leistung beginnt mit Analyse und Planung, wird durch Einsatzleitung geführt, durch Reporting transparent gemacht und durch Qualitätskontrolle weiterentwickelt.', p3: 'LXV verbindet professionelles Sicherheitspersonal, operative Führung, Planung, Risikomanagement, Reporting, Qualitätskontrolle, sichere Mobilität, Ausbildung und eine im Aufbau befindliche digitale Infrastruktur zu einem System.', p4: 'Der Anspruch ist schweizerisch: präzise, diskret, verlässlich.' },
    values: { eyebrow: 'Werte', title: ['Vier Werte.', 'Ein Anspruch.'], items: [
      { t: 'Sicherheit', d: 'Der Schutz von Menschen, Objekten und Abläufen ist Kern jeder Leistung – geplant, geführt und kontrolliert.' },
      { t: 'Diskretion', d: 'Unauffälliges Auftreten und ein verbindlicher Umgang mit Informationen sind für LXV nicht verhandelbar.' },
      { t: 'Präzision', d: 'Klare Prozesse, saubere Dokumentation und exakte Abläufe – vom Briefing bis zum Bericht.' },
      { t: 'Vertrauen', d: 'Vertrauen entsteht durch Verlässlichkeit, Transparenz und konstant hohe Qualität über die Zeit.' },
    ] },
    approach: { eyebrow: 'Arbeitsweise', title: ['Integrierter', 'Ansatz.'], lead: 'Personal, Führung, Kontrolle und Entwicklung funktionieren bei LXV nicht nebeneinander, sondern als ein System.', alt: 'Sicherheitsteam begleitet einen Gast diskret durch eine Hotellobby' },
    roadmap: { eyebrow: 'Transparenz', title: ['Was LXV heute leistet.', 'Was LXV aufbaut.'], lead: 'Glaubwürdigkeit ist wichtiger als Grösse. Deshalb unterscheidet LXV klar zwischen aktuellen Fähigkeiten und dem Entwicklungsplan.', currentLabel: 'Aktuelle LXV Fähigkeiten', roadmapLabel: 'LXV Development Roadmap', inBuild: 'Im schrittweisen Aufbau',
      current: ['Sicherheitsberatung, Risikoanalyse und Konzeptentwicklung', 'Planung und operative Führung von Sicherheitseinsätzen', 'Executive Protection, Objektschutz, Event Security und Secure Mobility auf Anfrage', 'Strukturierte Dokumentation, Reporting und Qualitätskontrolle', 'Aufbau interner Ausbildungsstandards (LXV Academy)'],
      future: ['Schrittweiser Aufbau der digitalen LXV Infrastruktur (Einsatzplanung, Rundgänge, Incident Management, Reporting)', 'Erweiterung des Netzwerks qualifizierter Sicherheitsfachkräfte und Chauffeure', 'Ausbau der LXV Academy zu einem strukturierten Ausbildungs- und Qualitätsprogramm', 'Formalisierung von Qualitäts- und Compliance-Prozessen'] },
    quality: { eyebrow: 'Standards', title: ['Vertrauen', 'braucht Standards.'], lead: 'Orientierung an professionellen Sicherheits-, Qualitäts- und Compliance-Standards.' },
  },
  en: {
    header: { eyebrow: 'Company', title: ['Security is', 'managed –', 'not merely provided.'], lead: 'LXV International Security Management is a Swiss security company being built professionally and for the long term: with operational experience, clear leadership and the ambition to make security more structured and more controllable.', alt: 'Illuminated high-rise buildings at night' },
    pos: { eyebrow: 'Positioning', title: ['Premium', 'Security', 'Management.'], p1: 'LXV does not simply provide security personnel. LXV manages security operations.', p2: 'This means: every service begins with analysis and planning, is led by on-site leadership, made transparent through reporting and developed further through quality control.', p3: 'LXV combines professional security personnel, operational leadership, planning, risk management, reporting, quality control, secure mobility, training and a digital infrastructure in development into one system.', p4: 'The standard is Swiss: precise, discreet, reliable.' },
    values: { eyebrow: 'Values', title: ['Four values.', 'One standard.'], items: [
      { t: 'Security', d: 'Protecting people, property and processes is at the core of every service – planned, led and controlled.' },
      { t: 'Discretion', d: 'Unobtrusive conduct and rigorous handling of information are non-negotiable for LXV.' },
      { t: 'Precision', d: 'Clear processes, accurate documentation and exact procedures – from briefing to report.' },
      { t: 'Trust', d: 'Trust is built through reliability, transparency and consistently high quality over time.' },
    ] },
    approach: { eyebrow: 'Approach', title: ['Integrated', 'approach.'], lead: 'At LXV, personnel, leadership, control and development do not operate side by side – they work as one system.', alt: 'Security team discreetly escorting a guest through a hotel lobby' },
    roadmap: { eyebrow: 'Transparency', title: ['What LXV delivers today.', 'What LXV is building.'], lead: 'Credibility matters more than size. That is why LXV clearly distinguishes between current capabilities and its development roadmap.', currentLabel: 'Current LXV Capabilities', roadmapLabel: 'LXV Development Roadmap', inBuild: 'In progressive development',
      current: ['Security consulting, risk analysis and concept development', 'Planning and operational leadership of security assignments', 'Executive protection, property security, event security and secure mobility on request', 'Structured documentation, reporting and quality control', 'Development of internal training standards (LXV Academy)'],
      future: ['Progressive development of the digital LXV infrastructure (operational planning, patrols, incident management, reporting)', 'Expansion of the network of qualified security professionals and chauffeurs', 'Development of the LXV Academy into a structured training and quality programme', 'Formalisation of quality and compliance processes'] },
    quality: { eyebrow: 'Standards', title: ['Trust', 'requires standards.'], lead: 'Guided by professional security, quality and compliance standards.' },
  },
}

const Wrap = ({ children, dark = true }) => (
  <section className={`border-t border-white/[0.06] ${dark ? 'bg-lxv-black' : 'bg-lxv-900'}`}>
    <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">{children}</div>
  </section>
)

const CompanyPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const c = getContent(lang)
  return (
    <>
      <PageHeader eyebrow={t.header.eyebrow} title={t.header.title} lead={t.header.lead} image={IMAGES.highrise} imageAlt={t.header.alt} />

      <Wrap>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader eyebrow={t.pos.eyebrow} title={t.pos.title} /></div>
          <Reveal delay={120} className="prose-lxv lg:col-span-6 lg:col-start-7">
            <p><strong>{t.pos.p1}</strong></p><p>{t.pos.p2}</p><p>{t.pos.p3}</p><p>{t.pos.p4}</p>
          </Reveal>
        </div>
      </Wrap>

      <Wrap dark={false}>
        <SectionHeader eyebrow={t.values.eyebrow} title={t.values.title} />
        <div className="mt-14 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {t.values.items.map((v, i) => (
            <Reveal key={v.t} delay={i * 80} className="h-full">
              <div className="card-hover flex h-full flex-col bg-lxv-900 p-8">
                <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span>
                <h3 className="mt-8 text-2xl font-semibold uppercase tracking-[0.08em]">{v.t}</h3>
                <p className="mt-5 text-sm leading-relaxed text-lxv-muted">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Wrap>

      <Wrap>
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="relative aspect-[16/11] overflow-hidden lg:col-span-6">
            <Image src={IMAGES.teamLobby} alt={t.approach.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-lxv-black/60 to-transparent" />
          </Reveal>
          <div className="lg:col-span-6 lg:pl-8">
            <SectionHeader eyebrow={t.approach.eyebrow} title={t.approach.title} lead={t.approach.lead} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {c.POSITIONING_CARDS.map((x) => (
                <Reveal key={x.t} className="border-l border-lxv-gold/50 pl-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.1em]">{x.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-lxv-muted">{x.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Wrap>

      <Wrap dark={false}>
        <SectionHeader eyebrow={t.roadmap.eyebrow} title={t.roadmap.title} lead={t.roadmap.lead} />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="surface p-8 lg:p-10">
            <p className="eyebrow">{t.roadmap.currentLabel}</p>
            <ul className="mt-8 space-y-4">{t.roadmap.current.map((x) => <li key={x} className="flex gap-4 text-sm leading-relaxed text-lxv-text/90"><span className="mt-[10px] h-px w-5 shrink-0 bg-lxv-gold" aria-hidden="true" />{x}</li>)}</ul>
          </Reveal>
          <Reveal delay={120} className="surface border-dashed p-8 lg:p-10">
            <p className="eyebrow">{t.roadmap.roadmapLabel}</p>
            <ul className="mt-8 space-y-4">{t.roadmap.future.map((x) => <li key={x} className="flex gap-4 text-sm leading-relaxed text-lxv-muted"><span className="mt-[10px] h-px w-5 shrink-0 bg-lxv-muted/60" aria-hidden="true" />{x}</li>)}</ul>
            <p className="mt-8 text-[10px] uppercase tracking-[0.24em] text-lxv-champagne">{t.roadmap.inBuild}</p>
          </Reveal>
        </div>
      </Wrap>

      <Wrap>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader eyebrow={t.quality.eyebrow} title={t.quality.title} lead={t.quality.lead} /></div>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-px bg-white/[0.06] md:grid-cols-4">
              {c.QUALITY_GRID.map((q) => (
                <div key={q} className="group flex aspect-square flex-col justify-between bg-lxv-black p-5 transition-colors hover:bg-lxv-900">
                  <span className="h-px w-6 bg-lxv-gold/60 transition-all group-hover:w-10" aria-hidden="true" />
                  <p className="text-xs font-medium uppercase tracking-[0.14em] leading-relaxed">{q}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="mt-24 grid gap-px bg-white/[0.06] md:grid-cols-5">
          {c.WHY_LXV.map((w, i) => (
            <Reveal key={w.t} delay={i * 60} className="h-full"><div className="h-full bg-lxv-black p-7"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span><h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em]">{w.t}</h3><p className="mt-3 text-sm text-lxv-muted">{w.d}</p></div></Reveal>
          ))}
        </div>
        <Reveal className="mt-14"><Link href={href(lang, 'founder')} className="btn-ghost">{ui(lang).cta.founderMore} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Reveal>
      </Wrap>

      <CTASection lang={lang} />
    </>
  )
}

export default CompanyPage
