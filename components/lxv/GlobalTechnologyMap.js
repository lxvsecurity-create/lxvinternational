const hubs = [
  { name: 'Zürich', x: 523, y: 124, main: true },
  { name: 'London', x: 500, y: 111 },
  { name: 'New York', x: 294, y: 142 },
  { name: 'Los Angeles', x: 172, y: 162 },
  { name: 'São Paulo', x: 371, y: 328 },
  { name: 'Johannesburg', x: 578, y: 335 },
  { name: 'Dubai', x: 653, y: 188 },
  { name: 'Singapore', x: 789, y: 256 },
  { name: 'Tokyo', x: 888, y: 157 },
  { name: 'Sydney', x: 919, y: 358 },
]
const continents = [
  'M60 120 L150 70 L260 55 L340 80 L360 130 L320 175 L270 190 L240 232 L205 218 L175 182 L120 176 L80 155 Z',
  'M285 255 L340 245 L388 286 L376 362 L336 432 L311 446 L296 370 L275 300 Z',
  'M452 108 L500 74 L556 80 L578 116 L546 150 L506 146 L482 168 L454 140 Z',
  'M465 192 L546 176 L602 216 L591 302 L546 376 L505 386 L475 311 L454 241 Z',
  'M560 82 L702 54 L852 70 L922 121 L881 176 L811 186 L791 242 L741 276 L706 221 L651 211 L611 166 L564 141 Z',
  'M810 331 L896 316 L941 351 L916 401 L836 406 L800 371 Z',
]
const T = {
  de: { eyebrow: 'LXV GLOBAL NETWORK', title: 'Global verbunden. Von der Schweiz aus geführt.', body: 'Die Map zeigt die LXV-Logik wie in der Demo App: schwarzer Raum, weisse globale Reichweite und freie goldene Verbindungen zwischen den Knotenpunkten.', gold: 'Gold · Verbindung', white: 'Weiss · Global', note: 'Konzeptdarstellung – keine Live-Daten', aria: 'Schwarz-goldene Weltkarte mit weissen Kontinenten und goldenen Verbindungen ab Zürich' },
  en: { eyebrow: 'LXV GLOBAL NETWORK', title: 'Globally connected. Led from Switzerland.', body: 'The map shows the LXV logic as in the demo app: black space, white global reach and free golden connections between the nodes.', gold: 'Gold · Connection', white: 'White · Global', note: 'Concept view – no live data', aria: 'Black and gold world map with white continents and golden connections from Zurich' },
}
const arc = (hub) => `M523 124 Q${(523 + hub.x) / 2} ${Math.min(124, hub.y) - 72} ${hub.x} ${hub.y}`
export default function GlobalTechnologyMap({ lang = 'de' }) {
  const t = T[lang] || T.de
  return (
    <div className="overflow-hidden border border-[#d4af37]/30 bg-black text-white shadow-[0_0_80px_rgba(212,175,55,0.12)]">
      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-white/10 px-6 py-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#d4af37]">{t.eyebrow}</p>
          <h3 className="mt-3 text-2xl font-semibold leading-tight md:text-4xl">{t.title}</h3>
          <p className="mt-3 text-sm leading-6 text-white/65 md:text-base">{t.body}</p>
        </div>
        <div className="space-y-2 text-[10px] uppercase tracking-[0.24em]">
          <p className="flex items-center gap-3 text-[#e8c766]"><span className="h-px w-9 bg-[#d4af37]" />{t.gold}</p>
          <p className="flex items-center gap-3 text-white"><span className="h-2 w-2 rounded-full bg-white" />{t.white}</p>
          <p className="pt-2 normal-case tracking-normal text-white/40">{t.note}</p>
        </div>
      </div>
      <svg viewBox="0 0 1000 520" role="img" aria-label={t.aria} className="block h-auto w-full bg-black">
        <defs>
          <pattern id="lxv-white-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.1" fill="#ffffff" opacity="0.72" /></pattern>
          <radialGradient id="lxv-gold-glow" cx="52%" cy="24%" r="55%"><stop offset="0%" stopColor="#d4af37" stopOpacity="0.22" /><stop offset="55%" stopColor="#d4af37" stopOpacity="0.05" /><stop offset="100%" stopColor="#000000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="1000" height="520" fill="#000000" /><rect width="1000" height="520" fill="url(#lxv-gold-glow)" />
        {continents.map((d) => (<g key={d}><path d={d} fill="#ffffff" opacity="0.07" stroke="#ffffff" strokeOpacity="0.38" strokeWidth="1.2" /><path d={d} fill="url(#lxv-white-dots)" opacity="0.62" /></g>))}
        {hubs.slice(1).map((hub, i) => (<g key={hub.name}><path d={arc(hub)} fill="none" stroke="#d4af37" strokeWidth="1.7" strokeDasharray="5 7" opacity="0.9" /><circle r="3.4" fill="#f3d67b"><animateMotion dur={`${5 + i}s`} repeatCount="indefinite" path={arc(hub)} /></circle></g>))}
        {hubs.map((hub) => (<g key={hub.name}><circle cx={hub.x} cy={hub.y} r={hub.main ? 18 : 11} fill="none" stroke="#d4af37" strokeOpacity="0.45" /><circle cx={hub.x} cy={hub.y} r={hub.main ? 6 : 4} fill="#d4af37" stroke="#ffffff" strokeWidth="1.4" /><text x={hub.x + 10} y={hub.y - 9} fill="#ffffff" fontSize="13" fontWeight={hub.main ? '700' : '500'}>{hub.name}</text></g>))}
      </svg>
    </div>
  )
}
