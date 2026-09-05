import Reveal from './Reveal'

const SectionHeader = ({ eyebrow, title, lead, align = 'left', className = '', light = false }) => (
  <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
    {eyebrow && <p className={`eyebrow ${align === 'center' ? 'justify-center' : ''}`}>{eyebrow}</p>}
    <h2 className={`h-display mt-6 text-4xl md:text-5xl lg:text-[3.25rem] break-words ${light ? 'text-lxv-text' : ''}`}>
      {Array.isArray(title) ? title.map((line, i) => <span key={i} className="block">{line}</span>) : title}
    </h2>
    {lead && <p className="mt-7 text-base leading-relaxed text-lxv-muted md:text-lg">{lead}</p>}
  </Reveal>
)

export default SectionHeader
