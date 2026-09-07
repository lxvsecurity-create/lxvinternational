import PageHeader from '@/components/lxv/PageHeader'
import { SITE } from '@/lib/site'

const T = {
  de: {
    eyebrow: 'Rechtliches', title: 'Datenschutz',
    intro: `Der Schutz Ihrer Daten ist für ${SITE.name} Teil des professionellen Anspruchs. Diese Datenschutzerklärung informiert Sie darüber, welche Personendaten wir bearbeiten, zu welchem Zweck und welche Rechte Ihnen zustehen. Massgeblich ist das Schweizer Datenschutzgesetz (DSG); soweit anwendbar, wird auch die DSGVO berücksichtigt.`,
    sections: [
      { h: '1. Verantwortliche Stelle', p: `${SITE.legalName}, Zürich, Schweiz. E-Mail: ${SITE.email}` },
      { h: '2. Kontaktformular', p: 'Das Kontaktformular dieser Website übermittelt keine Daten an einen Server und speichert keine Eingaben. Es bereitet lediglich eine E-Mail in Ihrem E-Mail-Dienst (z. B. Gmail) oder Ihrem E-Mail-Programm vor. Der Versand erfolgt ausschliesslich durch Sie selbst aus Ihrem eigenen E-Mail-Konto. Die dabei übermittelten Angaben (Name, Unternehmen, E-Mail, Telefon, Anliegen, Nachricht) verwenden wir ausschliesslich zur Bearbeitung Ihrer Anfrage.' },
      { h: '3. Bewerbungsformular', p: 'Daten und Dokumente, die Sie über das Bewerbungsformular übermitteln (Lebenslauf, Zertifikate), werden vertraulich gespeichert und ausschliesslich für den Bewerbungsprozess verwendet. Nach Abschluss des Verfahrens werden sie gelöscht, sofern Sie nicht einer längeren Aufbewahrung zustimmen.' },
      { h: '4. Vertraulichkeit von Sicherheitsanfragen', p: 'Sicherheitsanfragen sind naturgemäss sensibel. Der Zugriff auf eingehende Anfragen ist auf berechtigte Personen beschränkt. Wir geben Ihre Daten nicht an Dritte weiter, ausser dies ist zur Erfüllung Ihres Auftrags erforderlich oder gesetzlich vorgeschrieben.' },
      { h: '5. Server-Logdaten', p: 'Beim Besuch der Website können technisch bedingte Daten (IP-Adresse, Browsertyp, Zeitpunkt des Zugriffs) durch den Hosting-Anbieter protokolliert werden. Diese Daten dienen der Sicherheit und Stabilität des Betriebs.' },
      { h: '6. Cookies und externe Inhalte', p: 'Diese Website verwendet keine Tracking-Cookies und keine Analysewerkzeuge Dritter. Schriftarten und einzelne Bilder können von externen Anbietern geladen werden; dabei wird Ihre IP-Adresse an den jeweiligen Anbieter übermittelt.' },
      { h: '7. Ihre Rechte', p: `Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Bearbeitung Ihrer Personendaten sowie auf Datenübertragbarkeit. Wenden Sie sich hierzu an ${SITE.email}.` },
      { h: '8. Änderungen', p: 'Wir können diese Datenschutzerklärung jederzeit anpassen. Es gilt die jeweils auf dieser Website veröffentlichte Fassung.' },
    ],
  },
  en: {
    eyebrow: 'Legal', title: 'Privacy Policy',
    intro: `For ${SITE.name}, protecting your data is part of our professional standard. This privacy policy informs you about which personal data we process, for what purpose, and which rights you have. The Swiss Federal Act on Data Protection (FADP) applies; where applicable, the GDPR is also taken into account.`,
    sections: [
      { h: '1. Controller', p: `${SITE.legalName}, Zurich, Switzerland. Email: ${SITE.email}` },
      { h: '2. Contact Form', p: 'The contact form on this website does not transmit data to a server and does not store any input. It merely prepares an email in your email service (e.g. Gmail) or your email application. The email is sent exclusively by you from your own email account. We use the information transmitted in this way (name, company, email, phone, enquiry, message) solely to process your enquiry.' },
      { h: '3. Application Form', p: 'Data and documents you submit via the application form (CV, certificates) are stored confidentially and used exclusively for the application process. They are deleted once the process is complete unless you consent to longer retention.' },
      { h: '4. Confidentiality of Security Enquiries', p: 'Security enquiries are inherently sensitive. Access to incoming enquiries is restricted to authorised persons. We do not pass your data on to third parties unless this is necessary to fulfil your engagement or required by law.' },
      { h: '5. Server Log Data', p: 'When you visit the website, technical data (IP address, browser type, time of access) may be logged by the hosting provider. This data serves the security and stability of operations.' },
      { h: '6. Cookies and External Content', p: 'This website does not use tracking cookies or third-party analytics tools. Fonts and individual images may be loaded from external providers; in doing so, your IP address is transmitted to the respective provider.' },
      { h: '7. Your Rights', p: `You have the right to access, rectify, delete and restrict the processing of your personal data, as well as the right to data portability. Please contact ${SITE.email}.` },
      { h: '8. Changes', p: 'We may amend this privacy policy at any time. The version published on this website applies.' },
    ],
  },
}

const PrivacyPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} compact />
      <section className="border-t border-white/[0.06] bg-lxv-black">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
          <div className="prose-lxv max-w-2xl">
            <p>{t.intro}</p>
            {t.sections.map((s) => (
              <div key={s.h}><h2 className="mb-4 mt-10 text-lg font-semibold uppercase tracking-[0.08em]">{s.h}</h2><p>{s.p}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default PrivacyPage
