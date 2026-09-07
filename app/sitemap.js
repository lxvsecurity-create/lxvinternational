import { ROUTES, SERVICE_SLUGS } from '@/lib/i18n'

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || ''
  const now = new Date()
  const entries = []
  for (const key of Object.keys(ROUTES)) {
    if (key === 'imprint' || key === 'privacy') continue
    const de = `${base}${ROUTES[key].de}`
    const en = `${base}${ROUTES[key].en}`
    const alternates = { languages: { de, en, 'x-default': de } }
    const priority = key === 'home' ? 1 : 0.7
    entries.push({ url: de, lastModified: now, changeFrequency: 'monthly', priority, alternates })
    entries.push({ url: en, lastModified: now, changeFrequency: 'monthly', priority, alternates })
  }
  for (const k of Object.keys(SERVICE_SLUGS)) {
    const de = `${base}${ROUTES.services.de}/${SERVICE_SLUGS[k].de}`
    const en = `${base}${ROUTES.services.en}/${SERVICE_SLUGS[k].en}`
    const alternates = { languages: { de, en, 'x-default': de } }
    entries.push({ url: de, lastModified: now, changeFrequency: 'monthly', priority: 0.8, alternates })
    entries.push({ url: en, lastModified: now, changeFrequency: 'monthly', priority: 0.8, alternates })
  }
  return entries
}
