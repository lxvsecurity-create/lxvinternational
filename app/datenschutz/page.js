import PageHeader from '@/components/lxv/PageHeader'
import { SITE } from '@/lib/site'

export const metadata = { title: 'Datenschutz', description: 'Datenschutzerklärung von LXV International Security Management.', robots: { index: false } }

const H = ({ children }) => <h2 className="mb-4 mt-10 text-lg font-semibold uppercase tracking-[0.08em]">{children}</h2>

const Page = () => (
  <>
    <PageHeader eyebrow="Rechtliches" title="Datenschutz" compact />
    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="prose-lxv max-w-2xl">
          <p>Der Schutz Ihrer Daten ist für {SITE.name} Teil des professionellen Anspruchs. Diese Datenschutzerklärung informiert Sie darüber, welche Personendaten wir bearbeiten, zu welchem Zweck und welche Rechte Ihnen zustehen. Massgeblich ist das Schweizer Datenschutzgesetz (DSG); soweit anwendbar, wird auch die DSGVO berücksichtigt.</p>
          <H>1. Verantwortliche Stelle</H>
          <p>{SITE.legalName}, {SITE.address.street}, {SITE.address.zip} {SITE.address.city}, {SITE.address.country}. E-Mail: {SITE.email}</p>
          <H>2. Bearbeitung von Personendaten</H>
          <p>Wir bearbeiten Personendaten, die Sie uns über das Kontaktformular oder das Bewerbungsformular übermitteln (z. B. Name, Unternehmen, E-Mail, Telefon, Standort, Nachricht, Bewerbungsunterlagen). Diese Daten werden ausschliesslich zur Bearbeitung Ihrer Anfrage bzw. Bewerbung verwendet.</p>
          <H>3. Vertraulichkeit von Sicherheitsanfragen</H>
          <p>Sicherheitsanfragen sind naturgemäss sensibel. Der Zugriff auf übermittelte Anfragen ist auf berechtigte Personen beschränkt. Wir geben Ihre Daten nicht an Dritte weiter, ausser dies ist zur Erfüllung Ihres Auftrags erforderlich oder gesetzlich vorgeschrieben.</p>
          <H>4. Bewerbungsunterlagen</H>
          <p>Hochgeladene Dokumente (Lebenslauf, Zertifikate) werden vertraulich gespeichert und ausschliesslich für den Bewerbungsprozess verwendet. Nach Abschluss des Verfahrens werden sie gelöscht, sofern Sie nicht einer längeren Aufbewahrung zustimmen.</p>
          <H>5. Server-Logdaten</H>
          <p>Beim Besuch der Website können technisch bedingte Daten (IP-Adresse, Browsertyp, Zeitpunkt des Zugriffs) durch den Hosting-Anbieter protokolliert werden. Diese Daten dienen der Sicherheit und Stabilität des Betriebs.</p>
          <H>6. Cookies und externe Inhalte</H>
          <p>Diese Website verwendet keine Tracking-Cookies und keine Analysewerkzeuge Dritter. Schriftarten und einzelne Bilder können von externen Anbietern geladen werden; dabei wird Ihre IP-Adresse an den jeweiligen Anbieter übermittelt.</p>
          <H>7. Ihre Rechte</H>
          <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Bearbeitung Ihrer Personendaten sowie auf Datenübertragbarkeit. Wenden Sie sich hierzu an {SITE.email}.</p>
          <H>8. Änderungen</H>
          <p>Wir können diese Datenschutzerklärung jederzeit anpassen. Es gilt die jeweils auf dieser Website veröffentlichte Fassung.</p>
          <p className="mt-10 text-xs text-lxv-champagne">Hinweis: Angaben in eckigen Klammern sind Platzhalter und müssen vor Veröffentlichung ersetzt werden. Diese Erklärung ist eine Vorlage und sollte rechtlich geprüft werden.</p>
        </div>
      </div>
    </section>
  </>
)

export default Page
