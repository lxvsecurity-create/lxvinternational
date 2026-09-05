import { SERVICES } from '@/lib/content'

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || ''
  const now = new Date()
  const pages = ['', '/unternehmen', '/dienstleistungen', '/technologie', '/branchen', '/academy', '/founder', '/karriere', '/kontakt', '/impressum', '/datenschutz']
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 })),
    ...SERVICES.map((s) => ({ url: `${base}/dienstleistungen/${s.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 })),
  ]
}
