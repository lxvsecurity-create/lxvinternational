import Image from 'next/image'
import Reveal from './Reveal'

const PageHeader = ({ eyebrow, title, lead, image, imageAlt = '', compact = false }) => (
  <section className={`relative overflow-hidden bg-lxv-black ${compact ? 'pt-36 pb-16 lg:pt-44 lg:pb-20' : 'pt-40 pb-20 lg:pt-52 lg:pb-28'}`} aria-labelledby="page-title">
    {image && (
      <div className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-lxv-black via-lxv-black/80 to-lxv-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-lxv-black via-transparent to-lxv-black/60" />
      </div>
    )}
    <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
      <Reveal className="max-w-4xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 id="page-title" className="h-display mt-7 text-5xl md:text-6xl lg:text-[5.5rem]">
          {Array.isArray(title) ? title.map((l, i) => <span key={i} className="block">{l}</span>) : title}
        </h1>
        <div className="mt-8 h-px w-20 bg-lxv-gold reveal-line is-visible" />
        {lead && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-lxv-muted md:text-xl">{lead}</p>}
      </Reveal>
    </div>
  </section>
)

export default PageHeader
