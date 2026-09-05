import PageHeader from '@/components/lxv/PageHeader'
import { SITE } from '@/lib/site'

export const metadata = { title: 'Impressum', description: 'Impressum von LXV International Security Management.', robots: { index: false } }

const Page = () => (
  <>
    <PageHeader eyebrow="Rechtliches" title="Impressum" compact />
    <section className="border-t border-white/[0.06] bg-lxv-black">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="prose-lxv max-w-2xl">
          <h2 className="mb-4 text-lg font-semibold uppercase tracking-[0.08em]">Verantwortlich für den Inhalt</h2>
          <p>{SITE.legalName}<br />{SITE.address.street}<br />{SITE.address.zip} {SITE.address.city}<br />{SITE.address.country}</p>
          <p>E-Mail: {SITE.email}<br />Telefon: {SITE.phone}</p>
          <p>Vertretungsberechtigte Person: {SITE.responsible}<br />UID: {SITE.uid}</p>
          <h2 className="mb-4 mt-10 text-lg font-semibold uppercase tracking-[0.08em]">Haftungsausschluss</h2>
          <p>Die Inhalte dieser Website wurden mit grösstmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird keine Gewähr übernommen. Haftungsansprüche wegen Schäden materieller oder immaterieller Art, die aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen entstehen, werden ausgeschlossen, soweit gesetzlich zulässig.</p>
          <h2 className="mb-4 mt-10 text-lg font-semibold uppercase tracking-[0.08em]">Urheberrechte</h2>
          <p>Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf dieser Website gehören ausschliesslich {SITE.name} oder den speziell genannten Rechteinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung des Urheberrechtsträgers im Voraus einzuholen.</p>
          <p className="mt-10 text-xs text-lxv-champagne">Hinweis: Angaben in eckigen Klammern sind Platzhalter und müssen vor Veröffentlichung ersetzt werden.</p>
        </div>
      </div>
    </section>
  </>
)

export default Page
