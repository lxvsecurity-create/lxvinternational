'use client'

import { useState } from 'react'
import { ArrowRight, Check, Upload } from 'lucide-react'
import { getContent } from '@/lib/content'

const MAX_MB = 10

const T = {
  de: {
    name: 'Name', email: 'E-Mail', phone: 'Telefon', location: 'Wohnort', category: 'Bereich', availability: 'Verfügbarkeit', availabilityPh: 'z. B. ab sofort, Teilzeit, Wochenende',
    experience: 'Erfahrung', experiencePh: 'Bisherige Tätigkeiten im Sicherheitsbereich oder verwandten Feldern', qualifications: 'Qualifikationen', qualificationsPh: 'Ausbildungen, Zertifikate, Sprachen, Führerausweis',
    cv: 'Lebenslauf (PDF)', certs: 'Zertifikate (mehrere möglich)', chooseFile: 'Datei auswählen', chooseFiles: 'Dateien auswählen', message: 'Nachricht', choose: 'Bitte wählen',
    submit: 'Bewerbung senden', sending: 'Wird übermittelt…', tooLarge: `Dateien dürfen maximal ${MAX_MB} MB gross sein.`, failed: 'Fehler beim Senden',
    privacy: 'Ihre Unterlagen werden vertraulich behandelt und ausschliesslich für den Bewerbungsprozess verwendet.',
    successTitle: 'Bewerbung eingegangen.', successBody: 'Vielen Dank für Ihr Interesse an LXV. Wir prüfen Ihre Unterlagen sorgfältig und melden uns bei Ihnen.',
  },
  en: {
    name: 'Name', email: 'Email', phone: 'Phone', location: 'Place of residence', category: 'Area', availability: 'Availability', availabilityPh: 'e.g. immediately, part-time, weekends',
    experience: 'Experience', experiencePh: 'Previous roles in security or related fields', qualifications: 'Qualifications', qualificationsPh: 'Training, certificates, languages, driving licence',
    cv: 'CV (PDF)', certs: 'Certificates (multiple allowed)', chooseFile: 'Choose file', chooseFiles: 'Choose files', message: 'Message', choose: 'Please select',
    submit: 'Submit Application', sending: 'Submitting…', tooLarge: `Files may not exceed ${MAX_MB} MB.`, failed: 'Submission failed',
    privacy: 'Your documents are treated confidentially and used exclusively for the application process.',
    successTitle: 'Application received.', successBody: 'Thank you for your interest in LXV. We will review your documents carefully and get back to you.',
  },
}

const FileField = ({ id, label, multiple, files, onChange, hint }) => (
  <div>
    <label htmlFor={id} className="label">{label}</label>
    <label htmlFor={id} className="field flex cursor-pointer items-center justify-between gap-4 hover:border-lxv-gold/50">
      <span className="truncate text-lxv-muted">{files?.length ? Array.from(files).map((f) => f.name).join(', ') : hint}</span>
      <Upload className="h-4 w-4 shrink-0 text-lxv-gold" aria-hidden="true" />
    </label>
    <input id={id} type="file" multiple={multiple} accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="sr-only" onChange={onChange} data-testid={id} />
  </div>
)

const CareerForm = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const categories = getContent(lang).CAREER_CATEGORIES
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
    if (tooLarge(cv) || tooLarge(certs)) { setError(t.tooLarge); return }
    setStatus('loading')
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      fd.append('language', lang)
      if (cv?.[0]) fd.append('cv', cv[0])
      if (certs) Array.from(certs).forEach((f) => fd.append('certificates', f))
      const res = await fetch('/api/careers', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || t.failed)
      setStatus('success')
    } catch (err) {
      setStatus('error'); setError(err.message)
    }
  }

  if (status === 'success') {
    return (
      <div className="surface p-10 text-center" role="status" data-testid="career-success">
        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-lxv-gold/60 text-lxv-gold"><Check className="h-5 w-5" aria-hidden="true" /></div>
        <h3 className="mt-6 text-2xl font-semibold uppercase tracking-[0.04em]">{t.successTitle}</h3>
        <p className="mt-4 text-sm leading-relaxed text-lxv-muted">{t.successBody}</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="surface p-7 md:p-10" noValidate data-testid="career-form">
      <div className="grid gap-6 md:grid-cols-2">
        <div><label htmlFor="k-name" className="label">{t.name} *</label><input id="k-name" required className="field" value={form.name} onChange={set('name')} autoComplete="name" data-testid="career-name" /></div>
        <div><label htmlFor="k-email" className="label">{t.email} *</label><input id="k-email" type="email" required className="field" value={form.email} onChange={set('email')} autoComplete="email" data-testid="career-email" /></div>
        <div><label htmlFor="k-phone" className="label">{t.phone}</label><input id="k-phone" type="tel" className="field" value={form.phone} onChange={set('phone')} autoComplete="tel" data-testid="career-phone" /></div>
        <div><label htmlFor="k-location" className="label">{t.location}</label><input id="k-location" className="field" value={form.location} onChange={set('location')} data-testid="career-location" /></div>
        <div>
          <label htmlFor="k-category" className="label">{t.category} *</label>
          <select id="k-category" required className="field" value={form.category} onChange={set('category')} data-testid="career-category">
            <option value="">{t.choose}</option>
            {categories.map((c) => <option key={c.t} value={c.t}>{c.t}</option>)}
          </select>
        </div>
        <div><label htmlFor="k-availability" className="label">{t.availability}</label><input id="k-availability" className="field" placeholder={t.availabilityPh} value={form.availability} onChange={set('availability')} data-testid="career-availability" /></div>
        <div className="md:col-span-2"><label htmlFor="k-experience" className="label">{t.experience}</label><textarea id="k-experience" rows={3} className="field resize-none" placeholder={t.experiencePh} value={form.experience} onChange={set('experience')} data-testid="career-experience" /></div>
        <div className="md:col-span-2"><label htmlFor="k-qualifications" className="label">{t.qualifications}</label><textarea id="k-qualifications" rows={3} className="field resize-none" placeholder={t.qualificationsPh} value={form.qualifications} onChange={set('qualifications')} data-testid="career-qualifications" /></div>
        <FileField id="career-cv" label={t.cv} files={cv} onChange={(e) => setCv(e.target.files)} hint={t.chooseFile} />
        <FileField id="career-certificates" label={t.certs} multiple files={certs} onChange={(e) => setCerts(e.target.files)} hint={t.chooseFiles} />
        <div className="md:col-span-2"><label htmlFor="k-message" className="label">{t.message}</label><textarea id="k-message" rows={4} className="field resize-none" value={form.message} onChange={set('message')} data-testid="career-message" /></div>
      </div>
      {(status === 'error' || error) && <p className="mt-6 border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-300" role="alert" data-testid="career-error">{error}</p>}
      <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-lxv-muted">{t.privacy}</p>
        <button type="submit" disabled={status === 'loading'} className="btn-gold disabled:opacity-60" data-testid="career-submit">
          {status === 'loading' ? t.sending : t.submit} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}

export default CareerForm
