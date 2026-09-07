import PageHeader from '@/components/lxv/PageHeader'
import IndustryCard from '@/components/lxv/IndustryCard'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { getContent } from '@/lib/content'
import { IMAGES } from '@/lib/site'

const T = {
  de: {
    header: { eyebrow: 'Branchen & Umgebungen', title: ['Jede Umgebung', 'erfordert ein anderes', 'Sicherheitskonzept.'], lead: 'Die folgenden Bereiche sind Zielumgebungen der Arbeit von LXV. Für jede Umgebung gelten eigene Anforderungen an Diskretion, Auftreten, Abläufe und Kontrolle.', alt: 'Gebäude am Zürichsee' },
    note: 'Hinweis: Die genannten Branchen beschreiben Zielumgebungen und Kompetenzfelder von LXV. Sie stellen keine Referenzliste bestehender Kunden dar.',
    approach: { eyebrow: 'Vorgehen', title: ['Konzept vor', 'Personal.'], p1: 'LXV beginnt jede Zusammenarbeit mit einem Verständnis der Umgebung: Wer hält sich dort auf? Welche Abläufe sind kritisch? Welche Wirkung soll Sicherheit haben – sichtbar oder unsichtbar?', p2: 'Erst daraus entstehen Personalbedarf, Auftreten, Positionen, Meldewege und Kontrollmechanismen. So passt das Sicherheitskonzept zur Umgebung – und nicht umgekehrt.' },
  },
  en: {
    header: { eyebrow: 'Industries & Environments', title: ['Every environment', 'requires a different', 'security concept.'], lead: 'The following areas are target environments of LXV’s work. Each environment has its own requirements for discretion, appearance, procedures and control.', alt: 'Buildings on Lake Zurich' },
    note: 'Note: The industries listed describe target environments and fields of competence of LXV. They do not represent a reference list of existing clients.',
    approach: { eyebrow: 'Approach', title: ['Concept before', 'personnel.'], p1: 'LXV begins every engagement with an understanding of the environment: Who is present there? Which processes are critical? What effect should security have – visible or invisible?', p2: 'Only then do staffing needs, appearance, positions, reporting channels and control mechanisms follow. This way the security concept fits the environment – not the other way round.' },
  },
}

const IndustriesPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const c = getContent(lang)
  return (
    <>
      <PageHeader eyebrow={t.header.eyebrow} title={t.header.title} lead={t.header.lead} image={IMAGES.zurichLake} imageAlt={t.header.alt} />
      <section className="border-t border-white/[0.06] bg-lxv-900">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{c.INDUSTRIES.map((ind, i) => <IndustryCard key={ind.t} industry={ind} lang={lang} index={i} />)}</div>
          <Reveal className="mt-14 max-w-3xl"><p className="text-sm leading-relaxed text-lxv-muted">{t.note}</p></Reveal>
        </div>
      </section>
      <section className="border-t border-white/[0.06] bg-lxv-black">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5"><SectionHeader eyebrow={t.approach.eyebrow} title={t.approach.title} /></div>
            <Reveal delay={120} className="prose-lxv lg:col-span-6 lg:col-start-7"><p>{t.approach.p1}</p><p>{t.approach.p2}</p></Reveal>
          </div>
        </div>
      </section>
      <CTASection lang={lang} />
    </>
  )
}

export default IndustriesPage
