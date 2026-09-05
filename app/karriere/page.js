import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import CareerForm from '@/components/lxv/CareerForm'
import Reveal from '@/components/lxv/Reveal'
import { CAREER_CATEGORIES } from '@/lib/content'
import { IMAGES } from '@/lib/site'

export const metadata = {
  title: 'Karriere – Professionalität beginnt beim Team',
  description: 'Karriere bei LXV International Security Management: Security Personnel, Executive Protection, Chauffeurs, Operational Leadership, Administration und Specialists. Initiativbewerbung mit CV und Zertifikaten.',
  alternates: { canonical: '/karriere' },
}

const EXPECT = ['Einwandfreier Leumund und Zuverlässigkeit', 'Gepflegtes, diskretes Auftreten', 'Kommunikationsstärke und Deeskalationsfähigkeit', 'Bereitschaft zu Ausbildung und Standards', 'Sehr gute Deutschkenntnisse, weitere Sprachen von Vorteil']

const Page = () => (
  <>
    <PageHeader eyebrow="Karriere" title={['Professionalität', 'beginnt beim Team.']} lead="LXV baut ein Netzwerk qualifizierter Sicherheitsfachkräfte, Chauffeure und Führungspersonen auf. Wir freuen uns über Initiativbewerbungen in den folgenden Bereichen." image={IMAGES.mobility} imageAlt="Chauffeur öffnet die Tür einer schwarzen Limousine" />

    <section className="border-t border-white/[0.06] bg-lxv-900">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader eyebrow="Bereiche" title={['Sechs', 'Einsatzbereiche.']} lead="Es handelt sich um Bewerbungskategorien für Initiativbewerbungen – nicht um aktuell ausgeschriebene Stellen." />
        <div className="mt-14 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {CAREER_CATEGORIES.map((c, i) => (
            <Reveal key={c.t} delay={(i % 3) * 80} className="h-full"><div className="card-hover h-full bg-lxv-900 p-8"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span><h3 className="mt-8 text-lg font-semibold uppercase tracking-[0.06em]">{c.t}</h3><p className="mt-3 text-sm text-lxv-muted">{c.d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-lxv-black" id="bewerbung">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="Bewerbung" title={['Initiativ', 'bewerben.']} lead="Senden Sie uns Ihre Unterlagen. Wir prüfen jede Bewerbung sorgfältig und vertraulich." />
            <Reveal delay={100} className="mt-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-lxv-muted">Was wir erwarten</p>
              <ul className="mt-5 space-y-3">{EXPECT.map((e) => <li key={e} className="flex gap-3 text-sm text-lxv-text/85"><span className="mt-[9px] h-px w-4 shrink-0 bg-lxv-gold" />{e}</li>)}</ul>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-8"><CareerForm /></Reveal>
        </div>
      </div>
    </section>
  </>
)

export default Page
