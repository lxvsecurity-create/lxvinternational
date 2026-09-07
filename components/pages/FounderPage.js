import Image from 'next/image'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { getContent } from '@/lib/content'
import { IMAGES, SITE } from '@/lib/site'

const T = {
  de: {
    eyebrow: 'Founder', title: ['Operative Erfahrung.', 'Strategische Führung.'],
    intro: { eyebrow: 'Einführung', title: ['Aus der Praxis', 'aufgebaut.'], p1a: 'hat LXV International Security Management aus der operativen Sicherheitsarbeit heraus gegründet.', p2: 'Seine berufliche Laufbahn im Sicherheitsbereich umfasst den Einsatz in anspruchsvollen Umgebungen, die Verantwortung für Teams als Schichtleiter sowie den direkten Umgang mit Kunden, Vorfällen und Krisensituationen.', p3: 'Diese Erfahrung bildet das Fundament von LXV: Sicherheit, die nicht aus der Theorie kommt, sondern aus dem Verständnis dessen, was im Einsatz tatsächlich funktioniert – und was nicht.' },
    ops: { eyebrow: 'Operative Erfahrung', title: ['Im Einsatz', 'bewährt.'], items: [
      { t: 'Krisenintervention', d: 'Handeln in kritischen Situationen – ruhig, strukturiert und mit klarer Priorisierung.' },
      { t: 'Deeskalation', d: 'Konflikte früh erkennen und durch Kommunikation und Haltung entschärfen.' },
      { t: 'Zugangskontrolle', d: 'Konsequente Umsetzung von Zutrittsregeln mit professionellem Auftreten.' },
      { t: 'Incident Reporting', d: 'Vorfälle sauber erfassen, bewerten und nachvollziehbar dokumentieren.' },
    ] },
    lead: { eyebrow: 'Führungserfahrung', title: ['Verantwortung', 'für Menschen.'], p1: 'Als Schichtleiter trug er Verantwortung für Teams im laufenden Betrieb: Einsatzverteilung, Briefings, Qualität der Ausführung und die Kommunikation mit Auftraggebern.', p2: 'Führung bedeutet für ihn, Standards vorzuleben, Verantwortlichkeiten klar zu regeln und Mitarbeitende so zu führen, dass sie auch in schwierigen Situationen sicher und professionell handeln.', tags: ['Mitarbeiterführung', 'Kundenkommunikation', 'Einsatzkoordination', 'Qualitätsverantwortung'] },
    training: { eyebrow: 'Ausbildung', title: ['Professionelle', 'Qualifikation.'] },
    phil: { eyebrow: 'Sicherheitsphilosophie', title: ['Struktur', 'schlägt Zufall.'], p1: 'Sicherheit ist für ihn kein Produkt, das man liefert, sondern ein Prozess, den man führt. Vorbereitung, klare Kommunikation, Deeskalation und saubere Dokumentation sind wichtiger als Präsenz um jeden Preis.', p2: 'Premium bedeutet dabei nicht Luxus, sondern Verlässlichkeit: Der Kunde soll wissen, dass jemand den Überblick hat – vor, während und nach dem Einsatz.' },
    vision: { eyebrow: 'Vision', title: ['Die Vision', 'für LXV.'], p1: 'LXV soll zu einem Schweizer Security-Management-Unternehmen wachsen, das Sicherheitspersonal, operative Führung, Ausbildung und digitale Infrastruktur als ein System versteht.', p2: 'Der Weg dorthin ist bewusst schrittweise angelegt: zuerst Qualität und Struktur, dann Wachstum. Glaubwürdigkeit ist wichtiger, als grösser zu erscheinen, als man ist.' },
  },
  en: {
    eyebrow: 'Founder', title: ['Operational Experience.', 'Strategic Leadership.'],
    intro: { eyebrow: 'Introduction', title: ['Built from', 'practice.'], p1a: 'founded LXV International Security Management out of operational security work.', p2: 'His professional career in the security sector includes deployment in demanding environments, responsibility for teams as a shift leader, and direct dealings with clients, incidents and crisis situations.', p3: 'This experience forms the foundation of LXV: security that does not come from theory, but from an understanding of what actually works in operations – and what does not.' },
    ops: { eyebrow: 'Operational Experience', title: ['Proven in', 'operations.'], items: [
      { t: 'Crisis Intervention', d: 'Acting in critical situations – calmly, in a structured manner and with clear priorities.' },
      { t: 'De-escalation', d: 'Recognising conflicts early and defusing them through communication and composure.' },
      { t: 'Access Control', d: 'Consistent enforcement of access rules with a professional demeanour.' },
      { t: 'Incident Reporting', d: 'Recording, assessing and documenting incidents accurately and traceably.' },
    ] },
    lead: { eyebrow: 'Leadership Experience', title: ['Responsibility', 'for people.'], p1: 'As a shift leader he was responsible for teams in live operations: allocation of duties, briefings, quality of execution and communication with clients.', p2: 'For him, leadership means setting the standard by example, defining responsibilities clearly and leading personnel so that they act safely and professionally even in difficult situations.', tags: ['Staff Leadership', 'Client Communication', 'Operational Coordination', 'Quality Responsibility'] },
    training: { eyebrow: 'Training', title: ['Professional', 'qualification.'] },
    phil: { eyebrow: 'Security Philosophy', title: ['Structure', 'beats chance.'], p1: 'For him, security is not a product to be delivered but a process to be led. Preparation, clear communication, de-escalation and accurate documentation matter more than presence at any price.', p2: 'Premium does not mean luxury but reliability: the client should know that someone has the overview – before, during and after the assignment.' },
    vision: { eyebrow: 'Vision', title: ['The vision', 'for LXV.'], p1: 'LXV is to grow into a Swiss security management company that understands security personnel, operational leadership, training and digital infrastructure as one system.', p2: 'The path there is deliberately incremental: quality and structure first, then growth. Credibility matters more than appearing larger than one is.' },
  },
}

