'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Lock, ArrowRight, Check } from 'lucide-react'
import { CONTACT_SERVICES } from '@/lib/content'

const ContactForm = () => {
  const params = useSearchParams()
  const isCallback = params?.get('anliegen') === 'rueckruf'
  const preService = params?.get('service') || ''
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', location: '', service: preService, message: isCallback ? 'Bitte um Rückruf.' : '', callback: isCallback })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading'); setError('')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Fehler beim Senden')
      setStatus('success')
    } catch (err) {
      setStatus('error'); setError(err.message)
    }
  }

  if (status === 'success') {
    return (
      <div className="surface p-10 text-center" role="status" data-testid="contact-success">
        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-lxv-gold/60 text-lxv-gold"><Check className="h-5 w-5" /></div>
        <h3 className="mt-6 text-2xl font-semibold uppercase tracking-[0.04em]">Anfrage übermittelt.</h3>
        <p className="mt-4 text-sm leading-relaxed text-lxv-muted">Vielen Dank. Ihre Anfrage wurde vertraulich entgegengenommen. Wir melden uns diskret bei Ihnen.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="surface p-7 md:p-10" noValidate data-testid="contact-form">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="label">Name *</label>
          <input id="c-name" required className="field" value={form.name} onChange={set('name')} autoComplete="name" data-testid="contact-name" />
        </div>
        <div>
          <label htmlFor="c-company" className="label">Unternehmen</label>
          <input id="c-company" className="field" value={form.company} onChange={set('company')} autoComplete="organization" data-testid="contact-company" />
        </div>
        <div>
          <label htmlFor="c-email" className="label">E-Mail *</label>
          <input id="c-email" type="email" required className="field" value={form.email} onChange={set('email')} autoComplete="email" data-testid="contact-email" />
        </div>
        <div>
          <label htmlFor="c-phone" className="label">Telefon</label>
          <input id="c-phone" type="tel" className="field" value={form.phone} onChange={set('phone')} autoComplete="tel" data-testid="contact-phone" />
        </div>
        <div>
          <label htmlFor="c-location" className="label">Standort</label>
          <input id="c-location" className="field" value={form.location} onChange={set('location')} placeholder="z. B. Zürich" data-testid="contact-location" />
        </div>
        <div>
          <label htmlFor="c-service" className="label">Dienstleistung</label>
          <select id="c-service" className="field" value={form.service} onChange={set('service')} data-testid="contact-service">
            <option value="">Bitte wählen</option>
            {CONTACT_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="c-message" className="label">Nachricht *</label>
          <textarea id="c-message" required rows={6} className="field resize-none" value={form.message} onChange={set('message')} data-testid="contact-message" />
        </div>
        <div className="md:col-span-2">
          <label className="flex cursor-pointer items-center gap-3 text-sm text-lxv-muted">
            <input type="checkbox" checked={form.callback} onChange={set('callback')} className="h-4 w-4 accent-[#D4AF37]" data-testid="contact-callback" />
            Ich wünsche einen Rückruf.
          </label>
        </div>
      </div>
      {status === 'error' && <p className="mt-6 border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-300" role="alert" data-testid="contact-error">{error}</p>}
      <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-2 text-xs text-lxv-muted"><Lock className="h-3.5 w-3.5 text-lxv-gold" /> Vertrauliche Anfragen werden diskret behandelt.</p>
        <button type="submit" disabled={status === 'loading'} className="btn-gold disabled:opacity-60" data-testid="contact-submit">
          {status === 'loading' ? 'Wird übermittelt…' : 'Anfrage sicher übermitteln'} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}

export default ContactForm
