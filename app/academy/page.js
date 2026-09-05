import Image from 'next/image'
import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { ACADEMY_THEMES } from '@/lib/content'
import { IMAGES } from '@/lib/site'

export const metadata = {
  title: 'LXV Academy – Ausbildung und Qualitätssystem',
  description: 'Die LXV Academy ist ein strukturiertes internes Ausbildungs- und Qualitätsframework: Deeskalation, Kommunikation, Service Excellence, operative Standards, Incident Management und Leadership. Im Aufbau.',
  alternates: { canonical: '/academy' },
}

const PILLARS = [
  { t: 'Onboarding', d: 'Einführung in Werte, Auftreten, Verhaltensstandards und Abläufe von LXV.' },
  { t: 'Operative Standards', d: 'Einheitliche Prozesse für Rundgänge, Zugangskontrolle, Meldewege und Dokumentation.' },
  { t: 'Verhalten & Kommunikation', d: 'Deeskalation, Kundenkommunikation, interkulturelle Kompetenz und Service Excellence.' },
  { t: 'Führung', d: 'Vorbereitung von Einsatzleitenden auf Teamführung, Briefings und Qualitätskontrolle.' },
]

const Page = () => (
  <>
    <PageHeader eyebrow="LXV Academy" title={['Qualität beginnt', 'mit Ausbildung.']} lead="Die LXV Academy ist als strukturiertes Ausbildungs- und Qualitätsframework konzipiert. Sie definiert, wie Mitarbeitende vorbereitet, geführt und weiterentwickelt werden." image={IMAGES.teamLobby} imageAlt="Professionelles Sicherheitsteam in einer Hotellobby" />

    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Positionierung" title={['Internes', 'Qualitätssystem.']} />
            <Reveal delay={150} className="mt-8 inline-flex items-center gap-3 border border-lxv-gold/40 px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lxv-gold animate-pulse-soft" />
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-lxv-gold">LXV Academy · im Aufbau</span>
            </Reveal>
          </div>
          <Reveal delay={120} className="prose-lxv lg:col-span-6 lg:col-start-7">
            <p><strong>Die LXV Academy dient zunächst der internen professionellen Entwicklung.</strong></p>
            <p>Sie stellt sicher, dass alle Mitarbeitenden nach denselben Standards arbeiten – im Auftreten, in der Kommunikation, in den Abläufen und im Umgang mit Vorfällen.</p>
            <p>Die Academy vergibt keine staatlich anerkannten Abschlüsse und erhebt keinen Anspruch auf offizielle Akkreditierung. Sie ist ein Qualitätsinstrument, das im Zuge des Unternehmensaufbaus schrittweise erweitert wird.</p>
          </Reveal>
        </div>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-lxv-900">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader eyebrow="Ausbildungsthemen" title={['Neun Themen.', 'Ein Standard.']} />
        <div className="mt-14 grid grid-cols-1 gap-px bg-white/[0.06] sm:grid-cols-3">
          {ACADEMY_THEMES.map((t, i) => (
            <Reveal key={t} delay={(i % 3) * 80} className="h-full">
              <div className="card-hover flex min-h-[150px] flex-col justify-between bg-lxv-900 p-7">
                <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span>
                <p className="text-base font-semibold uppercase tracking-[0.08em]">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeader eyebrow="Aufbau" title={['Vier Säulen', 'der Ausbildung.']} />
            <div className="mt-10 space-y-6">
              {PILLARS.map((p, i) => (
                <Reveal key={p.t} delay={i * 70} className="flex gap-6 border-t border-white/[0.06] pt-6">
                  <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span>
                  <div><h3 className="text-base font-semibold uppercase tracking-[0.08em]">{p.t}</h3><p className="mt-2 text-sm leading-relaxed text-lxv-muted">{p.d}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={120} className="grid grid-cols-2 gap-4 lg:col-span-6 lg:pl-8">
            <div className="relative aspect-[3/4] overflow-hidden"><Image src={IMAGES.portrait1} alt="Professionelle Mitarbeiterin im Business-Outfit" fill sizes="25vw" className="object-cover grayscale-[30%]" /></div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden"><Image src={IMAGES.portrait2} alt="Professionelle Mitarbeiterin im Business-Outfit" fill sizes="25vw" className="object-cover grayscale-[30%]" /></div>
          </Reveal>
        </div>
      </div>
    </section>

    <CTASection title={['Interesse an', 'einer Laufbahn bei LXV?']} body="Professionalität beginnt beim Team. Erfahren Sie mehr über Einsatzbereiche und Bewerbung." primary={{ href: '/karriere', label: 'Zur Karriereseite' }} secondary={null} />
  </>
)

export default Page
