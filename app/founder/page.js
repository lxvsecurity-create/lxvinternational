import Image from 'next/image'
import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { FOUNDER } from '@/lib/content'
import { IMAGES, SITE } from '@/lib/site'

export const metadata = {
  title: 'Founder – Luis Alberto Calderin de Flores',
  description: 'Luis Alberto Calderin de Flores, Founder & Strategic CEO von LXV International Security Management: operative Sicherheitsführung, Schichtleitung, Krisenintervention, Deeskalation, Ausbildung und Vision.',
  alternates: { canonical: '/founder' },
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

const Page = () => {
  const personLd = { '@context': 'https://schema.org', '@type': 'Person', name: FOUNDER.name, jobTitle: FOUNDER.role, worksFor: { '@type': 'Organization', name: SITE.name }, image: `${process.env.NEXT_PUBLIC_BASE_URL || ''}${IMAGES.founder1}` }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <section className="relative overflow-hidden bg-lxv-black pt-32 lg:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7 lg:pb-20">
              <p className="eyebrow">Founder</p>
              <h1 className="h-display mt-7 text-5xl md:text-6xl lg:text-[5.5rem]"><span className="block">Operative Erfahrung.</span><span className="block">Strategische Führung.</span></h1>
              <div className="mt-8 h-px w-20 bg-lxv-gold" />
              <p className="mt-8 text-2xl font-medium">{FOUNDER.name}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-lxv-gold">{FOUNDER.role}</p>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-lxv-muted">LXV wurde von einem Praktiker gegründet. Die Erfahrung aus operativer Sicherheitsarbeit, Schichtleitung und Krisenintervention prägt, wie LXV Sicherheit plant, führt und kontrolliert.</p>
            </Reveal>
            <Reveal delay={150} className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
              <Image src={IMAGES.founder1} alt={`${FOUNDER.name}, ${FOUNDER.role}`} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-lxv-black via-transparent to-transparent" />
            </Reveal>
          </div>
        </div>
      </section>

      <Block eyebrow="Einführung" title={['Aus der Praxis', 'aufgebaut.']}>
        <Reveal className="prose-lxv">
          <p><strong>Luis Alberto Calderin de Flores</strong> hat LXV International Security Management aus der operativen Sicherheitsarbeit heraus gegründet.</p>
          <p>Seine berufliche Laufbahn im Sicherheitsbereich umfasst den Einsatz in anspruchsvollen Umgebungen, die Verantwortung für Teams als Schichtleiter sowie den direkten Umgang mit Kunden, Vorfällen und Krisensituationen.</p>
          <p>Diese Erfahrung bildet das Fundament von LXV: Sicherheit, die nicht aus der Theorie kommt, sondern aus dem Verständnis dessen, was im Einsatz tatsächlich funktioniert – und was nicht.</p>
        </Reveal>
      </Block>

      <Block eyebrow="Operative Erfahrung" title={['Im Einsatz', 'bewährt.']} dark={false}>
        <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
          {[
            { t: 'Krisenintervention', d: 'Handeln in kritischen Situationen – ruhig, strukturiert und mit klarer Priorisierung.' },
            { t: 'Deeskalation', d: 'Konflikte früh erkennen und durch Kommunikation und Haltung entschärfen.' },
            { t: 'Zugangskontrolle', d: 'Konsequente Umsetzung von Zutrittsregeln mit professionellem Auftreten.' },
            { t: 'Incident Reporting', d: 'Vorfälle sauber erfassen, bewerten und nachvollziehbar dokumentieren.' },
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 70} className="h-full"><div className="h-full bg-lxv-900 p-7"><h3 className="text-base font-semibold uppercase tracking-[0.08em]">{x.t}</h3><p className="mt-3 text-sm leading-relaxed text-lxv-muted">{x.d}</p></div></Reveal>
          ))}
        </div>
      </Block>

      <Block eyebrow="Führungserfahrung" title={['Verantwortung', 'für Menschen.']}>
        <Reveal className="prose-lxv">
          <p>Als Schichtleiter trug er Verantwortung für Teams im laufenden Betrieb: Einsatzverteilung, Briefings, Qualität der Ausführung und die Kommunikation mit Auftraggebern.</p>
          <p>Führung bedeutet für ihn, Standards vorzuleben, Verantwortlichkeiten klar zu regeln und Mitarbeitende so zu führen, dass sie auch in schwierigen Situationen sicher und professionell handeln.</p>
        </Reveal>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {['Mitarbeiterführung', 'Kundenkommunikation', 'Einsatzkoordination', 'Qualitätsverantwortung'].map((x) => <Reveal key={x} className="surface px-5 py-4 text-xs font-medium uppercase tracking-[0.14em]">{x}</Reveal>)}
        </div>
      </Block>

      <Block eyebrow="Ausbildung" title={['Professionelle', 'Qualifikation.']} dark={false}>
        <div className="divide-y divide-white/[0.06]">
          {FOUNDER.training.map((t, i) => (
            <Reveal key={t.t} delay={i * 60} className="grid gap-2 py-6 sm:grid-cols-12">
              <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80 sm:col-span-1">0{i + 1}</span>
              <div className="sm:col-span-11"><h3 className="text-base font-medium">{t.t}</h3><p className="mt-1 text-sm text-lxv-muted">{t.d}</p></div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 border-l border-lxv-champagne/60 pl-5 text-xs leading-relaxed text-lxv-muted">{FOUNDER.disclaimer}</Reveal>
      </Block>

      <Block eyebrow="Sicherheitsphilosophie" title={['Struktur', 'schlägt Zufall.']}>
        <Reveal>
          <blockquote className="font-serif text-3xl italic leading-snug text-lxv-text/90 md:text-4xl">„{FOUNDER.quote}“</blockquote>
          <div className="prose-lxv mt-10">
            <p>Sicherheit ist für ihn kein Produkt, das man liefert, sondern ein Prozess, den man führt. Vorbereitung, klare Kommunikation, Deeskalation und saubere Dokumentation sind wichtiger als Präsenz um jeden Preis.</p>
            <p>Premium bedeutet dabei nicht Luxus, sondern Verlässlichkeit: Der Kunde soll wissen, dass jemand den Überblick hat – vor, während und nach dem Einsatz.</p>
          </div>
        </Reveal>
      </Block>

      <Block eyebrow="Vision" title={['Die Vision', 'für LXV.']} dark={false}>
        <Reveal className="prose-lxv">
          <p>LXV soll zu einem Schweizer Security-Management-Unternehmen wachsen, das Sicherheitspersonal, operative Führung, Ausbildung und digitale Infrastruktur als ein System versteht.</p>
          <p>Der Weg dorthin ist bewusst schrittweise angelegt: zuerst Qualität und Struktur, dann Wachstum. Glaubwürdigkeit ist wichtiger, als grösser zu erscheinen, als man ist.</p>
        </Reveal>
        <Reveal delay={100} className="relative mt-10 aspect-[16/9] overflow-hidden">
          <Image src={IMAGES.founder2} alt={FOUNDER.name} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover object-[center_20%]" />
        </Reveal>
      </Block>

      <CTASection />
    </>
  )
}

export default Page
