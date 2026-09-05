import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import TechnologyDashboard from '@/components/lxv/TechnologyDashboard'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { IMAGES } from '@/lib/site'
import { TECH_MODULES } from '@/lib/content'

export const metadata = {
  title: 'Technologie – Digitale Security Infrastructure',
  description: 'LXV entwickelt schrittweise eine digitale Security Infrastructure, die Mitarbeitende, Einsätze, Standorte, Vorfälle, Rundgänge, Kommunikation, Dokumente und Reporting verbindet. Klar gekennzeichnet als im Aufbau.',
  alternates: { canonical: '/technologie' },
}

const CONNECT = [
  { t: 'Mitarbeitende', d: 'Profile, Qualifikationen, Verfügbarkeiten und Einsatzhistorie an einem Ort.' },
  { t: 'Einsätze', d: 'Planung, Zuweisung, Briefings und Dienstanweisungen digital strukturiert.' },
  { t: 'Standorte', d: 'Objektdaten, Kontrollpunkte, Ansprechpersonen und standortspezifische Regeln.' },
  { t: 'Vorfälle', d: 'Erfassung, Klassifizierung, Bearbeitung und Nachverfolgung von Ereignissen.' },
  { t: 'Rundgänge', d: 'Digitale Bestätigung von Kontrollpunkten mit Zeitstempel und Anmerkungen.' },
  { t: 'Kommunikation', d: 'Klare Meldewege zwischen Einsatzkräften, Einsatzleitung und Auftraggeber.' },
  { t: 'Dokumente', d: 'Konzepte, Anweisungen, Protokolle und Nachweise revisionssicher abgelegt.' },
  { t: 'Reporting', d: 'Regelmässige, nachvollziehbare Berichte für Auftraggeber und Führung.' },
  { t: 'Qualitätskontrolle', d: 'Kontrollen, Bewertungen und Massnahmen strukturiert festgehalten.' },
  { t: 'Management Information', d: 'Verdichtete Kennzahlen für Steuerung und kontinuierliche Verbesserung.' },
]

const PHASES = [
  { t: 'Phase 1', s: 'Konzeption', d: 'Anforderungen, Datenmodell und Prozesse werden aus der operativen Praxis heraus definiert.', state: 'laufend' },
  { t: 'Phase 2', s: 'Kernmodule', d: 'Einsatzplanung, Mitarbeiterverwaltung, Standortmanagement und Dokumentation.', state: 'geplant' },
  { t: 'Phase 3', s: 'Operative Module', d: 'Digitale Rundgänge, Incident Management, Kommunikation und GPS-Unterstützung.', state: 'geplant' },
  { t: 'Phase 4', s: 'Steuerung', d: 'Reporting, Analytics, Kundenübersicht und Qualitätskontrolle.', state: 'geplant' },
]

const Page = () => (
  <>
    <PageHeader eyebrow="Technologie" title={['Digitale', 'Security', 'Infrastructure.']} lead="Technologie ist für LXV kein Verkaufsargument, sondern operative Infrastruktur: Sie soll Einsätze transparenter, Führung präziser und Qualität messbar machen." image={IMAGES.network} imageAlt="Abstrakte dunkle Netzwerkstruktur" />

    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <Reveal className="mb-12 inline-flex items-center gap-3 border border-lxv-gold/40 px-4 py-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lxv-gold animate-pulse-soft" />
          <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-lxv-gold">LXV Digital Infrastructure · im Aufbau</span>
        </Reveal>
        <Reveal><TechnologyDashboard /></Reveal>
        <Reveal delay={100} className="mt-6 max-w-3xl">
          <p className="text-sm leading-relaxed text-lxv-muted"><strong className="font-medium text-lxv-text">Wichtiger Hinweis:</strong> Die dargestellte Plattform zeigt das Zielbild der LXV Security Operations Platform. Die digitale Infrastruktur befindet sich im schrittweisen Aufbau und ist derzeit nicht als produktives System im Einsatz. Es werden keine Live-Daten dargestellt.</p>
        </Reveal>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-lxv-900">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader eyebrow="Zielbild" title={['Alles, was zu einem', 'Einsatz gehört –', 'verbunden.']} lead="Die zukünftige digitale Infrastruktur soll die zentralen Elemente einer Sicherheitsoperation in einem System zusammenführen." />
        <div className="mt-14 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-5">
          {CONNECT.map((c, i) => (
            <Reveal key={c.t} delay={(i % 5) * 60} className="h-full"><div className="card-hover h-full bg-lxv-900 p-6"><span className="text-[10px] tracking-[0.3em] text-lxv-gold/80">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em]">{c.t}</h3><p className="mt-3 text-xs leading-relaxed text-lxv-muted">{c.d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Module" title={['Geplante', 'Module.']} lead="Zwölf Module bilden das funktionale Gerüst der LXV Infrastruktur. Sie werden schrittweise entwickelt und eingeführt." />
          </div>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-px bg-white/[0.06] sm:grid-cols-3 md:grid-cols-4">
              {TECH_MODULES.map((m, i) => (
                <div key={m} className="flex min-h-[120px] flex-col justify-between bg-lxv-black p-5"><span className="text-[10px] tracking-[0.3em] text-lxv-gold/70">{String(i + 1).padStart(2, '0')}</span><p className="text-xs font-medium uppercase tracking-[0.12em]">{m}</p></div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-lxv-900">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader eyebrow="Entwicklungsplan" title={['Schrittweiser', 'Aufbau.']} />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((p, i) => (
            <Reveal key={p.t} delay={i * 80} className="h-full">
              <div className={`surface h-full p-8 ${p.state === 'geplant' ? 'border-dashed' : ''}`}>
                <div className="flex items-center justify-between"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">{p.t}</span><span className={`text-[9px] uppercase tracking-[0.24em] ${p.state === 'laufend' ? 'text-lxv-gold' : 'text-lxv-muted'}`}>{p.state}</span></div>
                <h3 className="mt-8 text-lg font-semibold uppercase tracking-[0.06em]">{p.s}</h3>
                <p className="mt-4 text-sm leading-relaxed text-lxv-muted">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </>
)

export default Page
