import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { IMAGES } from '@/lib/site'
import { POSITIONING_CARDS, WHY_LXV, QUALITY_GRID } from '@/lib/content'

export const metadata = {
  title: 'Unternehmen – Security Management mit Schweizer Qualitätsanspruch',
  description: 'LXV International Security Management ist ein Schweizer Sicherheitsunternehmen im Aufbau, das Sicherheitspersonal, operative Führung, Planung, Risikomanagement, Reporting und Qualitätskontrolle in einem integrierten System verbindet.',
  alternates: { canonical: '/unternehmen' },
}

const VALUES = [
  { t: 'Sicherheit', d: 'Der Schutz von Menschen, Objekten und Abläufen ist Kern jeder Leistung – geplant, geführt und kontrolliert.' },
  { t: 'Diskretion', d: 'Unauffälliges Auftreten und ein verbindlicher Umgang mit Informationen sind für LXV nicht verhandelbar.' },
  { t: 'Präzision', d: 'Klare Prozesse, saubere Dokumentation und exakte Abläufe – vom Briefing bis zum Bericht.' },
  { t: 'Vertrauen', d: 'Vertrauen entsteht durch Verlässlichkeit, Transparenz und konstant hohe Qualität über die Zeit.' },
]

const ROADMAP = {
  current: [
    'Sicherheitsberatung, Risikoanalyse und Konzeptentwicklung',
    'Planung und operative Führung von Sicherheitseinsätzen',
    'Executive Protection, Objektschutz, Event Security und Secure Mobility auf Anfrage',
    'Strukturierte Dokumentation, Reporting und Qualitätskontrolle',
    'Aufbau interner Ausbildungsstandards (LXV Academy)',
  ],
  roadmap: [
    'Schrittweiser Aufbau der digitalen LXV Infrastruktur (Einsatzplanung, Rundgänge, Incident Management, Reporting)',
    'Erweiterung des Netzwerks qualifizierter Sicherheitsfachkräfte und Chauffeure',
    'Ausbau der LXV Academy zu einem strukturierten Ausbildungs- und Qualitätsprogramm',
    'Formalisierung von Qualitäts- und Compliance-Prozessen',
  ],
}

const Page = () => (
  <>
    <PageHeader eyebrow="Unternehmen" title={['Sicherheit wird', 'geführt –', 'nicht nur gestellt.']} lead="LXV International Security Management ist ein Schweizer Sicherheitsunternehmen, das professionell und langfristig aufgebaut wird: mit operativer Erfahrung, klarer Führung und dem Anspruch, Sicherheit strukturierter und kontrollierbarer zu gestalten." image={IMAGES.highrise} imageAlt="Beleuchtete Hochhäuser bei Nacht" />

    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader eyebrow="Positionierung" title={['Premium', 'Security', 'Management.']} /></div>
          <Reveal delay={120} className="prose-lxv lg:col-span-6 lg:col-start-7">
            <p><strong>LXV stellt nicht einfach Sicherheitspersonal. LXV managt Sicherheitsoperationen.</strong></p>
            <p>Das bedeutet: Jede Leistung beginnt mit Analyse und Planung, wird durch Einsatzleitung geführt, durch Reporting transparent gemacht und durch Qualitätskontrolle weiterentwickelt.</p>
            <p>LXV verbindet professionelles Sicherheitspersonal, operative Führung, Planung, Risikomanagement, Reporting, Qualitätskontrolle, sichere Mobilität, Ausbildung und eine im Aufbau befindliche digitale Infrastruktur zu einem System.</p>
            <p>Der Anspruch ist schweizerisch: präzise, diskret, verlässlich.</p>
          </Reveal>
        </div>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-lxv-900">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader eyebrow="Werte" title={['Vier Werte.', 'Ein Anspruch.']} />
        <div className="mt-14 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.t} delay={i * 80} className="h-full">
              <div className="card-hover flex h-full flex-col bg-lxv-900 p-8">
                <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span>
                <h3 className="mt-8 text-2xl font-semibold uppercase tracking-[0.08em]">{v.t}</h3>
                <p className="mt-5 text-sm leading-relaxed text-lxv-muted">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="relative aspect-[16/11] overflow-hidden lg:col-span-6">
            <Image src={IMAGES.teamLobby} alt="Sicherheitsteam begleitet einen Gast diskret durch eine Hotellobby" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-lxv-black/60 to-transparent" />
          </Reveal>
          <div className="lg:col-span-6 lg:pl-8">
            <SectionHeader eyebrow="Arbeitsweise" title={['Integrierter', 'Ansatz.']} lead="Personal, Führung, Kontrolle und Entwicklung funktionieren bei LXV nicht nebeneinander, sondern als ein System." />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {POSITIONING_CARDS.map((c) => (
                <Reveal key={c.t} className="border-l border-lxv-gold/50 pl-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.1em]">{c.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-lxv-muted">{c.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Current vs Roadmap – credibility */}
    <section className="border-t border-white/[0.06] bg-lxv-900">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader eyebrow="Transparenz" title={['Was LXV heute leistet.', 'Was LXV aufbaut.']} lead="Glaubwürdigkeit ist wichtiger als Grösse. Deshalb unterscheidet LXV klar zwischen aktuellen Fähigkeiten und dem Entwicklungsplan." />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="surface p-8 lg:p-10">
            <p className="eyebrow">Aktuelle LXV Fähigkeiten</p>
            <ul className="mt-8 space-y-4">
              {ROADMAP.current.map((x) => <li key={x} className="flex gap-4 text-sm leading-relaxed text-lxv-text/90"><span className="mt-[10px] h-px w-5 shrink-0 bg-lxv-gold" />{x}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={120} className="surface border-dashed p-8 lg:p-10">
            <p className="eyebrow">LXV Development Roadmap</p>
            <ul className="mt-8 space-y-4">
              {ROADMAP.roadmap.map((x) => <li key={x} className="flex gap-4 text-sm leading-relaxed text-lxv-muted"><span className="mt-[10px] h-px w-5 shrink-0 bg-lxv-muted/60" />{x}</li>)}
            </ul>
            <p className="mt-8 text-[10px] uppercase tracking-[0.24em] text-lxv-champagne">Im schrittweisen Aufbau</p>
          </Reveal>
        </div>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader eyebrow="Standards" title={['Vertrauen', 'braucht Standards.']} lead="Orientierung an professionellen Sicherheits-, Qualitäts- und Compliance-Standards." /></div>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-px bg-white/[0.06] md:grid-cols-4">
              {QUALITY_GRID.map((q) => (
                <div key={q} className="group flex aspect-square flex-col justify-between bg-lxv-black p-5 transition-colors hover:bg-lxv-900">
                  <span className="h-px w-6 bg-lxv-gold/60 transition-all group-hover:w-10" />
                  <p className="text-xs font-medium uppercase tracking-[0.14em] leading-relaxed">{q}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="mt-24 grid gap-px bg-white/[0.06] md:grid-cols-5">
          {WHY_LXV.map((w, i) => (
            <Reveal key={w.t} delay={i * 60} className="h-full"><div className="h-full bg-lxv-black p-7"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span><h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em]">{w.t}</h3><p className="mt-3 text-sm text-lxv-muted">{w.d}</p></div></Reveal>
          ))}
        </div>
        <Reveal className="mt-14"><Link href="/founder" className="btn-ghost">Mehr über den Founder <ArrowRight className="h-4 w-4" /></Link></Reveal>
      </div>
    </section>

    <CTASection />
  </>
)

export default Page
