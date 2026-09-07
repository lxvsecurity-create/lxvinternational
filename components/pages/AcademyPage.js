import Image from 'next/image'
import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { getContent } from '@/lib/content'
import { IMAGES } from '@/lib/site'
import { href } from '@/lib/i18n'

const T = {
  de: {
    header: { eyebrow: 'LXV Academy', title: ['Qualität beginnt', 'mit Ausbildung.'], lead: 'Die LXV Academy ist als strukturiertes Ausbildungs- und Qualitätsframework konzipiert. Sie definiert, wie Mitarbeitende vorbereitet, geführt und weiterentwickelt werden.', alt: 'Professionelles Sicherheitsteam in einer Hotellobby' },
    pos: { eyebrow: 'Positionierung', title: ['Internes', 'Qualitätssystem.'], badge: 'LXV Academy · im Aufbau', p1: 'Die LXV Academy dient zunächst der internen professionellen Entwicklung.', p2: 'Sie stellt sicher, dass alle Mitarbeitenden nach denselben Standards arbeiten – im Auftreten, in der Kommunikation, in den Abläufen und im Umgang mit Vorfällen.', p3: 'Die Academy vergibt keine staatlich anerkannten Abschlüsse und erhebt keinen Anspruch auf offizielle Akkreditierung. Sie ist ein Qualitätsinstrument, das im Zuge des Unternehmensaufbaus schrittweise erweitert wird.' },
    themes: { eyebrow: 'Ausbildungsthemen', title: ['Neun Themen.', 'Ein Standard.'] },
    pillars: { eyebrow: 'Aufbau', title: ['Vier Säulen', 'der Ausbildung.'], items: [
      { t: 'Onboarding', d: 'Einführung in Werte, Auftreten, Verhaltensstandards und Abläufe von LXV.' },
      { t: 'Operative Standards', d: 'Einheitliche Prozesse für Rundgänge, Zugangskontrolle, Meldewege und Dokumentation.' },
      { t: 'Verhalten & Kommunikation', d: 'Deeskalation, Kundenkommunikation, interkulturelle Kompetenz und Service Excellence.' },
      { t: 'Führung', d: 'Vorbereitung von Einsatzleitenden auf Teamführung, Briefings und Qualitätskontrolle.' },
    ], alt: 'Professionelle Mitarbeiterin im Business-Outfit' },
    cta: { title: ['Interesse an', 'einer Laufbahn bei LXV?'], body: 'Professionalität beginnt beim Team. Erfahren Sie mehr über Einsatzbereiche und Bewerbung.', label: 'Zur Karriereseite' },
  },
  en: {
    header: { eyebrow: 'LXV Academy', title: ['Quality begins', 'with training.'], lead: 'The LXV Academy is designed as a structured training and quality framework. It defines how personnel are prepared, led and developed.', alt: 'Professional security team in a hotel lobby' },
    pos: { eyebrow: 'Positioning', title: ['Internal', 'quality framework.'], badge: 'LXV Academy · in development', p1: 'The LXV Academy initially serves internal professional development.', p2: 'It ensures that all personnel work to the same standards – in appearance, communication, procedures and the handling of incidents.', p3: 'The Academy does not award state-recognised qualifications and makes no claim to official accreditation. It is a quality instrument that will be expanded step by step as the company develops.' },
    themes: { eyebrow: 'Training Topics', title: ['Nine topics.', 'One standard.'] },
    pillars: { eyebrow: 'Structure', title: ['Four pillars', 'of training.'], items: [
      { t: 'Onboarding', d: 'Introduction to LXV values, appearance, standards of conduct and procedures.' },
      { t: 'Operational Standards', d: 'Uniform processes for patrols, access control, reporting channels and documentation.' },
      { t: 'Conduct & Communication', d: 'De-escalation, client communication, intercultural competence and service excellence.' },
      { t: 'Leadership', d: 'Preparing operations leads for team management, briefings and quality control.' },
    ], alt: 'Professional team member in business attire' },
    cta: { title: ['Interested in', 'a career at LXV?'], body: 'Professionalism begins with the team. Learn more about areas of deployment and how to apply.', label: 'To the Careers Page' },
  },
}

const AcademyPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const c = getContent(lang)
  return (
    <>
      <PageHeader eyebrow={t.header.eyebrow} title={t.header.title} lead={t.header.lead} image={IMAGES.teamLobby} imageAlt={t.header.alt} />
      <section className="border-t border-white/[0.06] bg-lxv-black">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader eyebrow={t.pos.eyebrow} title={t.pos.title} />
              <Reveal delay={150} className="mt-8 inline-flex items-center gap-3 border border-lxv-gold/40 px-4 py-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lxv-gold animate-pulse-soft" aria-hidden="true" />
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-lxv-gold">{t.pos.badge}</span>
              </Reveal>
            </div>
            <Reveal delay={120} className="prose-lxv lg:col-span-6 lg:col-start-7"><p><strong>{t.pos.p1}</strong></p><p>{t.pos.p2}</p><p>{t.pos.p3}</p></Reveal>
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.06] bg-lxv-900">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <SectionHeader eyebrow={t.themes.eyebrow} title={t.themes.title} />
          <div className="mt-14 grid grid-cols-1 gap-px bg-white/[0.06] sm:grid-cols-3">
            {c.ACADEMY_THEMES.map((x, i) => (
              <Reveal key={x} delay={(i % 3) * 80} className="h-full"><div className="card-hover flex min-h-[150px] flex-col justify-between bg-lxv-900 p-7"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span><p className="text-base font-semibold uppercase tracking-[0.08em]">{x}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/[0.06] bg-lxv-black">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader eyebrow={t.pillars.eyebrow} title={t.pillars.title} />
              <div className="mt-10 space-y-6">
                {t.pillars.items.map((p, i) => (
                  <Reveal key={p.t} delay={i * 70} className="flex gap-6 border-t border-white/[0.06] pt-6">
                    <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span>
                    <div><h3 className="text-base font-semibold uppercase tracking-[0.08em]">{p.t}</h3><p className="mt-2 text-sm leading-relaxed text-lxv-muted">{p.d}</p></div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal delay={120} className="grid grid-cols-2 gap-4 lg:col-span-6 lg:pl-8">
              <div className="relative aspect-[3/4] overflow-hidden"><Image src={IMAGES.portrait1} alt={t.pillars.alt} fill sizes="25vw" className="object-cover grayscale-[30%]" /></div>
              <div className="relative mt-10 aspect-[3/4] overflow-hidden"><Image src={IMAGES.portrait2} alt={t.pillars.alt} fill sizes="25vw" className="object-cover grayscale-[30%]" /></div>
            </Reveal>
          </div>
        </div>
      </section>
      <CTASection lang={lang} title={t.cta.title} body={t.cta.body} primary={{ href: href(lang, 'careers'), label: t.cta.label }} secondary={null} />
    </>
  )
}

export default AcademyPage
