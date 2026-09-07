import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { href } from '@/lib/i18n'
import Reveal from './Reveal'

const ServiceCard = ({ service, lang = 'de', index = 0, compact = false }) => (
  <Reveal delay={(index % 3) * 90}>
    <Link href={href(lang, 'service', service.slug)} className="group card-hover surface flex h-full flex-col focus-visible:border-lxv-gold" data-testid={`service-card-${service.slug}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={service.image} alt={service.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover opacity-70 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-lxv-900 via-lxv-900/30 to-transparent" />
        <span className="absolute left-6 top-6 text-[11px] font-medium tracking-[0.3em] text-lxv-gold">{service.n}</span>
      </div>
      <div className="flex flex-1 flex-col p-7 lg:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold uppercase tracking-[0.02em] text-lxv-text lg:text-[1.35rem]">{service.title}</h3>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-lxv-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lxv-gold" aria-hidden="true" />
        </div>
        {!compact && <p className="mt-4 text-sm leading-relaxed text-lxv-muted">{service.short}</p>}
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
          {service.items.map((it) => (
            <li key={it} className="text-[11px] uppercase tracking-[0.16em] text-lxv-muted/90 before:mr-2 before:text-lxv-gold/70 before:content-['·'] first:before:content-none">{it}</li>
          ))}
        </ul>
      </div>
    </Link>
  </Reveal>
)

export default ServiceCard
