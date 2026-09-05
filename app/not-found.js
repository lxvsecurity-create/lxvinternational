import Link from 'next/link'

export const metadata = { title: 'Seite nicht gefunden' }

const NotFound = () => (
  <section className="flex min-h-[80vh] items-center bg-lxv-black pt-24">
    <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-6 text-5xl md:text-7xl">Seite nicht gefunden.</h1>
      <p className="mt-6 max-w-md text-lxv-muted">Die angeforderte Seite existiert nicht oder wurde verschoben.</p>
      <Link href="/" className="btn-gold mt-10">Zur Startseite</Link>
    </div>
  </section>
)

export default NotFound
