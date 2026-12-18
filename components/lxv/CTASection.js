import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Phone } from 'lucide-react'
import { SITE } from '@/lib/site'
import { ui, href } from '@/lib/i18n'
import Reveal from './Reveal'

const T = {
  de: { eyebrow: 'Kontakt', title: ['Sicherheit beginnt', 'mit einem klaren Plan.'], body: 'Sprechen Sie mit uns über Ihre Anforderungen. LXV entwickelt Sicherheitslösungen passend zu Risiko, Umgebung und operativem Bedarf.' },
  en: { eyebrow: 'Contact', title: ['Security begins', 'with a clear plan.'], body: 'Talk to us about your requirements. LXV develops security solutions tailored to risk, environment and operational needs.' },
}

const CTASection = ({ lang = 'de', title, body, primary, secondary, image }) => {
  const t = T[lang] || T.de
  const u = ui(lang)
  const p = primary || { href: href(lang, 'contact'), label: u.cta.consult }
  const s = secondary === null ? null : secondary || { href: `tel:${SITE.phoneTel}`, label: SITE.phoneDisplay, phone: true }
  return (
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
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="cta-title" className="h-display mt-6 text-4xl md:text-6xl lg:text-7xl">
              {(title || t.title).map((l) => <span key={l} className="block">{l}</span>)}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-lxv-muted md:text-lg">{body || t.body}</p>
            <div className="mt-8 flex flex-col gap-4">
              <Link href={p.href} className="btn-gold" data-testid="cta-primary">{p.label} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              {s && (s.phone
                ? <a href={s.href} className="btn-outline" data-testid="cta-secondary"><Phone className="h-4 w-4" aria-hidden="true" /> {s.label}</a>
                : <Link href={s.href} className="btn-outline" data-testid="cta-secondary">{s.label}</Link>)}
            </div>
          </div>
        </Reveal><div className="mt-16 flex flex-col items-center gap-8 border border-[#ffe600]/45 bg-black/70 p-7 text-center shadow-[0_0_44px_rgba(255,230,0,0.16)] md:flex-row md:p-9 md:text-left"><a href="https://muse.ai/s/lxv-demo-app-bg70xyxfdxfxaxmxr/IrYFpHVl85J2JJxDog-7LKxmyqcJ86gKhZ3BVrYiLmI" target="_blank" rel="noreferrer" aria-label="LXV App öffnen" className="shrink-0 bg-[#ffe600] p-3 shadow-[0_0_34px_rgba(255,230,0,0.45)]"><img src="https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=10&color=000000&bgcolor=ffe600&data=https%3A%2F%2Fmuse.ai%2Fs%2Flxv-demo-app-bg70xyxfdxfxaxmxr%2FIrYFpHVl85J2JJxDog-7LKxmyqcJ86gKhZ3BVrYiLmI" alt="QR-Code LXV App Download" width="220" height="220" className="h-[220px] w-[220px]" /></a><div className="max-w-2xl"><p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#ffe600]">LXV App connected · Download</p><h3 className="mt-3 text-3xl font-semibold text-white md:text-4xl">{lang === 'de' ? 'App scannen. Wir kontaktieren Sie.' : 'Scan the app. We will contact you.'}</h3><p className="mt-3 leading-relaxed text-white/70">{lang === 'de' ? 'Vertrauliche Anfragen, Flüge, Empty Legs, Catering, Security, Hotels, Events, Gym, Partnerschaft und Karriere – wir verbinden alles in der LXV App.' : 'Confidential requests, flights, empty legs, catering, security, hotels, events, gym, partnership and careers – we connect everything in the LXV App.'}</p><div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start"><a href="https://muse.ai/s/lxv-demo-app-bg70xyxfdxfxaxmxr/IrYFpHVl85J2JJxDog-7LKxmyqcJ86gKhZ3BVrYiLmI" target="_blank" rel="noreferrer" className="bg-[#ffe600] px-7 py-3.5 font-black text-black shadow-[0_0_28px_rgba(255,230,0,0.45)] hover:bg-white">{lang === 'de' ? 'App Download / öffnen' : 'Download / open app'} ↗</a></div><a href="https://muse.ai/s/lxv-demo-app-bg70xyxfdxfxaxmxr/IrYFpHVl85J2JJxDog-7LKxmyqcJ86gKhZ3BVrYiLmI" target="_blank" rel="noreferrer" className="mt-4 block break-all text-xs text-[#ffe873] underline decoration-[#ffe600]/50 underline-offset-4 hover:text-white">https://muse.ai/s/lxv-demo-app-bg70xyxfdxfxaxmxr/IrYFpHVl85J2JJxDog-7LKxmyqcJ86gKhZ3BVrYiLmI</a></div></div>
      </div>
    </section>
  )
}

export default CTASection
