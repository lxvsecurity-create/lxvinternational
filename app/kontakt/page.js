import { Suspense } from 'react'
import Image from 'next/image'
import { Lock, MapPin, Mail, Phone } from 'lucide-react'
import ContactForm from '@/components/lxv/ContactForm'
import Reveal from '@/components/lxv/Reveal'
import { IMAGES, SITE } from '@/lib/site'

export const metadata = {
  title: 'Kontakt – Vertrauliche Sicherheitsanfrage',
  description: 'Vertrauliche Sicherheitsberatung anfragen: LXV International Security Management, Schweiz. Executive Protection, Objektschutz, Event Security, Secure Mobility und Sicherheitsberatung.',
  alternates: { canonical: '/kontakt' },
}

const Page = () => (
  <>
    <section className="relative overflow-hidden bg-lxv-black pt-36 lg:pt-44">
      <div className="absolute inset-0">
        <Image src={IMAGES.zurichLake} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-lxv-black/60 via-lxv-black/85 to-lxv-black" />
      </div>
      <div className="relative mx-auto max-w-[1400px] px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Kontakt</p>
            <h1 className="h-display mt-7 text-5xl md:text-6xl lg:text-[3.8rem]"><span className="block">Vertrauliche</span><span className="block">Sicherheits-</span><span className="block">anfrage.</span></h1>
            <div className="mt-8 h-px w-20 bg-lxv-gold" />
            <p className="mt-8 text-base leading-relaxed text-lxv-muted">Beschreiben Sie Ihr Anliegen so konkret oder so allgemein, wie Sie möchten. Wir melden uns diskret und besprechen das weitere Vorgehen persönlich.</p>
            <div className="mt-10 flex items-start gap-3 border border-white/10 bg-lxv-900/80 p-5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-lxv-gold" />
              <p className="text-sm text-lxv-text/85">Vertrauliche Anfragen werden diskret behandelt.</p>
            </div>
            <dl className="mt-10 space-y-5 text-sm">
              <div className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-lxv-gold" /><div><dt className="text-[10px] uppercase tracking-[0.24em] text-lxv-muted">Standort</dt><dd className="mt-1">{SITE.address.city}, {SITE.address.country}</dd></div></div>
              <div className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 text-lxv-gold" /><div><dt className="text-[10px] uppercase tracking-[0.24em] text-lxv-muted">E-Mail</dt><dd className="mt-1">{SITE.email}</dd></div></div>
              <div className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 text-lxv-gold" /><div><dt className="text-[10px] uppercase tracking-[0.24em] text-lxv-muted">Telefon</dt><dd className="mt-1">{SITE.phone}</dd></div></div>
            </dl>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <Suspense fallback={<div className="surface h-[600px] animate-pulse" />}><ContactForm /></Suspense>
          </Reveal>
        </div>
      </div>
    </section>
  </>
)

export default Page
