import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import CareerForm from '@/components/lxv/CareerForm'
import Reveal from '@/components/lxv/Reveal'
import { getContent } from '@/lib/content'
import { IMAGES } from '@/lib/site'

const T = {
  de: {
    header: { eyebrow: 'Karriere', title: ['Professionalität', 'beginnt beim Team.'], lead: 'LXV baut ein Netzwerk qualifizierter Sicherheitsfachkräfte, Chauffeure und Führungspersonen auf. Wir freuen uns über Initiativbewerbungen in den folgenden Bereichen.', alt: 'Chauffeur öffnet die Tür einer schwarzen Limousine' },
    areas: { eyebrow: 'Bereiche', title: ['Sechs', 'Einsatzbereiche.'], lead: 'Es handelt sich um Bewerbungskategorien für Initiativbewerbungen – nicht um aktuell ausgeschriebene Stellen.' },
    apply: { eyebrow: 'Bewerbung', title: ['Initiativ', 'bewerben.'], lead: 'Senden Sie uns Ihre Unterlagen. Wir prüfen jede Bewerbung sorgfältig und vertraulich.', expectLabel: 'Was wir erwarten', expect: ['Einwandfreier Leumund und Zuverlässigkeit', 'Gepflegtes, diskretes Auftreten', 'Kommunikationsstärke und Deeskalationsfähigkeit', 'Bereitschaft zu Ausbildung und Standards', 'Sehr gute Deutschkenntnisse, weitere Sprachen von Vorteil'] },
  },
  en: {
    header: { eyebrow: 'Careers', title: ['Professionalism', 'begins with the team.'], lead: 'LXV is building a network of qualified security professionals, chauffeurs and leaders. We welcome unsolicited applications in the following areas.', alt: 'Chauffeur opening the door of a black limousine' },
    areas: { eyebrow: 'Areas', title: ['Six areas', 'of deployment.'], lead: 'These are application categories for unsolicited applications – not currently advertised positions.' },
    apply: { eyebrow: 'Application', title: ['Unsolicited', 'application.'], lead: 'Send us your documents. We review every application carefully and confidentially.', expectLabel: 'What we expect', expect: ['Impeccable record and reliability', 'Well-groomed, discreet appearance', 'Strong communication and de-escalation skills', 'Willingness to train and adhere to standards', 'Very good German language skills; additional languages an advantage'] },
  },
}

const CareersPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const c = getContent(lang)
  return (
    <>
      <PageHeader eyebrow={t.header.eyebrow} title={t.header.title} lead={t.header.lead} image={IMAGES.mobility} imageAlt={t.header.alt} />
      <section className="border-t border-white/[0.06] bg-lxv-900">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <SectionHeader eyebrow={t.areas.eyebrow} title={t.areas.title} lead={t.areas.lead} />
          <div className="mt-14 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
            {c.CAREER_CATEGORIES.map((x, i) => (
              <Reveal key={x.t} delay={(i % 3) * 80} className="h-full"><div className="card-hover h-full bg-lxv-900 p-8"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span><h3 className="mt-8 text-lg font-semibold uppercase tracking-[0.06em]">{x.t}</h3><p className="mt-3 text-sm text-lxv-muted">{x.d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.06] bg-lxv-black" id="application">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader eyebrow={t.apply.eyebrow} title={t.apply.title} lead={t.apply.lead} />
              <Reveal delay={100} className="mt-10">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-lxv-muted">{t.apply.expectLabel}</p>
                <ul className="mt-5 space-y-3">{t.apply.expect.map((e) => <li key={e} className="flex gap-3 text-sm text-lxv-text/85"><span className="mt-[9px] h-px w-4 shrink-0 bg-lxv-gold" aria-hidden="true" />{e}</li>)}</ul>
              </Reveal>
            </div>
            <Reveal delay={120} className="lg:col-span-8"><CareerForm lang={lang} /></Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

export default CareersPage
