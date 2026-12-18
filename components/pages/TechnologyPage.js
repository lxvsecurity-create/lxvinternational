import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import TechnologyDashboard from '@/components/lxv/TechnologyDashboard'

import CTASection from '@/components/lxv/CTASection'; import LxvAppServices from '@/components/lxv/LxvAppServices'; import LxvSystemaCompare from '@/components/lxv/LxvSystemaCompare'
import Reveal from '@/components/lxv/Reveal'
import { IMAGES } from '@/lib/site'
import { getContent } from '@/lib/content'

const T = {
  de: {
    header: { eyebrow: 'Technologie', title: ['Digitale', 'Security', 'Infrastructure.'], lead: 'Technologie ist für LXV kein Verkaufsargument, sondern operative Infrastruktur: Sie soll Einsätze transparenter, Führung präziser und Qualität messbar machen.', alt: 'Abstrakte dunkle Netzwerkstruktur' },
    badge: 'LXV Digital Infrastructure · im Aufbau',
    noteTitle: 'Wichtiger Hinweis:', note: 'Die dargestellte Plattform zeigt das Zielbild der LXV Security Operations Platform. Die digitale Infrastruktur befindet sich im schrittweisen Aufbau und ist derzeit nicht als produktives System im Einsatz. Es werden keine Live-Daten dargestellt.',
    connect: { eyebrow: 'Zielbild', title: ['Alles, was zu einem', 'Einsatz gehört –', 'verbunden.'], lead: 'Die zukünftige digitale Infrastruktur soll die zentralen Elemente einer Sicherheitsoperation in einem System zusammenführen.', items: [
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
    ] },
    modules: { eyebrow: 'Module', title: ['Geplante', 'Module.'], lead: 'Zwölf Module bilden das funktionale Gerüst der LXV Infrastruktur. Sie werden schrittweise entwickelt und eingeführt.' },
    phases: { eyebrow: 'Entwicklungsplan', title: ['Schrittweiser', 'Aufbau.'], running: 'laufend', planned: 'geplant', items: [
      { t: 'Phase 1', s: 'Konzeption', d: 'Anforderungen, Datenmodell und Prozesse werden aus der operativen Praxis heraus definiert.', state: 'running' },
      { t: 'Phase 2', s: 'Kernmodule', d: 'Einsatzplanung, Mitarbeiterverwaltung, Standortmanagement und Dokumentation.', state: 'planned' },
      { t: 'Phase 3', s: 'Operative Module', d: 'Digitale Rundgänge, Incident Management, Kommunikation und GPS-Unterstützung.', state: 'planned' },
      { t: 'Phase 4', s: 'Steuerung', d: 'Reporting, Analytics, Kundenübersicht und Qualitätskontrolle.', state: 'planned' },
    ] },
  },
  en: {
    header: { eyebrow: 'Technology', title: ['Digital', 'Security', 'Infrastructure.'], lead: 'For LXV, technology is not a sales argument but operational infrastructure: it is intended to make assignments more transparent, leadership more precise and quality measurable.', alt: 'Abstract dark network structure' },
    badge: 'LXV Digital Infrastructure · in development',
    noteTitle: 'Important note:', note: 'The platform shown represents the target state of the LXV Security Operations Platform. The digital infrastructure is in progressive development and is currently not in use as a production system. No live data is displayed.',
    connect: { eyebrow: 'Target State', title: ['Everything that belongs', 'to an assignment –', 'connected.'], lead: 'The future digital infrastructure is intended to bring the central elements of a security operation together in one system.', items: [
      { t: 'Personnel', d: 'Profiles, qualifications, availability and assignment history in one place.' },
      { t: 'Assignments', d: 'Planning, allocation, briefings and standing orders structured digitally.' },
      { t: 'Sites', d: 'Site data, checkpoints, contact persons and site-specific rules.' },
      { t: 'Incidents', d: 'Recording, classification, handling and follow-up of events.' },
      { t: 'Patrols', d: 'Digital confirmation of checkpoints with timestamp and notes.' },
      { t: 'Communication', d: 'Clear reporting channels between operatives, on-site leadership and client.' },
      { t: 'Documents', d: 'Concepts, instructions, logs and records stored in an audit-proof manner.' },
      { t: 'Reporting', d: 'Regular, traceable reports for clients and management.' },
      { t: 'Quality Control', d: 'Checks, assessments and measures recorded in a structured way.' },
      { t: 'Management Information', d: 'Consolidated key figures for steering and continuous improvement.' },
    ] },
    modules: { eyebrow: 'Modules', title: ['Planned', 'modules.'], lead: 'Twelve modules form the functional framework of the LXV infrastructure. They are developed and introduced step by step.' },
    phases: { eyebrow: 'Development Plan', title: ['Progressive', 'development.'], running: 'in progress', planned: 'planned', items: [
      { t: 'Phase 1', s: 'Concept', d: 'Requirements, data model and processes are defined from operational practice.', state: 'running' },
      { t: 'Phase 2', s: 'Core Modules', d: 'Operational planning, personnel management, site management and documentation.', state: 'planned' },
      { t: 'Phase 3', s: 'Operational Modules', d: 'Digital patrols, incident management, communication and GPS support.', state: 'planned' },
      { t: 'Phase 4', s: 'Steering', d: 'Reporting, analytics, client overview and quality control.', state: 'planned' },
    ] },
  },
}

