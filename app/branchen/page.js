import PageHeader from '@/components/lxv/PageHeader'
import IndustryCard from '@/components/lxv/IndustryCard'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { INDUSTRIES } from '@/lib/content'
import { IMAGES } from '@/lib/site'

export const metadata = {
  title: 'Branchen – Sicherheitskonzepte für jede Umgebung',
  description: 'LXV entwickelt Sicherheitskonzepte für Corporate & Business, Private Clients & Family Offices, Luxury Hospitality, Real Estate, Events, Retail, Construction, Executive Mobility und institutionelle Umfelder in der Schweiz.',
  alternates: { canonical: '/branchen' },
}

const Page = () => (
  <>
    <PageHeader eyebrow="Branchen & Umgebungen" title={['Jede Umgebung', 'erfordert ein anderes', 'Sicherheitskonzept.']} lead="Die folgenden Bereiche sind Zielumgebungen der Arbeit von LXV. Für jede Umgebung gelten eigene Anforderungen an Diskretion, Auftreten, Abläufe und Kontrolle." image={IMAGES.zurichLake} imageAlt="Gebäude am Zürichsee" />
    <section className="border-t border-white/[0.06] bg-lxv-900">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => <IndustryCard key={ind.t} industry={ind} index={i} />)}
        </div>
        <Reveal className="mt-14 max-w-3xl">
          <p className="text-sm leading-relaxed text-lxv-muted">Hinweis: Die genannten Branchen beschreiben Zielumgebungen und Kompetenzfelder von LXV. Sie stellen keine Referenzliste bestehender Kunden dar.</p>
        </Reveal>
      </div>
    </section>
    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader eyebrow="Vorgehen" title={['Konzept vor', 'Personal.']} /></div>
          <Reveal delay={120} className="prose-lxv lg:col-span-6 lg:col-start-7">
            <p>LXV beginnt jede Zusammenarbeit mit einem Verständnis der Umgebung: Wer hält sich dort auf? Welche Abläufe sind kritisch? Welche Wirkung soll Sicherheit haben – sichtbar oder unsichtbar?</p>
            <p>Erst daraus entstehen Personalbedarf, Auftreten, Positionen, Meldewege und Kontrollmechanismen. So passt das Sicherheitskonzept zur Umgebung – und nicht umgekehrt.</p>
          </Reveal>
        </div>
      </div>
    </section>
    <CTASection />
  </>
)

export default Page
