'use client'
import { useMemo, useState } from 'react'
const places = [
  { name: 'Zürich', lat: 47.38, lon: 8.54, dx: 12, dy: -10 },
  { name: 'Genf', lat: 46.2, lon: 6.14, dx: -42, dy: 18 },
  { name: 'London', lat: 51.51, lon: -0.13, dx: -58, dy: -12 },
  { name: 'Paris', lat: 48.86, lon: 2.35, dx: -44, dy: 22 },
  { name: 'Frankfurt', lat: 50.11, lon: 8.68, dx: 12, dy: -22 },
  { name: 'Wien', lat: 48.21, lon: 16.37, dx: 12, dy: 16 },
  { name: 'Madrid', lat: 40.42, lon: -3.7, dx: -50, dy: 18 },
  { name: 'Istanbul', lat: 41.01, lon: 28.98, dx: 12, dy: -10 },
  { name: 'New York', lat: 40.71, lon: -74.01, dx: 12, dy: -10 },
  { name: 'Miami', lat: 25.76, lon: -80.19, dx: 12, dy: 16 },
  { name: 'Los Angeles', lat: 34.05, lon: -118.24, dx: 12, dy: -10 },
  { name: 'Toronto', lat: 43.65, lon: -79.38, dx: -58, dy: -14 },
  { name: 'São Paulo', lat: -23.55, lon: -46.63, dx: 12, dy: -10 },
  { name: 'Johannesburg', lat: -26.2, lon: 28.05, dx: 12, dy: 18 },
  { name: 'Dubai', lat: 25.2, lon: 55.27, dx: 12, dy: -10 },
  { name: 'Doha', lat: 25.29, lon: 51.53, dx: -44, dy: 20 },
  { name: 'Singapore', lat: 1.35, lon: 103.82, dx: 12, dy: 18 },
  { name: 'Hong Kong', lat: 22.32, lon: 114.17, dx: 12, dy: -12 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69, dx: -48, dy: -12 },
  { name: 'Sydney', lat: -33.87, lon: 151.21, dx: -58, dy: 20 },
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
  de: { eyebrow: 'LXV GLOBAL NETWORK', title: 'Global verbunden. Von der Schweiz aus geführt.', body: 'Ziel eingeben, Route anzeigen: schwarzer Raum, weisse globale Reichweite und freie goldene Verbindungen.', from: 'Von', to: 'Nach', outbound: 'Datum Hin', back: 'Datum Rück', show: 'Route anzeigen', swap: 'Von und Nach tauschen', route: 'Ihre Route', nights: 'Nächte', distance: 'Distanz ca.', flight: 'Flugzeit ca.', hours: 'Std.', same: 'Bitte zwei verschiedene Ziele wählen.', dateError: 'Das Rückdatum muss nach dem Hindatum liegen.', chooseDate: 'Datum wählen', note: 'Konzeptdarstellung – keine Buchung, keine Live-Daten', gold: 'Gold · Verbindung', white: 'Weiss · Global', google: 'Google Maps · Chauffeur-Route öffnen', auto: 'Chauffeur / Auto', boat: 'Boot', heli: 'Hubschrauber', plane: 'Flugzeug', mode: 'Verkehrsmittel', name: 'Name', street: 'Strasse / Adresse', details: 'Details', zoom: 'Zoom', reset: 'Reset', aria: 'Schwarz-goldene Weltkarte in voller Website-Breite mit weissen Kontinenten und goldener Route' },
  en: { eyebrow: 'LXV GLOBAL NETWORK', title: 'Globally connected. Led from Switzerland.', body: 'Enter a destination, show the route: black space, white global reach and free golden connections.', from: 'From', to: 'To', outbound: 'Outbound date', back: 'Return date', show: 'Show route', swap: 'Swap from and to', route: 'Your route', nights: 'nights', distance: 'Distance approx.', flight: 'Flight time approx.', hours: 'hrs', same: 'Please choose two different destinations.', dateError: 'The return date must be after the outbound date.', chooseDate: 'Choose date', note: 'Concept view – no booking, no live data', gold: 'Gold · Connection', white: 'White · Global', google: 'Open Google Maps chauffeur route', auto: 'Chauffeur / Car', boat: 'Boat', heli: 'Helicopter', plane: 'Aircraft', mode: 'Transport', name: 'Name', street: 'Street / Address', details: 'Details', zoom: 'Zoom', reset: 'Reset', aria: 'Black and gold full-width world map with white continents and a golden route' },
}
const xy = (p) => ({ x: ((p.lon + 180) / 360) * 1000, y: ((90 - p.lat) / 180) * 520 })
const arc = (a, b) => { const A = xy(a); const B = xy(b); const lift = Math.min(150, 55 + Math.abs(B.x - A.x) / 7); return `M${A.x} ${A.y} Q${(A.x + B.x) / 2} ${Math.min(A.y, B.y) - lift} ${B.x} ${B.y}` }
const km = (a, b) => { const r = (d) => (d * Math.PI) / 180; const dLat = r(b.lat - a.lat); const dLon = r(b.lon - a.lon); const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLon / 2) ** 2; return Math.round(12742 * Math.asin(Math.sqrt(h))) }
const field = 'w-full border border-white/25 bg-white/5 px-4 py-3 text-base text-white outline-none [color-scheme:dark] focus:border-[#d4af37]'
const label = 'mb-2 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8c766]'
export default function GlobalTechnologyMap({ lang = 'de' }) {
  const t = T[lang] || T.de
  const [fromName, setFromName] = useState('Zürich')
  const [toName, setToName] = useState('Dubai')
  const [outbound, setOutbound] = useState('')
  const [back, setBack] = useState('')
  const [route, setRoute] = useState({ fromName: 'Zürich', toName: 'Dubai', outbound: '', back: '', mode: 'plane', personName: '', street: '', details: '' })
  const [error, setError] = useState(''); const [mode, setMode] = useState('plane'); const [zoom, setZoom] = useState(1); const [personName, setPersonName] = useState(''); const [street, setStreet] = useState(''); const [details, setDetails] = useState('')
  const from = places.find((p) => p.name === route.fromName) || places[0]
  const to = places.find((p) => p.name === route.toName) || places[14]
  const distance = useMemo(() => km(from, to), [from, to])
  const modeIcon = { auto: '🚗', boat: '⛵', heli: '🚁', plane: '✈' }[route.mode || 'plane']; const nights = route.outbound && route.back ? Math.round((new Date(route.back) - new Date(route.outbound)) / 86400000) : null
  const fmt = (value) => value ? new Date(`${value}T12:00:00`).toLocaleDateString(lang === 'de' ? 'de-CH' : 'en-GB', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }) : t.chooseDate
  const submit = (event) => { event.preventDefault(); if (fromName === toName) { setError(t.same); return } if (outbound && back && back <= outbound) { setError(t.dateError); return } setError(''); setRoute({ fromName, toName, outbound, back, mode, personName, street, details }) }
  const swap = () => { setFromName(toName); setToName(fromName) }
  return (
    <section className="relative left-1/2 w-[100vw] max-w-[100vw] -translate-x-1/2 overflow-hidden border-y border-[#d4af37]/35 bg-black text-white shadow-[0_0_90px_rgba(212,175,55,0.14)]">
      <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-end justify-between gap-5 px-6 py-7 md:px-10 xl:px-16">
        <div className="max-w-3xl"><p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#d4af37]">{t.eyebrow}</p><h3 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">{t.title}</h3><p className="mt-3 text-sm leading-6 text-white/65 md:text-base">{t.body}</p></div>
        <div className="space-y-2 text-[10px] uppercase tracking-[0.24em]"><p className="flex items-center gap-3 text-[#e8c766]"><span className="h-px w-9 bg-[#d4af37]" />{t.gold}</p><p className="flex items-center gap-3 text-white"><span className="h-2 w-2 rounded-full bg-white" />{t.white}</p><p className="pt-2 normal-case tracking-normal text-white/40">{t.note}</p></div>
      </div>
      <form onSubmit={submit} className="mx-auto grid w-full max-w-[1600px] gap-4 px-6 pb-7 md:grid-cols-[1fr_auto_1fr_1fr_1fr_auto] md:items-end md:px-10 xl:px-16">
        <div><label htmlFor="lxv-map-from" className={label}>{t.from}</label><select id="lxv-map-from" value={fromName} onChange={(e) => setFromName(e.target.value)} className={field}>{places.map((p) => <option key={p.name} value={p.name} className="bg-black text-white">{p.name}</option>)}</select></div>
        <button type="button" onClick={swap} aria-label={t.swap} title={t.swap} className="h-[50px] border border-[#d4af37]/50 px-4 text-xl text-[#e8c766] hover:bg-[#d4af37] hover:text-black">⇄</button>
        <div><label htmlFor="lxv-map-to" className={label}>{t.to}</label><select id="lxv-map-to" value={toName} onChange={(e) => setToName(e.target.value)} className={field}>{places.map((p) => <option key={p.name} value={p.name} className="bg-black text-white">{p.name}</option>)}</select></div>
        <div><label htmlFor="lxv-map-outbound" className={label}>{t.outbound}</label><input id="lxv-map-outbound" type="date" value={outbound} onChange={(e) => setOutbound(e.target.value)} className={field} /></div>
        <div><label htmlFor="lxv-map-return" className={label}>{t.back}</label><input id="lxv-map-return" type="date" value={back} min={outbound || undefined} onChange={(e) => setBack(e.target.value)} className={field} /></div>
        <button type="submit" className="h-[50px] bg-[#d4af37] px-7 text-sm font-bold uppercase tracking-[0.18em] text-black hover:bg-white">{t.show}</button>
        <div className="grid gap-4 md:col-span-6 md:grid-cols-3"><div><label htmlFor="lxv-map-name" className={label}>{t.name}</label><input id="lxv-map-name" value={personName} onChange={(e) => setPersonName(e.target.value)} placeholder="Luis" className={field} /></div><div><label htmlFor="lxv-map-street" className={label}>{t.street}</label><input id="lxv-map-street" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Bahnhofstrasse 1" className={field} /></div><div><label htmlFor="lxv-map-details" className={label}>{t.details}</label><input id="lxv-map-details" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Terminal / Treffpunkt" className={field} /></div></div><div className="flex flex-wrap items-center gap-2 md:col-span-6">{[['plane','✈',t.plane],['auto','🚗',t.auto],['boat','⛵',t.boat],['heli','🚁',t.heli]].map(([value,icon,text]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => { setMode(value); setRoute((r) => ({ ...r, mode: value })) }} className={mode === value ? 'border border-[#d4af37] bg-[#d4af37] px-4 py-2 text-sm font-bold text-black' : 'border border-white/25 bg-white/5 px-4 py-2 text-sm text-white hover:border-[#d4af37]'}>{icon} {text}</button>)}<span className="ml-3 text-[10px] uppercase tracking-[0.28em] text-[#e8c766]">{t.zoom} {Math.round(zoom * 100)}%</span><button type="button" aria-label="Zoom +" onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))} className="border border-[#d4af37]/60 px-4 py-2 text-white hover:bg-[#d4af37] hover:text-black">+</button><button type="button" aria-label="Zoom −" onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))} className="border border-[#d4af37]/60 px-4 py-2 text-white hover:bg-[#d4af37] hover:text-black">−</button><button type="button" onClick={() => setZoom(1)} className="border border-white/25 px-4 py-2 text-sm text-white hover:border-[#d4af37]">{t.reset}</button></div>{error ? <p role="alert" className="text-sm text-[#f3d67b] md:col-span-6">{error}</p> : null}
      </form>
      <div className="border-y border-white/10 bg-white/[0.03]"><div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-x-8 gap-y-2 px-6 py-4 md:px-10 xl:px-16"><p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d4af37]">{t.route}</p><p className="text-xl font-semibold text-white md:text-2xl">{from.name} <span className="text-[#d4af37]">→</span> {to.name}</p><p className="text-sm text-white/70">{t.outbound}: <span className="text-white">{fmt(route.outbound)}</span></p><p className="text-sm text-white/70">{t.back}: <span className="text-white">{fmt(route.back)}</span></p>{nights !== null ? <p className="text-sm text-white/70">{nights} {t.nights}</p> : null}<p className="text-sm text-white/70">{t.distance} <span className="text-white">{distance.toLocaleString(lang === 'de' ? 'de-CH' : 'en-GB')} km</span></p><p className="text-sm text-white/70">{t.flight} <span className="text-white">{(distance / 800).toFixed(1)} {t.hours}</span></p><p className="text-sm text-white/70">{t.mode}: <span className="text-white">{modeIcon} {t[route.mode || 'plane']}</span></p>{route.personName ? <p className="text-sm text-white/70">{t.name}: <span className="text-white">{route.personName}</span></p> : null}{route.street ? <p className="text-sm text-white/70">{t.street}: <span className="text-white">{route.street}, {to.name}</span></p> : null}{route.details ? <p className="text-sm text-white/70">{t.details}: <span className="text-white">{route.details}</span></p> : null}<a href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from.name)}&destination=${encodeURIComponent(route.street ? `${route.street}, ${to.name}` : to.name)}&travelmode=driving`} target="_blank" rel="noreferrer" className="border border-[#d4af37] bg-[#d4af37] px-5 py-2.5 text-sm font-bold text-black hover:bg-white">{t.google} ↗</a></div></div>
      <svg viewBox="0 0 1000 520" role="img" aria-label={t.aria} className="block h-auto w-full bg-black">
        <defs><pattern id="lxv-white-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.1" fill="#ffffff" opacity="0.72" /></pattern><radialGradient id="lxv-gold-glow" cx="52%" cy="24%" r="60%"><stop offset="0%" stopColor="#d4af37" stopOpacity="0.22" /><stop offset="55%" stopColor="#d4af37" stopOpacity="0.05" /><stop offset="100%" stopColor="#000000" stopOpacity="0" /></radialGradient></defs><g transform={`translate(${500 - 500 * zoom} ${260 - 260 * zoom}) scale(${zoom})`}>
        <rect width="1000" height="520" fill="#000000" /><rect width="1000" height="520" fill="url(#lxv-gold-glow)" />
        {continents.map((d) => (<g key={d}><path d={d} fill="#ffffff" opacity="0.07" stroke="#ffffff" strokeOpacity="0.38" strokeWidth="1.2" /><path d={d} fill="url(#lxv-white-dots)" opacity="0.62" /></g>))}
        {places.filter((p) => p.name !== from.name && p.name !== to.name).map((p) => <path key={p.name} d={arc(from, p)} fill="none" stroke="#d4af37" strokeWidth="0.8" strokeDasharray="3 8" opacity="0.22" />)}
        <path d={arc(from, to)} fill="none" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" opacity="0.28" />
        <path d={arc(from, to)} fill="none" stroke="#f3d67b" strokeWidth="2.2" strokeDasharray="7 6" strokeLinecap="round" />
        <circle r="5" fill="#ffffff" stroke="#d4af37" strokeWidth="2"><animateMotion dur="7s" repeatCount="indefinite" path={arc(from, to)} /></circle><text fontSize="28" fill="#f3d67b" textAnchor="middle" dominantBaseline="middle">{modeIcon}<animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path={arc(from, to)} /></text>
        {places.map((p) => { const point = xy(p); const active = p.name === from.name || p.name === to.name; return (<g key={p.name}><circle cx={point.x} cy={point.y} r={active ? 17 : 8} fill="none" stroke="#d4af37" strokeOpacity={active ? 0.75 : 0.3} /><circle cx={point.x} cy={point.y} r={active ? 6 : 3} fill="#d4af37" stroke="#ffffff" strokeWidth="1.3" /><text x={point.x + p.dx} y={point.y + p.dy} fill="#ffffff" fontSize={active ? 16 : 12} fontWeight={active ? '700' : '500'} opacity={active ? 1 : 0.72}>{p.name}</text></g>) })}
      </g></svg>
    </section>
  )
}
