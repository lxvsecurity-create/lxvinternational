'use client'

import { useState } from 'react'
import { ArrowRight, Check, Upload } from 'lucide-react'
import { CAREER_CATEGORIES } from '@/lib/content'

const MAX_MB = 10

const FileField = ({ id, label, multiple, files, onChange, hint }) => (
  <div>
    <label htmlFor={id} className="label">{label}</label>
    <label htmlFor={id} className="field flex cursor-pointer items-center justify-between gap-4 hover:border-lxv-gold/50">
      <span className="truncate text-lxv-muted">{files?.length ? Array.from(files).map((f) => f.name).join(', ') : hint}</span>
      <Upload className="h-4 w-4 shrink-0 text-lxv-gold" />
    </label>
    <input id={id} type="file" multiple={multiple} accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="sr-only" onChange={onChange} data-testid={id} />
  </div>
)

const CareerForm = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', location: '', category: '', experience: '', qualifications: '', availability: '', message: '' })
  const [cv, setCv] = useState(null)
  const [certs, setCerts] = useState(null)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const tooLarge = (list) => list && Array.from(list).some((f) => f.size > MAX_MB * 1024 * 1024)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (tooLarge(cv) || tooLarge(certs)) { setError(`Dateien dürfen maximal ${MAX_MB} MB gross sein.`); return }
    setStatus('loading')
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      if (cv?.[0]) fd.append('cv', cv[0])
      if (certs) Array.from(certs).forEach((f) => fd.append('certificates', f))
      const res = await fetch('/api/careers', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Fehler beim Senden')
      setStatus('success')
    } catch (err) {
      setStatus('error'); setError(err.message)
    }
  }

  if (status === 'success') {
    return (
      <div className="surface p-10 text-center" role="status" data-testid="career-success">
        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-lxv-gold/60 text-lxv-gold"><Check className="h-5 w-5" /></div>
        <h3 className="mt-6 text-2xl font-semibold uppercase tracking-[0.04em]">Bewerbung eingegangen.</h3>
        <p className="mt-4 text-sm leading-relaxed text-lxv-muted">Vielen Dank für Ihr Interesse an LXV. Wir prüfen Ihre Unterlagen sorgfältig und melden uns bei Ihnen.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="surface p-7 md:p-10" noValidate data-testid="career-form">
      <div className="grid gap-6 md:grid-cols-2">
        <div><label htmlFor="k-name" className="label">Name *</label><input id="k-name" required className="field" value={form.name} onChange={set('name')} autoComplete="name" data-testid="career-name" /></div>
        <div><label htmlFor="k-email" className="label">E-Mail *</label><input id="k-email" type="email" required className="field" value={form.email} onChange={set('email')} autoComplete="email" data-testid="career-email" /></div>
        <div><label htmlFor="k-phone" className="label">Telefon</label><input id="k-phone" type="tel" className="field" value={form.phone} onChange={set('phone')} autoComplete="tel" data-testid="career-phone" /></div>
        <div><label htmlFor="k-location" className="label">Wohnort</label><input id="k-location" className="field" value={form.location} onChange={set('location')} data-testid="career-location" /></div>
        <div>
          <label htmlFor="k-category" className="label">Bereich *</label>
          <select id="k-category" required className="field" value={form.category} onChange={set('category')} data-testid="career-category">
            <option value="">Bitte wählen</option>
            {CAREER_CATEGORIES.map((c) => <option key={c.t} value={c.t}>{c.t}</option>)}
          </select>
        </div>
        <div><label htmlFor="k-availability" className="label">Verfügbarkeit</label><input id="k-availability" className="field" placeholder="z. B. ab sofort, Teilzeit, Wochenende" value={form.availability} onChange={set('availability')} data-testid="career-availability" /></div>
        <div className="md:col-span-2"><label htmlFor="k-experience" className="label">Erfahrung</label><textarea id="k-experience" rows={3} className="field resize-none" placeholder="Bisherige Tätigkeiten im Sicherheitsbereich oder verwandten Feldern" value={form.experience} onChange={set('experience')} data-testid="career-experience" /></div>
        <div className="md:col-span-2"><label htmlFor="k-qualifications" className="label">Qualifikationen</label><textarea id="k-qualifications" rows={3} className="field resize-none" placeholder="Ausbildungen, Zertifikate, Sprachen, Führerausweis" value={form.qualifications} onChange={set('qualifications')} data-testid="career-qualifications" /></div>
        <FileField id="career-cv" label="Lebenslauf (PDF)" files={cv} onChange={(e) => setCv(e.target.files)} hint="Datei auswählen" />
        <FileField id="career-certificates" label="Zertifikate (mehrere möglich)" multiple files={certs} onChange={(e) => setCerts(e.target.files)} hint="Dateien auswählen" />
        <div className="md:col-span-2"><label htmlFor="k-message" className="label">Nachricht</label><textarea id="k-message" rows={4} className="field resize-none" value={form.message} onChange={set('message')} data-testid="career-message" /></div>
      </div>
      {(status === 'error' || error) && <p className="mt-6 border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-300" role="alert" data-testid="career-error">{error}</p>}
      <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-lxv-muted">Ihre Unterlagen werden vertraulich behandelt und ausschliesslich für den Bewerbungsprozess verwendet.</p>
        <button type="submit" disabled={status === 'loading'} className="btn-gold disabled:opacity-60" data-testid="career-submit">
          {status === 'loading' ? 'Wird übermittelt…' : 'Bewerbung senden'} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}

export default CareerForm