const Block = ({ eyebrow, title, children, dark = true }) => (
  <section className={`border-t border-white/[0.06] ${dark ? 'bg-lxv-black' : 'bg-lxv-900'}`}>
    <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHeader eyebrow={eyebrow} title={title} /></div>
        <div className="lg:col-span-7 lg:col-start-6">{children}</div>
      </div>
    </div>
  </section>
)

const FounderPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const F = getContent(lang).FOUNDER
  const personLd = { '@context': 'https://schema.org', '@type': 'Person', name: F.name, jobTitle: F.role, worksFor: { '@type': 'Organization', name: SITE.name }, image: `${process.env.NEXT_PUBLIC_BASE_URL || ''}${IMAGES.founder1}` }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <section className="relative overflow-hidden bg-lxv-black pt-32 lg:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7 lg:pb-20">
              <p className="eyebrow">{t.eyebrow}</p>
              <h1 className="h-display mt-7 text-5xl md:text-6xl lg:text-[5.5rem]">{t.title.map((l) => <span key={l} className="block">{l}</span>)}</h1>
              <div className="mt-8 h-px w-20 bg-lxv-gold" aria-hidden="true" />
              <p className="mt-8 text-2xl font-medium">{F.name}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-lxv-gold">{F.role}</p>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-lxv-muted">{F.intro}</p>
            </Reveal>
            <Reveal delay={150} className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
              <Image src={IMAGES.founder1} alt={`${F.name}, ${F.role}`} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-lxv-black via-transparent to-transparent" />
            </Reveal>
          </div>
        </div>
      </section>

      <Block eyebrow={t.intro.eyebrow} title={t.intro.title}>
        <Reveal className="prose-lxv"><p><strong>{F.name}</strong> {t.intro.p1a}</p><p>{t.intro.p2}</p><p>{t.intro.p3}</p></Reveal>
      </Block>

      <Block eyebrow={t.ops.eyebrow} title={t.ops.title} dark={false}>
        <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
          {t.ops.items.map((x, i) => (
            <Reveal key={x.t} delay={i * 70} className="h-full"><div className="h-full bg-lxv-900 p-7"><h3 className="text-base font-semibold uppercase tracking-[0.08em]">{x.t}</h3><p className="mt-3 text-sm leading-relaxed text-lxv-muted">{x.d}</p></div></Reveal>
          ))}
        </div>
      </Block>

      <Block eyebrow={t.lead.eyebrow} title={t.lead.title}>
        <Reveal className="prose-lxv"><p>{t.lead.p1}</p><p>{t.lead.p2}</p></Reveal>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">{t.lead.tags.map((x) => <Reveal key={x} className="surface px-5 py-4 text-xs font-medium uppercase tracking-[0.14em]">{x}</Reveal>)}</div>
      </Block>

      <Block eyebrow={t.training.eyebrow} title={t.training.title} dark={false}>
        <div className="divide-y divide-white/[0.06]">
          {F.training.map((x, i) => (
            <Reveal key={x.t} delay={i * 60} className="grid gap-2 py-6 sm:grid-cols-12">
              <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80 sm:col-span-1">0{i + 1}</span>
              <div className="sm:col-span-11"><h3 className="text-base font-medium">{x.t}</h3><p className="mt-1 text-sm text-lxv-muted">{x.d}</p></div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 border-l border-lxv-champagne/60 pl-5 text-xs leading-relaxed text-lxv-muted">{F.disclaimer}</Reveal>
      </Block>

      <Block eyebrow={t.phil.eyebrow} title={t.phil.title}>
        <Reveal>
          <blockquote className="font-serif text-3xl italic leading-snug text-lxv-text/90 md:text-4xl">„{F.quote}“</blockquote>
          <div className="prose-lxv mt-10"><p>{t.phil.p1}</p><p>{t.phil.p2}</p></div>
        </Reveal>
      </Block>

      <Block eyebrow={t.vision.eyebrow} title={t.vision.title} dark={false}>
        <Reveal className="prose-lxv"><p>{t.vision.p1}</p><p>{t.vision.p2}</p></Reveal>
        <Reveal delay={100} className="relative mt-10 aspect-[16/9] overflow-hidden"><Image src={IMAGES.founder2} alt={F.name} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover object-[center_20%]" /></Reveal>
      </Block>

      <CTASection lang={lang} />
    </>
  )
}

export default FounderPage
