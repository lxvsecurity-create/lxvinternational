import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import PageHeader from '@/components/lxv/PageHeader'
import SectionHeader from '@/components/lxv/SectionHeader'
import CTASection from '@/components/lxv/CTASection'
import Reveal from '@/components/lxv/Reveal'
import { SERVICES, getService } from '@/lib/content'
import { SITE } from '@/lib/site'

export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  return { title: s.seoTitle, description: s.seoDescription, alternates: { canonical: `/dienstleistungen/${s.slug}` }, openGraph: { title: s.seoTitle, description: s.seoDescription, images: [{ url: s.image }] } }
}

const Page = async ({ params }) => {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()
  const others = SERVICES.filter((x) => x.slug !== slug)
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.seoDescription, serviceType: s.title,
    provider: { '@type': 'Organization', name: SITE.name }, areaServed: { '@type': 'Country', name: 'Switzerland' },
    url: `${process.env.NEXT_PUBLIC_BASE_URL || ''}/dienstleistungen/${s.slug}`,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader eyebrow={`Dienstleistung ${s.n}`} title={s.title} lead={s.short} image={s.image} imageAlt={s.title} />

      <section className="border-t border-white/[0.06] bg-lxv-black">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">Überblick</p>
              <p className="mt-8 text-xl leading-relaxed text-lxv-text/90 md:text-2xl">{s.intro}</p>
            </Reveal>
            <Reveal delay={120} className="surface p-8 lg:col-span-4 lg:col-start-9">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-lxv-muted">Leistungsumfang</p>
              <ul className="mt-6 space-y-3">
                {s.items.map((it) => <li key={it} className="flex items-center gap-3 text-sm"><span className="h-px w-4 bg-lxv-gold" />{it}</li>)}
              </ul>
              <Link href={`/kontakt?service=${encodeURIComponent(s.title)}`} className="btn-gold mt-8 w-full" data-testid="service-cta">Beratung anfragen <ArrowRight className="h-4 w-4" /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-lxv-900">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <SectionHeader eyebrow="Vorgehen" title={['Strukturiert', 'von Anfang an.']} />
          <div className="mt-14 grid gap-px bg-white/[0.06] md:grid-cols-2 lg:grid-cols-4">
            {s.approach.map((a, i) => (
              <Reveal key={a.t} delay={i * 80} className="h-full"><div className="card-hover h-full bg-lxv-900 p-8"><span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">0{i + 1}</span><h3 className="mt-8 text-lg font-semibold uppercase tracking-[0.06em]">{a.t}</h3><p className="mt-4 text-sm leading-relaxed text-lxv-muted">{a.d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-lxv-black">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Für wen</p>
              <ul className="mt-8 divide-y divide-white/[0.06]">
                {s.audiences.map((a) => <li key={a} className="py-4 text-base text-lxv-text/90">{a}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow">Grundsätze</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {s.principles.map((p) => <div key={p} className="surface p-6 text-sm font-medium uppercase tracking-[0.08em] leading-relaxed">{p}</div>)}
              </div>
              <div className="relative mt-10 aspect-[16/9] overflow-hidden">
                <Image src={s.image} alt={s.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover opacity-80" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-lxv-900">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <Link href="/dienstleistungen" className="btn-ghost"><ArrowLeft className="h-4 w-4" /> Alle Dienstleistungen</Link>
            <nav aria-label="Weitere Dienstleistungen" className="flex flex-wrap gap-x-6 gap-y-2">
              {others.map((o) => <Link key={o.slug} href={`/dienstleistungen/${o.slug}`} className="text-[11px] uppercase tracking-[0.18em] text-lxv-muted transition-colors hover:text-lxv-gold">{o.title}</Link>)}
            </nav>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

export default Page
