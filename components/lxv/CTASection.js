import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

const CTASection = ({
  title = ['Sicherheit beginnt', 'mit einem klaren Plan.'],
  body = 'Sprechen Sie mit uns über Ihre Anforderungen. LXV entwickelt Sicherheitslösungen passend zu Risiko, Umgebung und operativem Bedarf.',
  primary = { href: '/kontakt', label: 'Sicherheitsberatung anfragen' },
  secondary = { href: '/kontakt?anliegen=rueckruf', label: 'Rückruf anfordern' },
  image,
}) => (
  <section className="relative overflow-hidden border-t border-white/[0.06] bg-lxv-900" aria-labelledby="cta-title">
    {image && (
      <div className="absolute inset-0">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-lxv-900 via-lxv-900/80 to-lxv-900" />
      </div>
    )}
    <div className="relative mx-auto max-w-[1400px] px-6 py-28 lg:px-10 lg:py-36">
      <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="eyebrow">Kontakt</p>
          <h2 id="cta-title" className="h-display mt-6 text-4xl md:text-6xl lg:text-7xl">
            {title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
        </div>
        <div className="lg:col-span-4">
          <p className="text-base leading-relaxed text-lxv-muted md:text-lg">{body}</p>
          <div className="mt-8 flex flex-col gap-4">
            <Link href={primary.href} className="btn-gold" data-testid="cta-primary">{primary.label} <ArrowRight className="h-4 w-4" /></Link>
            {secondary && <Link href={secondary.href} className="btn-outline" data-testid="cta-secondary">{secondary.label}</Link>}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
)

export default CTASection
