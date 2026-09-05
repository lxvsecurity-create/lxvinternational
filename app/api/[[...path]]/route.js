import { NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import { promises as fs } from 'fs'
import path from 'path'
import { getDb } from '@/lib/mongo'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads')
const MAX_FILE = 10 * 1024 * 1024
const ALLOWED_EXT = ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png']

function cors(res) {
  res.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-admin-key')
  return res
}
const json = (data, status = 200) => cors(NextResponse.json(data, { status }))
const clean = ({ _id, ...rest }) => rest
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
const str = (v, max = 5000) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

function isAdmin(request) {
  const key = process.env.ADMIN_KEY
  if (!key) return false
  const header = request.headers.get('x-admin-key')
  const q = new URL(request.url).searchParams.get('key')
  return header === key || q === key
}

async function saveFile(file, applicationId) {
  if (!file || typeof file === 'string' || !file.size) return null
  if (file.size > MAX_FILE) throw new Error(`Datei ${file.name} ist grösser als 10 MB.`)
  const ext = path.extname(file.name || '').toLowerCase()
  if (!ALLOWED_EXT.includes(ext)) throw new Error(`Dateityp ${ext || 'unbekannt'} ist nicht erlaubt.`)
  await fs.mkdir(UPLOAD_DIR, { recursive: true })
  const id = uuidv4()
  const safe = (file.name || 'datei').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80)
  const storedName = `${applicationId}__${id}__${safe}`
  const buf = Buffer.from(await file.arrayBuffer())
  await fs.writeFile(path.join(UPLOAD_DIR, storedName), buf)
  return { id, originalName: file.name, storedName, size: file.size, mime: file.type || 'application/octet-stream' }
}

export async function OPTIONS() { return cors(new NextResponse(null, { status: 200 })) }

async function handler(request, { params }) {
  const { path: segs = [] } = await params
  const route = `/${segs.join('/')}`
  const method = request.method

  try {
    const db = await getDb()

    if ((route === '/' || route === '/root' || route === '/health') && method === 'GET') {
      return json({ status: 'ok', service: 'LXV API', time: new Date().toISOString() })
    }

    // ---------- Contact inquiries ----------
    if (route === '/contact' && method === 'POST') {
      const body = await request.json().catch(() => ({}))
      const name = str(body.name, 200)
      const email = str(body.email, 200)
      const message = str(body.message, 5000)
      if (!name) return json({ error: 'Bitte geben Sie Ihren Namen an.' }, 400)
      if (!isEmail(email)) return json({ error: 'Bitte geben Sie eine gültige E-Mail-Adresse an.' }, 400)
      if (!message) return json({ error: 'Bitte beschreiben Sie Ihr Anliegen.' }, 400)
      const doc = {
        id: uuidv4(),
        type: 'inquiry',
        name, email, message,
        company: str(body.company, 200),
        phone: str(body.phone, 60),
        location: str(body.location, 200),
        service: str(body.service, 120),
        callback: Boolean(body.callback),
        status: 'new',
        createdAt: new Date().toISOString(),
      }
      await db.collection('inquiries').insertOne(doc)
      return json({ ok: true, id: doc.id }, 201)
    }

    // ---------- Career applications (multipart) ----------
    if (route === '/careers' && method === 'POST') {
      const fd = await request.formData().catch(() => null)
      if (!fd) return json({ error: 'Ungültige Formulardaten.' }, 400)
      const name = str(fd.get('name'), 200)
      const email = str(fd.get('email'), 200)
      const category = str(fd.get('category'), 120)
      if (!name) return json({ error: 'Bitte geben Sie Ihren Namen an.' }, 400)
      if (!isEmail(email)) return json({ error: 'Bitte geben Sie eine gültige E-Mail-Adresse an.' }, 400)
      if (!category) return json({ error: 'Bitte wählen Sie einen Bereich.' }, 400)
      const id = uuidv4()
      const files = []
      try {
        const cv = await saveFile(fd.get('cv'), id)
        if (cv) files.push({ ...cv, kind: 'cv' })
        for (const c of fd.getAll('certificates')) {
          const saved = await saveFile(c, id)
          if (saved) files.push({ ...saved, kind: 'certificate' })
        }
      } catch (e) {
        return json({ error: e.message }, 400)
      }
      const doc = {
        id, type: 'application', name, email, category,
        phone: str(fd.get('phone'), 60),
        location: str(fd.get('location'), 200),
        experience: str(fd.get('experience'), 5000),
        qualifications: str(fd.get('qualifications'), 5000),
        availability: str(fd.get('availability'), 500),
        message: str(fd.get('message'), 5000),
        files,
        status: 'new',
        createdAt: new Date().toISOString(),
      }
      await db.collection('applications').insertOne(doc)
      return json({ ok: true, id, files: files.length }, 201)
    }

    // ---------- Admin ----------
    if (route.startsWith('/admin')) {
      if (!isAdmin(request)) return json({ error: 'Nicht autorisiert.' }, 401)

      if (route === '/admin/verify' && method === 'GET') return json({ ok: true })

      if (route === '/admin/inquiries' && method === 'GET') {
        const items = await db.collection('inquiries').find({}).sort({ createdAt: -1 }).limit(500).toArray()
        return json(items.map(clean))
      }
      if (route === '/admin/applications' && method === 'GET') {
        const items = await db.collection('applications').find({}).sort({ createdAt: -1 }).limit(500).toArray()
        return json(items.map(clean))
      }

      const m = route.match(/^\/admin\/(inquiries|applications)\/([^/]+)$/)
      if (m && method === 'PATCH') {
        const body = await request.json().catch(() => ({}))
        const status = ['new', 'in_progress', 'done', 'archived'].includes(body.status) ? body.status : null
        if (!status) return json({ error: 'Ungültiger Status.' }, 400)
        const r = await db.collection(m[1]).findOneAndUpdate({ id: m[2] }, { $set: { status, updatedAt: new Date().toISOString() } }, { returnDocument: 'after' })
        if (!r) return json({ error: 'Nicht gefunden.' }, 404)
        return json(clean(r))
      }
      if (m && method === 'DELETE') {
        const r = await db.collection(m[1]).deleteOne({ id: m[2] })
        return json({ ok: r.deletedCount === 1 })
      }

      const f = route.match(/^\/admin\/files\/([^/]+)$/)
      if (f && method === 'GET') {
        const app = await db.collection('applications').findOne({ 'files.id': f[1] })
        const file = app?.files?.find((x) => x.id === f[1])
        if (!file) return json({ error: 'Datei nicht gefunden.' }, 404)
        const buf = await fs.readFile(path.join(UPLOAD_DIR, file.storedName))
        return cors(new NextResponse(buf, { status: 200, headers: { 'Content-Type': file.mime, 'Content-Disposition': `attachment; filename="${encodeURIComponent(file.originalName)}"` } }))
      }

      if (route === '/admin/stats' && method === 'GET') {
        const [inq, apps, inqNew, appNew] = await Promise.all([
          db.collection('inquiries').countDocuments(),
          db.collection('applications').countDocuments(),
          db.collection('inquiries').countDocuments({ status: 'new' }),
          db.collection('applications').countDocuments({ status: 'new' }),
        ])
        return json({ inquiries: inq, applications: apps, newInquiries: inqNew, newApplications: appNew })
      }
    }

    return json({ error: `Route ${route} not found` }, 404)
  } catch (error) {
    console.error('API Error:', error)
    return json({ error: 'Internal server error' }, 500)
  }
}

export const GET = handler
export const POST = handler
export const PUT = handler
export const PATCH = handler
export const DELETE = handler
