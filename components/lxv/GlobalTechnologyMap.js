'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
const places = [
  ['Zürich', 47.3769, 8.5417], ['Genf', 46.2044, 6.1432], ['London', 51.5074, -0.1278], ['Paris', 48.8566, 2.3522], ['Frankfurt', 50.1109, 8.6821], ['Wien', 48.2082, 16.3738], ['Madrid', 40.4168, -3.7038], ['Istanbul', 41.0082, 28.9784], ['New York', 40.7128, -74.006], ['Miami', 25.7617, -80.1918], ['Los Angeles', 34.0522, -118.2437], ['Toronto', 43.6532, -79.3832], ['São Paulo', -23.5505, -46.6333], ['Johannesburg', -26.2041, 28.0473], ['Dubai', 25.2048, 55.2708], ['Doha', 25.2854, 51.531], ['Singapore', 1.3521, 103.8198], ['Hong Kong', 22.3193, 114.1694], ['Tokyo', 35.6762, 139.6503], ['Sydney', -33.8688, 151.2093],
].map(([name, lat, lon]) => ({ name, lat, lon }))
const icons = { plane: '✈', auto: '🚗', boat: '⛵', heli: '🚁' }
const T = {
  de: { eyebrow: 'LXV NAVIGATION · DETAILKARTE 3D', title: 'Echte Karte. Schwarz. Gold. Gelb Neon.', body: 'Strassen, Hausnummern, Namen und Orte in echter Detailkarte. Zoomen bis zur Adresse, in 3D neigen, Route A nach B anzeigen – Flug, Chauffeur/Auto, Boot oder Hubschrauber.', from: 'Von', to: 'Nach', ph: 'Adresse, Strasse + Hausnummer oder Stadt', outbound: 'Datum Hin', back: 'Datum Rück', show: 'Route anzeigen', searching: 'Adresse wird gesucht …', swap: 'Von und Nach tauschen', name: 'Name', street: 'Strasse / Adresse Ziel', details: 'Details', route: 'Ihre Route', nights: 'Nächte', distance: 'Distanz ca.', duration: 'Dauer ca.', hours: 'Std.', google: 'Google Maps · Chauffeur-Route öffnen', detail: 'Strassen-Detail Ziel', fit: 'Route einpassen', clickHint: 'Tipp: Auf die Karte klicken setzt das Ziel. Mausrad / Pinch zoomt bis Hausnummern, rechte Maustaste dreht und neigt in 3D.', loading: 'Detailkarte wird geladen …', notFound: 'Adresse nicht gefunden. Bitte Strasse, Hausnummer und Stadt genauer eingeben.', same: 'Bitte zwei verschiedene Ziele wählen.', dateError: 'Das Rückdatum muss nach dem Hindatum liegen.', chooseDate: 'Datum wählen', note: 'Echte Kartendaten © OpenStreetMap-Mitwirkende © CARTO · Konzept, keine Buchung', plane: 'Flugzeug', auto: 'Chauffeur / Auto', boat: 'Boot', heli: 'Hubschrauber', mode: 'Verkehrsmittel' },
  en: { eyebrow: 'LXV NAVIGATION · 3D DETAIL MAP', title: 'Real map. Black. Gold. Yellow neon.', body: 'Streets, house numbers, names and places on a real detail map. Zoom to the address, tilt in 3D, show route A to B – aircraft, chauffeur/car, boat or helicopter.', from: 'From', to: 'To', ph: 'Address, street + house number or city', outbound: 'Outbound date', back: 'Return date', show: 'Show route', searching: 'Searching address …', swap: 'Swap from and to', name: 'Name', street: 'Destination street / address', details: 'Details', route: 'Your route', nights: 'nights', distance: 'Distance approx.', duration: 'Duration approx.', hours: 'hrs', google: 'Open Google Maps chauffeur route', detail: 'Street detail destination', fit: 'Fit route', clickHint: 'Tip: Click the map to set the destination. Mouse wheel / pinch zooms to house numbers, right mouse button rotates and tilts in 3D.', loading: 'Loading detail map …', notFound: 'Address not found. Please enter street, house number and city more precisely.', same: 'Please choose two different destinations.', dateError: 'The return date must be after the outbound date.', chooseDate: 'Choose date', note: 'Real map data © OpenStreetMap contributors © CARTO · Concept, no booking', plane: 'Aircraft', auto: 'Chauffeur / Car', boat: 'Boat', heli: 'Helicopter', mode: 'Transport' },
}
const field = 'w-full border border-[#d4af37]/35 bg-white/[0.04] px-4 py-3 text-base text-white outline-none [color-scheme:dark] placeholder:text-white/35 focus:border-[#ffe600] focus:shadow-[0_0_18px_rgba(255,230,0,0.25)]'
const label = 'mb-2 block text-[10px] font-bold uppercase tracking-[0.28em] text-[#ffe873]'
const km = (a, b) => { const r = (d) => (d * Math.PI) / 180; const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lon - a.lon) / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)) }
const arcPoints = (a, b) => Array.from({ length: 121 }, (_, i) => { const u = i / 120; const lift = Math.min(18, Math.abs(b.lon - a.lon) / 5 + 2); return [a.lon + (b.lon - a.lon) * u, a.lat + (b.lat - a.lat) * u + Math.sin(Math.PI * u) * lift] })
export default function GlobalTechnologyMap({ lang = 'de' }) {
  const t = T[lang] || T.de
  const [fromText, setFromText] = useState('Zürich')
  const [toText, setToText] = useState('Dubai')
  const [outbound, setOutbound] = useState('')
  const [back, setBack] = useState('')
  const [personName, setPersonName] = useState('')
  const [street, setStreet] = useState('')
  const [details, setDetails] = useState('')
  const [mode, setMode] = useState('plane')
  const [is3d, setIs3d] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [mapReady, setMapReady] = useState(false)
  const [route, setRoute] = useState({ from: places[0], to: places[14], outbound: '', back: '', mode: 'plane', personName: '', street: '', details: '' })
  const boxRef = useRef(null); const mapRef = useRef(null); const markersRef = useRef([]); const vehicleRef = useRef(null); const frameRef = useRef(null); const routeRef = useRef(route); routeRef.current = route
  const distance = useMemo(() => km(route.from, route.to), [route])
  const nights = route.outbound && route.back ? Math.round((new Date(route.back) - new Date(route.outbound)) / 86400000) : null
  const fmt = (value) => value ? new Date(`${value}T12:00:00`).toLocaleDateString(lang === 'de' ? 'de-CH' : 'en-GB', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }) : t.chooseDate
  const pin = (text, sub) => { const el = document.createElement('div'); el.className = 'lxv-pin'; el.innerHTML = `<b>${text}</b><span>${sub}</span>`; return el }
  const animate = (points, icon) => { cancelAnimationFrame(frameRef.current); if (!vehicleRef.current) return; vehicleRef.current.getElement().textContent = icon; const start = performance.now(); const step = (now) => { const u = ((now - start) / 9000) % 1; const point = points[Math.min(points.length - 1, Math.floor(u * points.length))]; vehicleRef.current?.setLngLat(point); frameRef.current = requestAnimationFrame(step) }; frameRef.current = requestAnimationFrame(step) }
  const draw = async (current) => {
    const map = mapRef.current; if (!map || !map.getSource('lxv-route')) return
    let points = arcPoints(current.from, current.to)
    if (current.mode === 'auto') { try { const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${current.from.lon},${current.from.lat};${current.to.lon},${current.to.lat}?overview=full&geometries=geojson`); const data = await res.json(); if (data.routes?.[0]?.geometry?.coordinates?.length > 1) points = data.routes[0].geometry.coordinates } catch {} }
    map.getSource('lxv-route').setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: points } })
    markersRef.current.forEach((m) => m.remove()); markersRef.current = []
    const ml = window.maplibregl
    markersRef.current.push(new ml.Marker({ element: pin('A', current.from.name), anchor: 'bottom' }).setLngLat([current.from.lon, current.from.lat]).addTo(map))
    markersRef.current.push(new ml.Marker({ element: pin('B', current.to.name), anchor: 'bottom' }).setLngLat([current.to.lon, current.to.lat]).addTo(map))
    if (!vehicleRef.current) { const el = document.createElement('div'); el.className = 'lxv-vehicle'; vehicleRef.current = new ml.Marker({ element: el }).setLngLat(points[0]).addTo(map) }
    animate(points, icons[current.mode] || '✈')
    const bounds = points.reduce((acc, p) => acc.extend(p), new ml.LngLatBounds(points[0], points[0]))
    map.fitBounds(bounds, { padding: { top: 90, bottom: 90, left: 70, right: 70 }, pitch: is3d ? 52 : 0, bearing: -14, duration: 1600, maxZoom: current.mode === 'auto' ? 13 : 7 })
  }
  useEffect(() => { if (mapReady) draw(route) }, [route, mapReady])
  useEffect(() => {
    let cancelled = false
    const load = async () => {
      if (!document.querySelector('link[data-lxv-maplibre]')) { const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'; link.dataset.lxvMaplibre = '1'; document.head.appendChild(link) }
      if (!window.maplibregl) await new Promise((resolve, reject) => { const script = document.createElement('script'); script.src = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js'; script.onload = resolve; script.onerror = reject; document.head.appendChild(script) })
      if (cancelled || !boxRef.current || mapRef.current) return
      const ml = window.maplibregl
      const map = new ml.Map({ container: boxRef.current, style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json', center: [18, 38], zoom: 3.4, pitch: 52, bearing: -14, maxPitch: 72, attributionControl: { compact: true } })
      mapRef.current = map
      map.addControl(new ml.NavigationControl({ visualizePitch: true, showCompass: true }), 'top-right')
      map.addControl(new ml.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true, showUserHeading: true }), 'top-right')
      map.addControl(new ml.FullscreenControl(), 'top-right')
      map.addControl(new ml.ScaleControl({ unit: 'metric' }), 'bottom-left')
      map.on('load', () => {
        try {
          for (const layer of map.getStyle().layers) {
            const id = layer.id.toLowerCase(); const set = (prop, value) => { try { map.setPaintProperty(layer.id, prop, value) } catch {} }
            if (layer.type === 'background') set('background-color', '#000000')
            if (id.includes('water')) { set('fill-color', '#010409'); set('line-color', '#0b2a3a') }
            if (id.includes('land') || id.includes('park') || id.includes('wood')) set('fill-color', '#050505')
            if (id.includes('building')) { set('fill-color', '#171106'); set('fill-outline-color', '#d4af37') }
            if (layer.type === 'line' && (id.includes('road') || id.includes('highway') || id.includes('bridge') || id.includes('tunnel') || id.includes('path'))) set('line-color', id.includes('motorway') || id.includes('trunk') ? '#ffe600' : id.includes('primary') ? '#f5c400' : '#9a7b24')
            if (layer.type === 'line' && id.includes('boundary')) set('line-color', '#d4af37')
            if (layer.type === 'symbol') { set('text-color', id.includes('housenumber') ? '#ffe600' : id.includes('road') ? '#ffe873' : id.includes('poi') ? '#f5d76e' : '#ffffff'); set('text-halo-color', '#000000'); set('text-halo-width', 1.4) }
          }
          const firstSymbol = map.getStyle().layers.find((l) => l.type === 'symbol')?.id
          const building = map.getStyle().layers.find((l) => l.id.toLowerCase().includes('building') && l.source)
          if (building && !map.getLayer('lxv-3d-buildings')) map.addLayer({ id: 'lxv-3d-buildings', type: 'fill-extrusion', source: building.source, 'source-layer': building['source-layer'] || 'building', minzoom: 14, paint: { 'fill-extrusion-color': '#1c1407', 'fill-extrusion-height': ['coalesce', ['get', 'render_height'], ['get', 'height'], 14], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], ['get', 'min_height'], 0], 'fill-extrusion-opacity': 0.94 } }, firstSymbol)
        } catch {}
        map.addSource('lxv-route', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } } })
        map.addLayer({ id: 'lxv-route-glow', type: 'line', source: 'lxv-route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffe600', 'line-width': 13, 'line-opacity': 0.28, 'line-blur': 7 } })
        map.addLayer({ id: 'lxv-route-core', type: 'line', source: 'lxv-route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffe600', 'line-width': 4.5, 'line-opacity': 0.98 } })
        map.addLayer({ id: 'lxv-route-dash', type: 'line', source: 'lxv-route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 1.6, 'line-dasharray': [1.2, 2.2], 'line-opacity': 0.95 } })
        setMapReady(true)
      })
      map.on('click', (event) => { const point = { name: `${event.lngLat.lat.toFixed(5)}, ${event.lngLat.lng.toFixed(5)}`, lat: event.lngLat.lat, lon: event.lngLat.lng }; setToText(point.name); setRoute((r) => ({ ...r, to: point })) })
    }
    load().catch(() => setError(t.loading))
    return () => { cancelled = true; cancelAnimationFrame(frameRef.current) }
  }, [])
  const geocode = async (query) => { const preset = places.find((p) => p.name.toLowerCase() === query.trim().toLowerCase()); if (preset) return preset; const res = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=${lang}&q=${encodeURIComponent(query)}`); const data = await res.json(); if (!data?.[0]) return null; return { name: query, lat: Number(data[0].lat), lon: Number(data[0].lon), display: data[0].display_name } }
  const submit = async (event) => { event.preventDefault(); if (outbound && back && back <= outbound) { setError(t.dateError); return } setBusy(true); setError(''); try { const from = await geocode(fromText); const to = await geocode(street ? `${street}, ${toText}` : toText); if (!from || !to) { setError(t.notFound); return } if (Math.abs(from.lat - to.lat) < 0.0001 && Math.abs(from.lon - to.lon) < 0.0001) { setError(t.same); return } setRoute({ from, to: { ...to, name: toText }, outbound, back, mode, personName, street, details }) } catch { setError(t.notFound) } finally { setBusy(false) } }
  const chooseMode = (value) => { setMode(value); setRoute((r) => ({ ...r, mode: value })) }
  const toggle3d = () => { const next = !is3d; setIs3d(next); mapRef.current?.easeTo({ pitch: next ? 60 : 0, bearing: next ? -18 : 0, duration: 900 }) }
  const detail = () => mapRef.current?.flyTo({ center: [route.to.lon, route.to.lat], zoom: 17.5, pitch: 62, bearing: -24, duration: 2200 })
  return (
    <section className="relative left-1/2 w-[100vw] max-w-[100vw] -translate-x-1/2 overflow-hidden border-y border-[#ffe600]/40 bg-black text-center text-white md:text-left shadow-[0_0_110px_rgba(255,230,0,0.16)]">
      <style>{`.lxv-pin{display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 0 10px rgba(255,230,0,.85))}.lxv-pin b{display:grid;place-items:center;width:34px;height:34px;border-radius:999px;background:#ffe600;color:#000;border:2px solid #fff;font-size:16px}.lxv-pin span{margin-top:3px;max-width:180px;padding:2px 7px;background:rgba(0,0,0,.82);border:1px solid rgba(255,230,0,.65);color:#fff;font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lxv-vehicle{font-size:34px;line-height:1;filter:drop-shadow(0 0 12px #ffe600)}.maplibregl-ctrl-group{background:#050505!important;border:1px solid rgba(255,230,0,.65)!important;box-shadow:0 0 18px rgba(255,230,0,.25)!important}.maplibregl-ctrl button{filter:invert(82%) sepia(80%) saturate(900%) hue-rotate(2deg)}.maplibregl-ctrl-attrib{background:rgba(0,0,0,.75)!important;color:#d8c98a!important}.maplibregl-ctrl-attrib a{color:#ffe873!important}`}</style>
      <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-end justify-center gap-5 px-6 py-7 text-center md:justify-between md:text-left md:px-10 xl:px-16">
        <div className="max-w-3xl"><p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ffe600]">{t.eyebrow}</p><h3 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">{t.title}</h3><p className="mt-3 text-sm leading-6 text-white/70 md:text-base">{t.body}</p></div>
        <div className="border border-[#ffe600]/50 bg-[#ffe600]/10 px-5 py-4 shadow-[0_0_30px_rgba(255,230,0,0.18)]"><p className="text-2xl font-black tracking-[0.18em] text-[#ffe600]">LXV</p><p className="text-[10px] uppercase tracking-[0.3em] text-white/70">Black · Gold · Yellow Neon</p><p className="mt-2 text-xs text-white/45">{t.note}</p></div>
      </div>
      <form onSubmit={submit} className="mx-auto grid w-full max-w-[1600px] gap-4 px-6 pb-6 md:grid-cols-[1fr_auto_1fr_1fr_1fr_auto] md:items-end md:px-10 xl:px-16">
        <div><label htmlFor="lxv-map-from" className={label}>{t.from}</label><input id="lxv-map-from" list="lxv-places" value={fromText} onChange={(e) => setFromText(e.target.value)} placeholder={t.ph} className={field} /></div>
        <button type="button" aria-label={t.swap} title={t.swap} onClick={() => { setFromText(toText); setToText(fromText) }} className="h-[50px] border border-[#ffe600]/60 px-4 text-xl text-[#ffe600] hover:bg-[#ffe600] hover:text-black">⇄</button>
        <div><label htmlFor="lxv-map-to" className={label}>{t.to}</label><input id="lxv-map-to" list="lxv-places" value={toText} onChange={(e) => setToText(e.target.value)} placeholder={t.ph} className={field} /></div>
        <datalist id="lxv-places">{places.map((p) => <option key={p.name} value={p.name} />)}</datalist>
        <div><label htmlFor="lxv-map-outbound" className={label}>{t.outbound}</label><input id="lxv-map-outbound" type="date" value={outbound} onChange={(e) => setOutbound(e.target.value)} className={field} /></div>
        <div><label htmlFor="lxv-map-return" className={label}>{t.back}</label><input id="lxv-map-return" type="date" value={back} min={outbound || undefined} onChange={(e) => setBack(e.target.value)} className={field} /></div>
        <button type="submit" disabled={busy} className="h-[50px] bg-[#ffe600] px-7 text-sm font-black uppercase tracking-[0.16em] text-black shadow-[0_0_28px_rgba(255,230,0,0.45)] hover:bg-white disabled:opacity-60">{busy ? t.searching : t.show}</button>
        <div className="grid gap-4 md:col-span-6 md:grid-cols-3"><div><label htmlFor="lxv-map-name" className={label}>{t.name}</label><input id="lxv-map-name" value={personName} onChange={(e) => setPersonName(e.target.value)} placeholder={lang === 'de' ? 'Ihr Name' : 'Your name'} className={field} /></div><div><label htmlFor="lxv-map-street" className={label}>{t.street}</label><input id="lxv-map-street" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Bahnhofstrasse 1" className={field} /></div><div><label htmlFor="lxv-map-details" className={label}>{t.details}</label><input id="lxv-map-details" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Terminal / Treffpunkt" className={field} /></div></div>
        <div className="flex flex-wrap items-center gap-2 md:col-span-6">{[['plane', t.plane], ['auto', t.auto], ['boat', t.boat], ['heli', t.heli]].map(([value, text]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => chooseMode(value)} className={mode === value ? 'border border-[#ffe600] bg-[#ffe600] px-5 py-2.5 text-sm font-black text-black shadow-[0_0_24px_rgba(255,230,0,0.5)]' : 'border border-white/25 bg-white/5 px-5 py-2.5 text-sm text-white hover:border-[#ffe600]'}>{icons[value]} {text}</button>)}<button type="button" onClick={toggle3d} className="ml-2 border border-[#ffe600]/70 px-5 py-2.5 text-sm font-bold text-[#ffe600] hover:bg-[#ffe600] hover:text-black">{is3d ? '2D' : '3D'}</button><button type="button" onClick={detail} className="border border-white/30 px-5 py-2.5 text-sm text-white hover:border-[#ffe600]">⌖ {t.detail}</button><button type="button" onClick={() => draw(route)} className="border border-white/30 px-5 py-2.5 text-sm text-white hover:border-[#ffe600]">{t.fit}</button></div>
        {error ? <p role="alert" className="text-sm text-[#ffe873] md:col-span-6">{error}</p> : null}
      </form>
      <div className="border-y border-[#ffe600]/25 bg-white/[0.03]"><div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6 py-4 text-center md:justify-start md:text-left md:px-10 xl:px-16"><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#ffe600]">{t.route}</p><p className="text-xl font-semibold md:text-2xl">{route.from.name} <span className="text-[#ffe600]">→</span> {route.to.name}</p><p className="text-sm text-white/70">{t.outbound}: <span className="text-white">{fmt(route.outbound)}</span></p><p className="text-sm text-white/70">{t.back}: <span className="text-white">{fmt(route.back)}</span></p>{nights !== null ? <p className="text-sm text-white/70">{nights} {t.nights}</p> : null}<p className="text-sm text-white/70">{t.distance} <span className="text-white">{distance < 2 ? `${Math.round(distance * 1000).toLocaleString(lang === 'de' ? 'de-CH' : 'en-GB')} m` : `${Math.round(distance).toLocaleString(lang === 'de' ? 'de-CH' : 'en-GB')} km`}</span></p><p className="text-sm text-white/70">{t.mode}: <span className="text-white">{icons[route.mode]} {t[route.mode]}</span></p>{route.personName ? <p className="text-sm text-white/70">{t.name}: <span className="text-white">{route.personName}</span></p> : null}{route.street ? <p className="text-sm text-white/70">{t.street}: <span className="text-white">{route.street}, {route.to.name}</span></p> : null}{route.details ? <p className="text-sm text-white/70">{t.details}: <span className="text-white">{route.details}</span></p> : null}<a href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(route.from.name)}&destination=${encodeURIComponent(route.street ? `${route.street}, ${route.to.name}` : route.to.name)}&travelmode=driving`} target="_blank" rel="noreferrer" className="bg-[#ffe600] px-5 py-2.5 text-sm font-black text-black shadow-[0_0_24px_rgba(255,230,0,0.45)] hover:bg-white">{t.google} ↗</a></div></div>
      <div className="relative">
        <div ref={boxRef} aria-label={t.title} className="h-[78vh] min-h-[560px] w-full bg-black" />
        {!mapReady ? <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/70 text-sm uppercase tracking-[0.3em] text-[#ffe600]">{t.loading}</div> : null}
        <div className="pointer-events-none absolute left-5 top-5 border border-[#ffe600]/60 bg-black/75 px-4 py-3 backdrop-blur"><p className="text-lg font-black tracking-[0.22em] text-[#ffe600]">LXV</p><p className="text-[10px] uppercase tracking-[0.28em] text-white/75">Navigation · 3D · Detail</p></div>
      </div>
      <p className="mx-auto w-full max-w-[1600px] px-6 py-4 text-sm text-white/55 md:px-10 xl:px-16">{t.clickHint}</p>
    </section>
  )
}
