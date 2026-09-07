'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowRight, Mail, ExternalLink } from 'lucide-react'
import { getContent } from '@/lib/content'
import { SITE } from '@/lib/site'

/*
  STATIC contact workflow – no backend, no storage, no third-party form service.
  The form only prepares an email (Gmail compose in a new tab, or mailto fallback).
  Values exist client-side only and are never logged or persisted.
*/

const T = {
  de: {
    name: 'Vorname und Nachname', company: 'Unternehmen / Organisation', email: 'E-Mail', phone: 'Telefon', enquiry: 'Anliegen', message: 'Nachricht',
    choose: 'Bitte wählen', required: 'Pflichtfeld',
    primary: 'E-Mail vorbereiten', secondary: 'E-Mail-Programm öffnen',
    hint: 'Beim Absenden wird eine vorbereitete E-Mail in Gmail geöffnet. Sie können die Nachricht dort prüfen und anschliessend versenden.',
    prepared: 'Die E-Mail wurde vorbereitet. Bitte prüfen und senden Sie die Nachricht in Gmail.',
    preparedMail: 'Die E-Mail wurde für Ihr E-Mail-Programm vorbereitet. Bitte prüfen und senden Sie die Nachricht dort.',
    blocked: 'Falls sich kein Fenster geöffnet hat:',
    openGmail: 'Gmail öffnen', openMail: 'E-Mail-Programm öffnen',
    privacy: 'Die eingegebenen Daten werden nicht gespeichert. Sie dienen ausschliesslich der Vorbereitung Ihrer E-Mail an',
    errors: { name: 'Bitte geben Sie Ihren Namen ein.', email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', enquiry: 'Bitte wählen Sie ein Anliegen.', message: 'Bitte geben Sie eine Nachricht ein.' },
    subject: (e) => `Kontaktanfrage — LXV International — ${e}`,
    body: (f) => [
      'Guten Tag LXV International,', '', 'ich möchte folgende Anfrage übermitteln:', '',
      'Name:', f.name, '', 'Unternehmen / Organisation:', f.company || '–', '', 'E-Mail:', f.email, '', 'Telefon:', f.phone || '–', '',
      'Anliegen:', f.enquiry, '', 'Nachricht:', f.message, '', 'Freundliche Grüsse', f.name,
    ].join('\n'),
  },
  en: {
    name: 'Full Name', company: 'Company / Organisation', email: 'Email', phone: 'Phone', enquiry: 'Enquiry', message: 'Message',
    choose: 'Please select', required: 'Required',
    primary: 'Prepare Email', secondary: 'Open Email App',
    hint: 'Submitting this form opens a prepared email in Gmail. You can review the message before sending it.',
    prepared: 'Your email has been prepared. Please review and send it in Gmail.',
    preparedMail: 'Your email has been prepared in your email application. Please review and send it there.',
    blocked: 'If no window opened:',
    openGmail: 'Open Gmail', openMail: 'Open Email App',
    privacy: 'The data entered is not stored. It is used solely to prepare your email to',
    errors: { name: 'Please enter your name.', email: 'Please enter a valid email address.', enquiry: 'Please select an enquiry type.', message: 'Please enter a message.' },
    subject: (e) => `Contact Request — LXV International — ${e}`,
    body: (f) => [
      'Hello LXV International,', '', 'I would like to submit the following enquiry:', '',
      'Name:', f.name, '', 'Company / Organisation:', f.company || '–', '', 'Email:', f.email, '', 'Phone:', f.phone || '–', '',
      'Enquiry:', f.enquiry, '', 'Message:', f.message, '', 'Kind regards,', f.name,
    ].join('\n'),
  },
}

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

export const buildEmailLinks = (lang, form) => {
  const t = T[lang] || T.de
  const subject = t.subject(form.enquiry)
  const body = t.body(form)
  const to = SITE.email
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return { gmail, mailto, subject, body }
}

const Field = ({ id, label, required, error, children }) => (
  <div>
    <label htmlFor={id} className="label flex items-baseline justify-between">
      <span>{label}{required && <span className="text-lxv-gold" aria-hidden="true"> *</span>}</span>
    </label>
    {children}
    {error && <p id={`${id}-error`} className="mt-2 text-xs text-[#E0B4A8]" role="alert">{error}</p>}
  </div>
)

const ContactForm = ({ lang = 'de' }) => {
  const t = T[lang] || T.de
  const options = getContent(lang).CONTACT_ENQUIRIES
  const params = useSearchParams()
  const pre = params?.get('anliegen') || params?.get('enquiry') || ''
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', enquiry: options.includes(pre) ? pre : '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // null | 'gmail' | 'mailto'

  const set = (k) => (e) => {
    const v = e.target.value
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = t.errors.name
    if (!isEmail(form.email)) er.email = t.errors.email
    if (!form.enquiry) er.enquiry = t.errors.enquiry
    if (!form.message.trim()) er.message = t.errors.message
    setErrors(er)
    if (Object.keys(er).length) {
      const first = ['name', 'email', 'enquiry', 'message'].find((k) => er[k])
      document.getElementById(`c-${first}`)?.focus()
      return false
    }
    return true
  }

  const links = useMemo(() => buildEmailLinks(lang, form), [lang, form])

  const openGmail = (e) => {
    e.preventDefault()
    if (!validate()) return
    window.open(links.gmail, '_blank', 'noopener,noreferrer')
    setStatus('gmail')
  }
  const openMailto = () => {
    if (!validate()) return
    window.location.assign(links.mailto)
    setStatus('mailto')
  }

  const field = (k, err) => `field ${err ? 'border-[#B5786A]/70' : ''}`

  return (
    <form onSubmit={openGmail} className="surface p-7 md:p-10" noValidate data-testid="contact-form">
      <div className="grid gap-6 md:grid-cols-2">
        <Field id="c-name" label={t.name} required error={errors.name}>
          <input id="c-name" name="name" className={field('name', errors.name)} value={form.name} onChange={set('name')} autoComplete="name" aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-error' : undefined} data-testid="contact-name" />
        </Field>
        <Field id="c-company" label={t.company}>
          <input id="c-company" name="company" className="field" value={form.company} onChange={set('company')} autoComplete="organization" data-testid="contact-company" />
        </Field>
        <Field id="c-email" label={t.email} required error={errors.email}>
          <input id="c-email" name="email" type="email" className={field('email', errors.email)} value={form.email} onChange={set('email')} autoComplete="email" inputMode="email" aria-required="true" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-error' : undefined} data-testid="contact-email" />
        </Field>
        <Field id="c-phone" label={t.phone}>
          <input id="c-phone" name="phone" type="tel" className="field" value={form.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" data-testid="contact-phone" />
        </Field>
        <Field id="c-enquiry" label={t.enquiry} required error={errors.enquiry}>
          <select id="c-enquiry" name="enquiry" className={field('enquiry', errors.enquiry)} value={form.enquiry} onChange={set('enquiry')} aria-required="true" aria-invalid={!!errors.enquiry} aria-describedby={errors.enquiry ? 'c-enquiry-error' : undefined} data-testid="contact-enquiry">
            <option value="">{t.choose}</option>
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Field>
        <div className="hidden md:block" aria-hidden="true" />
        <div className="md:col-span-2">
          <Field id="c-message" label={t.message} required error={errors.message}>
            <textarea id="c-message" name="message" rows={6} className={`${field('message', errors.message)} resize-none`} value={form.message} onChange={set('message')} aria-required="true" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-error' : undefined} data-testid="contact-message" />
          </Field>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <button type="submit" className="btn-gold group" data-testid="contact-submit">
          {t.primary} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
        <button type="button" onClick={openMailto} className="btn-outline" data-testid="contact-mailto">
          <Mail className="h-4 w-4" aria-hidden="true" /> {t.secondary}
        </button>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-lxv-muted">{t.hint}</p>

      {status && (
        <div className="mt-6 border-l border-lxv-gold/70 bg-lxv-800/60 px-5 py-4" role="status" aria-live="polite" data-testid="contact-status">
          <p className="text-sm text-lxv-text/90">{status === 'gmail' ? t.prepared : t.preparedMail}</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-lxv-muted">
            <span>{t.blocked}</span>
            <a href={links.gmail} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-lxv-gold hover:text-lxv-champagne" data-testid="contact-gmail-link">{t.openGmail} <ExternalLink className="h-3 w-3" aria-hidden="true" /></a>
            <a href={links.mailto} className="inline-flex items-center gap-1 text-lxv-gold hover:text-lxv-champagne" data-testid="contact-mailto-link">{t.openMail}</a>
          </p>
        </div>
      )}

      <p className="mt-8 border-t border-white/[0.06] pt-5 text-[11px] leading-relaxed text-lxv-muted/80">
        {t.privacy} <a href={`mailto:${SITE.email}`} className="text-lxv-text/80 hover:text-lxv-gold">{SITE.email}</a>.
      </p>
    </form>
  )
}

export default ContactForm
