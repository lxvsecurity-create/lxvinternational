'use client'

import { useEffect, useState, useCallback } from 'react'
import { Lock, RefreshCw, Download, Inbox, Users, LogOut } from 'lucide-react'

const STATUS = { new: 'Neu', in_progress: 'In Bearbeitung', done: 'Erledigt', archived: 'Archiviert' }

const fmt = (iso) => { try { return new Date(iso).toLocaleString('de-CH', { dateStyle: 'medium', timeStyle: 'short' }) } catch { return iso } }

const AdminPage = () => {
  const [key, setKey] = useState('')
  const [input, setInput] = useState('')
  const [authed, setAuthed] = useState(false)
  const [tab, setTab] = useState('inquiries')
  const [items, setItems] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [open, setOpen] = useState(null)

  useEffect(() => { const k = sessionStorage.getItem('lxv_admin_key'); if (k) { setKey(k); setAuthed(true) } }, [])

  const api = useCallback(async (path, opts = {}) => {
    const res = await fetch(`/api/admin${path}`, { ...opts, headers: { 'x-admin-key': key, 'Content-Type': 'application/json', ...(opts.headers || {}) } })
    if (res.status === 401) { setAuthed(false); sessionStorage.removeItem('lxv_admin_key'); throw new Error('Nicht autorisiert') }
    return res.json()
  }, [key])

  const load = useCallback(async () => {
    if (!authed) return
    setLoading(true); setErr('')
    try {
      const [list, st] = await Promise.all([api(`/${tab}`), api('/stats')])
      setItems(Array.isArray(list) ? list : []); setStats(st)
    } catch (e) { setErr(e.message) } finally { setLoading(false) }
  }, [api, authed, tab])

  useEffect(() => { load() }, [load])

  const login = async (e) => {
    e.preventDefault(); setErr('')
    const res = await fetch('/api/admin/verify', { headers: { 'x-admin-key': input } })
    if (res.ok) { sessionStorage.setItem('lxv_admin_key', input); setKey(input); setAuthed(true) } else setErr('Ungültiger Zugangsschlüssel.')
  }

  const setStatus = async (id, status) => {
    await api(`/${tab}/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) })
    load()
  }

  if (!authed) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-lxv-black px-6 pt-20">
        <form onSubmit={login} className="surface w-full max-w-sm p-8" data-testid="admin-login-form">
          <div className="flex items-center gap-3 text-lxv-gold"><Lock className="h-4 w-4" /><span className="text-[11px] uppercase tracking-[0.28em]">LXV Admin</span></div>
          <h1 className="mt-6 text-2xl font-semibold uppercase tracking-[0.04em]">Eingangskorb</h1>
          <label htmlFor="admin-key" className="label mt-8">Zugangsschlüssel</label>
          <input id="admin-key" type="password" className="field" value={input} onChange={(e) => setInput(e.target.value)} data-testid="admin-key-input" />
          {err && <p className="mt-4 text-sm text-red-300" role="alert">{err}</p>}
          <button type="submit" className="btn-gold mt-6 w-full" data-testid="admin-login-submit">Anmelden</button>
        </form>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-lxv-black pt-28 pb-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">LXV Admin</p>
            <h1 className="h-display mt-4 text-4xl">Eingangskorb</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={load} className="btn-outline !px-4 !py-3" aria-label="Aktualisieren"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /></button>
            <button onClick={() => { sessionStorage.removeItem('lxv_admin_key'); setAuthed(false) }} className="btn-outline !px-4 !py-3" data-testid="admin-logout"><LogOut className="h-4 w-4" /> Abmelden</button>
          </div>
        </div>

        {stats && (
          <div className="mt-10 grid grid-cols-2 gap-px bg-white/[0.06] md:grid-cols-4">
            {[['Anfragen', stats.inquiries], ['Neue Anfragen', stats.newInquiries], ['Bewerbungen', stats.applications], ['Neue Bewerbungen', stats.newApplications]].map(([l, v]) => (
              <div key={l} className="bg-lxv-black p-6"><p className="text-[10px] uppercase tracking-[0.24em] text-lxv-muted">{l}</p><p className="mt-3 text-3xl font-semibold">{v}</p></div>
            ))}
          </div>
        )}

        <div className="mt-10 flex gap-px bg-white/[0.06]" role="tablist">
          {[['inquiries', 'Sicherheitsanfragen', Inbox], ['applications', 'Bewerbungen', Users]].map(([k, l, Icon]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setOpen(null) }} className={`flex items-center gap-2 px-6 py-4 text-[11px] uppercase tracking-[0.2em] ${tab === k ? 'bg-lxv-800 text-lxv-gold' : 'bg-lxv-black text-lxv-muted hover:text-lxv-text'}`} data-testid={`admin-tab-${k}`}><Icon className="h-4 w-4" />{l}</button>
          ))}
        </div>

        {err && <p className="mt-6 text-sm text-red-300" role="alert">{err}</p>}

        <div className="mt-px divide-y divide-white/[0.06] border border-white/[0.06]" data-testid="admin-list">
          {items.length === 0 && !loading && <p className="p-10 text-center text-sm text-lxv-muted">Keine Einträge.</p>}
          {items.map((it) => (
            <article key={it.id} className="bg-lxv-900">
              <button onClick={() => setOpen(open === it.id ? null : it.id)} className="grid w-full gap-3 px-6 py-5 text-left md:grid-cols-12 md:items-center" aria-expanded={open === it.id}>
                <span className="text-xs text-lxv-muted md:col-span-2">{fmt(it.createdAt)}</span>
                <span className="font-medium md:col-span-3">{it.name}{it.company ? <span className="text-lxv-muted"> · {it.company}</span> : null}</span>
                <span className="text-sm text-lxv-muted md:col-span-3">{it.service || it.category || '—'}</span>
                <span className="text-sm text-lxv-muted md:col-span-2">{it.email}</span>
                <span className={`text-[10px] uppercase tracking-[0.2em] md:col-span-2 md:text-right ${it.status === 'new' ? 'text-lxv-gold' : 'text-lxv-muted'}`}>{STATUS[it.status] || it.status}</span>
              </button>
              {open === it.id && (
                <div className="border-t border-white/[0.06] bg-lxv-800 px-6 py-6">
                  <dl className="grid gap-4 text-sm md:grid-cols-3">
                    {[['Telefon', it.phone], ['Standort', it.location], ['Rückruf', it.callback ? 'Ja' : it.callback === false ? 'Nein' : null], ['Verfügbarkeit', it.availability], ['Erfahrung', it.experience], ['Qualifikationen', it.qualifications]].filter(([, v]) => v).map(([l, v]) => (
                      <div key={l}><dt className="text-[10px] uppercase tracking-[0.2em] text-lxv-muted">{l}</dt><dd className="mt-1 whitespace-pre-wrap">{v}</dd></div>
                    ))}
                  </dl>
                  {it.message && <div className="mt-5"><p className="text-[10px] uppercase tracking-[0.2em] text-lxv-muted">Nachricht</p><p className="mt-1 whitespace-pre-wrap text-sm">{it.message}</p></div>}
                  {it.files?.length > 0 && (
                    <div className="mt-5"><p className="text-[10px] uppercase tracking-[0.2em] text-lxv-muted">Dateien</p>
                      <ul className="mt-2 flex flex-wrap gap-3">{it.files.map((f) => <li key={f.id}><a href={`/api/admin/files/${f.id}?key=${encodeURIComponent(key)}`} className="btn-outline !px-4 !py-2 !text-[10px]" download><Download className="h-3.5 w-3.5" />{f.kind === 'cv' ? 'CV' : 'Zertifikat'}: {f.originalName}</a></li>)}</ul>
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-lxv-muted">Status:</span>
                    {Object.entries(STATUS).map(([k, l]) => <button key={k} onClick={() => setStatus(it.id, k)} className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] ${it.status === k ? 'border-lxv-gold text-lxv-gold' : 'border-white/10 text-lxv-muted hover:border-white/30'}`}>{l}</button>)}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AdminPage
