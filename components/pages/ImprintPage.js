import PageHeader from '@/components/lxv/PageHeader'
import { SITE } from '@/lib/site'

const T = {
  de: {
    eyebrow: 'Rechtliches', title: 'Impressum', responsible: 'Verantwortlich für den Inhalt', person: 'Vertretungsberechtigte Person', email: 'E-Mail', phone: 'Telefon',
    h2: 'Haftungsausschluss', p2: 'Die Inhalte dieser Website wurden mit grösstmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird keine Gewähr übernommen. Haftungsansprüche wegen Schäden materieller oder immaterieller Art, die aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen entstehen, werden ausgeschlossen, soweit gesetzlich zulässig.',
    h3: 'Urheberrechte', p3: `Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf dieser Website gehören ausschliesslich ${SITE.name} oder den speziell genannten Rechteinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung des Urheberrechtsträgers im Voraus einzuholen.`,
  },
  en: {
    eyebrow: 'Legal', title: 'Legal Notice', responsible: 'Responsible for content', person: 'Authorised representative', email: 'Email', phone: 'Phone',
    h2: 'Disclaimer', p2: 'The content of this website has been prepared with the greatest possible care. No guarantee is given for the accuracy, completeness or currency of the content. Liability claims for material or immaterial damage arising from access to or use or non-use of the published information are excluded to the extent permitted by law.',
    h3: 'Copyright', p3: `The copyright and all other rights to content, images, photographs or other files on this website belong exclusively to ${SITE.name} or the specifically named rights holders. The written consent of the copyright holder must be obtained in advance for the reproduction of any element.`,
  },
}

const ImprintPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} compact />
      <section className="border-t border-white/[0.06] bg-lxv-black">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
          <div className="prose-lxv max-w-2xl">
            <h2 className="mb-4 text-lg font-semibold uppercase tracking-[0.08em]">{t.responsible}</h2>
            <p>{SITE.legalName}<br />{SITE.location[lang]}</p>
            <p>{t.email}: <a href={`mailto:${SITE.email}`} className="text-lxv-text hover:text-lxv-gold">{SITE.email}</a><br />{t.phone}: <a href={`tel:${SITE.phoneTel}`} className="text-lxv-text hover:text-lxv-gold">{SITE.phoneDisplay}</a></p>
            <p>{t.person}: {SITE.responsible}</p>
            <h2 className="mb-4 mt-10 text-lg font-semibold uppercase tracking-[0.08em]">{t.h2}</h2>
            <p>{t.p2}</p>
            <h2 className="mb-4 mt-10 text-lg font-semibold uppercase tracking-[0.08em]">{t.h3}</h2>
            <p>{t.p3}</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default ImprintPage
