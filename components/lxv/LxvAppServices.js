'use client'
import { useMemo, useState } from 'react'
const services = [
  ['✈', 'Flüge', 'Flights', 'Privatjet, Linienflug und Helikopter – Route, Zeit und Anzahl direkt anfragen.', 'Private jet, scheduled flight and helicopter – request route, time and number directly.'],
  ['◇', 'Empty Legs', 'Empty Legs', 'Leerflüge mit Preisvorteil, wenn Route und Zeit passen. Verfügbarkeit auf Anfrage.', 'Empty-leg flights with price advantage when route and time fit. Availability on request.'],
  ['🍽', 'Catering', 'Catering', 'Bord- und Event-Catering nach Anzahl Personen, Zeit und Wunsch.', 'Onboard and event catering by number of people, time and preference.'],
  ['🛡', 'Security', 'Security', 'Personenschutz, Objektschutz und Dienstzeiten nach Einsatzplan, auf Anfrage 24/7.', 'Close protection, site security and service times by deployment plan, 24/7 on request.'],
  ['🏨', 'Hotels', 'Hotels', 'Hotels und Residenzen mit LXV-Betreuung, Check-in und Transfer.', 'Hotels and residences with LXV support, check-in and transfer.'],
  ['★', 'Events', 'Events', 'Events, Gäste, Security, Catering und Ablauf aus einer Hand.', 'Events, guests, security, catering and schedule from one source.'],
  ['🏋', 'Gym', 'Gym', 'Training, Coach und Zeiten – Rabatt über Partnerschaft möglich, Prüfung auf Anfrage.', 'Training, coach and times – partnership discount possible, checked on request.'],
  ['🤝', 'Partnerschaft', 'Partnership', 'Partner werden, Rabatt-Code erhalten und Leistungen gemeinsam anbieten.', 'Become a partner, receive a discount code and offer services together.'],
  ['💼', 'Karriere', 'Careers', 'Chauffeur, Pilot, Security und Marketing – anmelden und Profil senden.', 'Chauffeur, pilot, security and marketing – register and send your profile.'],
]
const T = {
  de: { eyebrow: 'LXV APP VERBUNDEN', title: 'Alles in der LXV App. Ein Zugang.', body: 'Wir verbinden Flüge, Empty Legs, Catering, Security, Hotels, Events, Gym, Partnerschaft und Karriere in einer App. Sie wählen Anzahl, Datum und Zeit – wir kontaktieren Sie persönlich mit Preis und Dienstzeiten.', book: 'Buchen', register: 'Anmelden', category: 'Kategorie', count: 'Anzahl Personen', date: 'Datum', time: 'Zeit', price: 'Preis', priceValue: 'auf Anfrage / Angebot', discount: 'Rabatt / Partnercode', name: 'Name', contact: 'E-Mail oder Telefon', note: 'Details', send: 'Anfrage senden', hours: 'Dienstzeiten: nach Einsatzplan · Security 24/7 auf Anfrage · Büro über Kontakt', career: 'Karriere: Chauffeur · Pilot · Security · Marketing', summary: 'Ihre Anfrage' },
  en: { eyebrow: 'LXV APP CONNECTED', title: 'Everything in the LXV App. One access.', body: 'We connect flights, empty legs, catering, security, hotels, events, gym, partnership and careers in one app. You choose number, date and time – we will contact you personally with price and service hours.', book: 'Book', register: 'Register', category: 'Category', count: 'Number of people', date: 'Date', time: 'Time', price: 'Price', priceValue: 'on request / quote', discount: 'Discount / partner code', name: 'Name', contact: 'Email or phone', note: 'Details', send: 'Send request', hours: 'Service hours: by deployment plan · Security 24/7 on request · Office via contact', career: 'Careers: Chauffeur · Pilot · Security · Marketing', summary: 'Your request' },
}
const field = 'w-full border border-[#ffe600]/35 bg-white/[0.04] px-4 py-3 text-base text-white outline-none [color-scheme:dark] placeholder:text-white/35 focus:border-[#ffe600]'
const label = 'mb-2 block text-[10px] font-bold uppercase tracking-[0.28em] text-[#ffe873]'
export default function LxvAppServices({ lang = 'de' }) {
  const t = T[lang] || T.de
  const [category, setCategory] = useState(lang === 'de' ? 'Flüge' : 'Flights')
  const [count, setCount] = useState('2')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [discount, setDiscount] = useState('')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [note, setNote] = useState('')
  const contactPath = lang === 'de' ? '/kontakt' : '/en/contact'
  const careerPath = lang === 'de' ? '/karriere' : '/en/careers'
  const mail = useMemo(() => `mailto:info@lxvinternational.com?subject=${encodeURIComponent(`LXV App ${category}`)}&body=${encodeURIComponent(`${t.category}: ${category}\n${t.count}: ${count}\n${t.date}: ${date}\n${t.time}: ${time}\n${t.price}: ${t.priceValue}\n${t.discount}: ${discount}\n${t.name}: ${name}\n${t.contact}: ${contact}\n${t.note}: ${note}`)}`, [category, count, date, time, discount, name, contact, note, t])
  const choose = (title) => { setCategory(title); document.getElementById('lxv-app-booking')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }
  return (
    <section className="relative left-1/2 mt-10 w-[100vw] max-w-[100vw] -translate-x-1/2 border-y border-[#ffe600]/40 bg-black px-6 py-12 text-center text-white md:px-10 md:text-left xl:px-16">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="flex flex-wrap items-end justify-center gap-5 text-center md:justify-between md:text-left"><div className="max-w-3xl"><p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ffe600]">{t.eyebrow}</p><h3 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">{t.title}</h3><p className="mt-3 text-white/70 md:text-lg">{t.body}</p><p className="mt-3 text-sm text-[#ffe873]">{t.hours}</p><p className="mt-1 text-sm text-white/60">{t.career}</p></div><div className="flex gap-3"><a href="#lxv-app-booking" className="bg-[#ffe600] px-6 py-3 font-black text-black shadow-[0_0_28px_rgba(255,230,0,0.45)] hover:bg-white">{t.book}</a><a href={contactPath} className="border border-[#ffe600]/70 px-6 py-3 font-bold text-[#ffe600] hover:bg-[#ffe600] hover:text-black">{t.register}</a></div></div>
        <div className="mt-9 grid justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-3 md:justify-items-stretch">
          {services.map(([icon, de, en, deText, enText]) => { const title = lang === 'de' ? de : en; return (<article key={de} className="group border border-white/12 bg-white/[0.03] p-6 transition hover:border-[#ffe600]/80 hover:shadow-[0_0_34px_rgba(255,230,0,0.18)]"><div className="flex items-center justify-between"><span className="text-3xl text-[#ffe600]">{icon}</span><span className="text-[10px] uppercase tracking-[0.28em] text-white/45">LXV App</span></div><h4 className="mt-5 text-2xl font-semibold">{title}</h4><p className="mt-2 min-h-12 text-sm leading-6 text-white/65">{lang === 'de' ? deText : enText}</p><p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#ffe873]">{t.count} · {t.price}: {t.priceValue} · {t.time}</p><div className="mt-5 flex gap-3"><button type="button" onClick={() => choose(title)} className="bg-[#ffe600] px-5 py-2.5 text-sm font-black text-black hover:bg-white">{t.book}</button><a href={de === 'Karriere' ? careerPath : contactPath} className="border border-white/30 px-5 py-2.5 text-sm font-bold text-white hover:border-[#ffe600] hover:text-[#ffe600]">{t.register}</a></div></article>) })}
        </div>
        <form id="lxv-app-booking" className="mt-9 border border-[#ffe600]/45 bg-[#ffe600]/[0.04] p-6 shadow-[0_0_40px_rgba(255,230,0,0.12)] md:p-8" onSubmit={(e) => { e.preventDefault(); window.location.href = mail }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#ffe600]">{t.summary}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-4">
            <div><label htmlFor="lxv-app-category" className={label}>{t.category}</label><select id="lxv-app-category" value={category} onChange={(e) => setCategory(e.target.value)} className={field}>{services.map(([, de, en]) => { const title = lang === 'de' ? de : en; return <option key={de} value={title} className="bg-black">{title}</option> })}</select></div>
            <div><label htmlFor="lxv-app-count" className={label}>{t.count}</label><input id="lxv-app-count" type="number" min="1" value={count} onChange={(e) => setCount(e.target.value)} className={field} /></div>
            <div><label htmlFor="lxv-app-date" className={label}>{t.date}</label><input id="lxv-app-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} /></div>
            <div><label htmlFor="lxv-app-time" className={label}>{t.time}</label><input id="lxv-app-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className={field} /></div>
            <div><label className={label}>{t.price}</label><p className="border border-white/15 bg-black/40 px-4 py-3 text-[#ffe873]">{t.priceValue}</p></div>
            <div><label htmlFor="lxv-app-discount" className={label}>{t.discount}</label><input id="lxv-app-discount" value={discount} onChange={(e) => setDiscount(e.target.value)} placeholder="PARTNER" className={field} /></div>
            <div><label htmlFor="lxv-app-name" className={label}>{t.name}</label><input id="lxv-app-name" value={name} onChange={(e) => setName(e.target.value)} className={field} /></div>
            <div><label htmlFor="lxv-app-contact" className={label}>{t.contact}</label><input id="lxv-app-contact" value={contact} onChange={(e) => setContact(e.target.value)} className={field} /></div>
            <div className="md:col-span-3"><label htmlFor="lxv-app-note" className={label}>{t.note}</label><input id="lxv-app-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Route / Ort / Dienstzeit / Wunsch" className={field} /></div>
            <button type="submit" className="self-end bg-[#ffe600] px-6 py-3.5 font-black text-black shadow-[0_0_28px_rgba(255,230,0,0.45)] hover:bg-white">{t.send}</button>
          </div>
          <p className="mt-4 text-sm text-white/60">{category} · {count} · {date || t.date} · {time || t.time} · {t.price}: {t.priceValue}{discount ? ` · ${t.discount}: ${discount}` : ''}</p>
        </form>
      </div>
    </section>
  )
}
