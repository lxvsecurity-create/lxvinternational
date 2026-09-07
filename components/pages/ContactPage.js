import { Suspense } from 'react'
import Image from 'next/image'
import { MapPin, Mail, Phone } from 'lucide-react'
import ContactForm from '@/components/lxv/ContactForm'
import Reveal from '@/components/lxv/Reveal'
import { IMAGES, SITE } from '@/lib/site'

const T = {
  de: {
    eyebrow: 'Kontakt', title: 'Kontakt', tagline: 'Vertraulich. Direkt. Persönlich.',
    intro: 'Für Sicherheitsanfragen, Beratung oder eine erste unverbindliche Kontaktaufnahme erreichen Sie LXV International direkt.',
    location: 'Standort', phone: 'Telefon', email: 'E-Mail',
    formTitle: 'Ihre Anfrage', formLead: 'Alle Angaben werden vertraulich behandelt.',
    alt: 'Zürich am Abend',
  },
  en: {
    eyebrow: 'Contact', title: 'Contact', tagline: 'Confidential. Direct. Personal.',
    intro: 'For security enquiries, consulting or an initial non-binding conversation, contact LXV International directly.',
    location: 'Location', phone: 'Phone', email: 'Email',
    formTitle: 'Your Enquiry', formLead: 'All information is treated confidentially.',
    alt: 'Zurich in the evening',
  },
}

const Detail = ({ icon: Icon, label, children }) => (
  <div className="flex gap-5 border-t border-white/[0.08] py-6">
    <Icon className="mt-1 h-4 w-4 shrink-0 text-lxv-gold" aria-hidden="true" />
    <div>
      <dt className="text-[10px] uppercase tracking-[0.26em] text-lxv-muted">{label}</dt>
      <dd className="mt-2 text-lg text-lxv-text">{children}</dd>
    </div>
  </div>
)

const ContactPage = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  return (
    <section className="relative overflow-hidden bg-lxv-black pt-36 lg:pt-44" aria-labelledby="page-title">
      <div className="absolute inset-0">
        <Image src={IMAGES.zurichLake} alt="" fill priority sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-lxv-black/60 via-lxv-black/90 to-lxv-black" />
      </div>
      <div className="relative mx-auto max-w-[1400px] px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: heading, intro, details */}
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 id="page-title" className="h-display mt-7 text-5xl md:text-6xl lg:text-[5rem]">{t.title}</h1>
            <p className="mt-6 text-xl font-medium leading-snug text-lxv-text md:text-2xl">{t.tagline}</p>
            <div className="mt-8 h-px w-20 bg-lxv-gold" aria-hidden="true" />
            <p className="mt-8 max-w-md text-base leading-relaxed text-lxv-muted md:text-lg">{t.intro}</p>

            <dl className="mt-12 border-b border-white/[0.08]" data-testid="contact-details">
              <Detail icon={MapPin} label={t.location}>{SITE.location[lang]}</Detail>
              <Detail icon={Phone} label={t.phone}>
                <a href={`tel:${SITE.phoneTel}`} className="transition-colors hover:text-lxv-gold focus-visible:text-lxv-gold" data-testid="contact-phone-link">{SITE.phoneDisplay}</a>
              </Detail>
              <Detail icon={Mail} label={t.email}>
                <a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-lxv-gold focus-visible:text-lxv-gold" data-testid="contact-email-link">{SITE.email}</a>
              </Detail>
            </dl>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="mb-6 flex items-end justify-between gap-6">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">{t.formTitle}</h2>
                <p className="mt-2 text-xs text-lxv-muted">{t.formLead}</p>
              </div>
            </div>
            <Suspense fallback={<div className="surface h-[620px] animate-pulse" />}><ContactForm lang={lang} /></Suspense>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
