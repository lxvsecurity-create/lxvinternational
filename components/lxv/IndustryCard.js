import Reveal from './Reveal'
import { ui } from '@/lib/i18n'

const IndustryCard = ({ industry, lang = 'de', index = 0 }) => (
  <Reveal delay={(index % 3) * 80} className="h-full">
    <div className="card-hover surface group flex h-full flex-col justify-between p-7 lg:p-8" data-testid={`industry-card-${index}`}>
      <div>
        <span className="text-[11px] tracking-[0.3em] text-lxv-gold/80">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="mt-5 text-lg font-semibold uppercase tracking-[0.02em] text-lxv-text">{industry.t}</h3>
        <p className="mt-4 text-sm leading-relaxed text-lxv-muted">{industry.d}</p>
      </div>
      <p className="mt-8 text-[10px] uppercase tracking-[0.24em] text-lxv-muted/70 transition-colors group-hover:text-lxv-champagne">{ui(lang).targetEnv}</p>
    </div>
  </Reveal>
)

export default IndustryCard