const Wrap = ({ children, dark = true }) => (
  <section className={`border-t border-white/[0.06] ${dark ? 'bg-lxv-black' : 'bg-lxv-900'}`}>
    <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">{children}</div>
  </section>
)

const TechnologyPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const c = getContent(lang)
  return (
    <>
      <PageHeader eyebrow={t.header.eyebrow} title={t.header.title} lead={t.header.lead} image={IMAGES.network} imageAlt={t.header.alt} />
      <Wrap>
        <Reveal className="mb-12 inline-flex items-center gap-3 border border-lxv-gold/40 px-4 py-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lxv-gold animate-pulse-soft" aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-lxv-gold">{t.badge}</span>
        </Reveal>
        <Reveal><TechnologyDashboard lang={lang} /></Reveal><Reveal delay={80} className="mt-10"><GlobalTechnologyMap lang={lang} /></Reveal><Reveal delay={100}><LxvAppServices lang={lang} /></Reveal><Reveal delay={120}><LxvSystemaCompare lang={lang} /></Reveal>
        <Reveal delay={100} className="mt-6 max-w-3xl">
          <p className="text-sm leading-relaxed text-lxv-muted"><strong className="font-medium text-lxv-text">{t.noteTitle}</strong> {t.note}</p>
        </Reveal>
      </Wrap>
      <Wrap dark={false}>
        <SectionHeader eyebrow={t.connect.eyebrow} title={t.connect.title} lead={t.connect.lead} />
        <div className="mt-14 grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-5">
          {t.connect.items.map((x, i) => (
            <Reveal key={x.t} delay={(i % 5) * 60} className="h-full"><div className="card-hover h-full bg-lxv-900 p-6"><span className="text-[10px] tracking-[0.3em] text-lxv-gold/80">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em]">{x.t}</h3><p className="mt-3 text-xs leading-relaxed text-lxv-muted">{x.d}</p></div></Reveal>
          ))}
        </div>
      </Wrap>
      <Wrap>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader eyebrow={t.modules.eyebrow} title={t.modules.title} lead={t.modules.lead} /></div>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-px bg-white/[0.06] sm:grid-cols-3 md:grid-cols-4">
              {c.TECH_MODULES.map((m, i) => (
                <div key={m} className="flex min-h-[120px] flex-col justify-between bg-lxv-black p-5"><span className="text-[10px] tracking-[0.3em] text-lxv-gold/70">{String(i + 1).padStart(2, '0')}</span><p className="text-xs font-medium uppercase tracking-[0.12em]">{m}</p></div>
              ))}
            </div>
          </Reveal>
        </div>
      </Wrap>
      <Wrap dark={false}>
        <SectionHeader eyebrow={t.phases.eyebrow} title={t.phases.title} />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.phases.items.map((p, i) => (
            <Reveal key={p.t} delay={i * 80} className="h-full">
              <div className={`surface h-full p-8 ${p.state === 'planned' ? 'border-dashed' : ''}`}>
                <div className="flex items-center justify-between"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">{p.t}</span><span className={`text-[9px] uppercase tracking-[0.24em] ${p.state === 'running' ? 'text-lxv-gold' : 'text-lxv-muted'}`}>{p.state === 'running' ? t.phases.running : t.phases.planned}</span></div>
                <h3 className="mt-8 text-lg font-semibold uppercase tracking-[0.06em]">{p.s}</h3>
                <p className="mt-4 text-sm leading-relaxed text-lxv-muted">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Wrap>
      <CTASection lang={lang} />
    </>
  )
}

export default TechnologyPage
import GlobalTechnologyMap from '@/components/lxv/GlobalTechnologyMap'
