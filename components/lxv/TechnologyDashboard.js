import { MapPin, Radio, ShieldCheck, FileText, Users, Activity, Clock } from 'lucide-react'

const kpis = [
  { label: 'Aktive Einsätze', value: '—', icon: Activity },
  { label: 'Mitarbeitende im Dienst', value: '—', icon: Users },
  { label: 'Rundgänge heute', value: '—', icon: ShieldCheck },
  { label: 'Offene Meldungen', value: '—', icon: FileText },
]

const feed = [
  { t: '08:00', s: 'Rundgang Standort A – Kontrollpunkt 1 bestätigt', type: 'ok' },
  { t: '08:20', s: 'Dienstbeginn Team Objektschutz – Briefing abgeschlossen', type: 'ok' },
  { t: '09:45', s: 'Meldung: Zugangstür Nebeneingang offen – geprüft, geschlossen', type: 'warn' },
  { t: '11:10', s: 'Rundgang Standort B – Kontrollpunkt 4 bestätigt', type: 'ok' },
  { t: '13:30', s: 'Bericht an Auftraggeber übermittelt', type: 'info' },
]

const dot = { ok: 'bg-lxv-gold', warn: 'bg-lxv-champagne', info: 'bg-lxv-muted' }

const TechnologyDashboard = ({ className = '' }) => (
  <div className={`surface relative overflow-hidden ${className}`} aria-label="Konzeptdarstellung der LXV Security Operations Plattform (im Aufbau)" role="img">
    {/* Top bar */}
    <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-semibold tracking-[0.28em]">LXV</span>
        <span className="hidden text-[9px] uppercase tracking-[0.24em] text-lxv-muted sm:block">Security Operations Platform</span>
      </div>
      <span className="flex items-center gap-2 border border-lxv-gold/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-lxv-gold">
        <span className="h-1.5 w-1.5 rounded-full bg-lxv-gold animate-pulse-soft" /> Konzept · im Aufbau
      </span>
    </div>

    <div className="grid grid-cols-12">
      {/* Sidebar */}
      <aside className="hidden border-r border-white/[0.06] p-4 md:col-span-3 md:block lg:col-span-2">
        <ul className="space-y-1 text-[11px] text-lxv-muted">
          {['Übersicht', 'Einsätze', 'Mitarbeitende', 'Standorte', 'Rundgänge', 'Vorfälle', 'Berichte', 'Qualität'].map((m, i) => (
            <li key={m} className={`flex items-center gap-2 px-3 py-2 ${i === 0 ? 'border-l border-lxv-gold bg-white/[0.03] text-lxv-text' : ''}`}>
              <span className="h-1 w-1 rounded-full bg-current opacity-60" />{m}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main */}
      <div className="col-span-12 p-4 md:col-span-9 lg:col-span-10 lg:p-5">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="border border-white/[0.06] bg-lxv-800 p-4">
              <div className="flex items-center justify-between text-lxv-muted">
                <span className="text-[9.5px] uppercase tracking-[0.18em]">{k.label}</span>
                <k.icon className="h-3.5 w-3.5" />
              </div>
              <p className="mt-3 text-2xl font-semibold text-lxv-text">{k.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-5">
          {/* Map */}
          <div className="relative col-span-3 min-h-[220px] overflow-hidden border border-white/[0.06] bg-lxv-800 grid-lines">
            <div className="absolute left-4 top-4 flex items-center gap-2 text-[9.5px] uppercase tracking-[0.18em] text-lxv-muted"><MapPin className="h-3.5 w-3.5" /> Standortübersicht (Konzept)</div>
            {[[22, 38], [46, 56], [64, 30], [78, 66], [35, 72]].map(([x, y], i) => (
              <span key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
                <span className="absolute -inset-3 rounded-full border border-lxv-gold/20" />
                <span className={`block h-2 w-2 rounded-full ${i === 3 ? 'bg-lxv-champagne' : 'bg-lxv-gold'}`} />
              </span>
            ))}
            <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
              <polyline points="22%,38% 46%,56% 64%,30% 78%,66%" fill="none" stroke="rgba(212,175,55,0.25)" strokeWidth="1" strokeDasharray="3 5" />
            </svg>
            <div className="absolute bottom-4 left-4 flex gap-4 text-[9px] uppercase tracking-[0.18em] text-lxv-muted">
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-lxv-gold" /> Regulär</span>
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-lxv-champagne" /> Prüfung</span>
            </div>
          </div>
          {/* Feed */}
          <div className="col-span-3 border border-white/[0.06] bg-lxv-800 p-4 lg:col-span-2">
            <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.18em] text-lxv-muted"><span className="flex items-center gap-2"><Radio className="h-3.5 w-3.5" /> Aktivitäten</span><Clock className="h-3.5 w-3.5" /></div>
            <ul className="mt-4 space-y-3">
              {feed.map((f, i) => (
                <li key={i} className="flex gap-3 text-[11px] leading-snug">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot[f.type]}`} />
                  <span className="shrink-0 tabular-nums text-lxv-muted">{f.t}</span>
                  <span className="text-lxv-text/85">{f.s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/[0.06] pt-3 text-[9px] uppercase tracking-[0.18em] text-lxv-muted/70">Beispielhafte Darstellung – keine Live-Daten</p>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default TechnologyDashboard
