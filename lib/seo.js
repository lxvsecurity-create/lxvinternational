import { ROUTES, SERVICE_SLUGS, href } from './i18n'

const SITE_NAME = 'LXV International Security Management'

export const META = {
  home: {
    de: { title: 'LXV International Security Management – Security Management Schweiz', description: 'LXV International Security Management: Premium Security Management in der Schweiz. Executive Protection, Objektschutz, Event Security, Secure Mobility, Sicherheitsberatung und operative Einsatzführung mit Schweizer Qualitätsanspruch.' },
    en: { title: 'LXV International Security Management – Security Management Switzerland', description: 'LXV International Security Management: premium security management in Switzerland. Executive protection, property security, event security, secure mobility, security consulting and operational leadership to Swiss standards of quality.' },
  },
  company: {
    de: { title: 'Unternehmen – Security Management mit Schweizer Qualitätsanspruch', description: 'LXV International Security Management ist ein Schweizer Sicherheitsunternehmen im Aufbau, das Sicherheitspersonal, operative Führung, Planung, Risikomanagement, Reporting und Qualitätskontrolle in einem integrierten System verbindet.' },
    en: { title: 'Company – Security Management to Swiss Standards', description: 'LXV International Security Management is a Swiss security company being built for the long term, combining security personnel, operational leadership, planning, risk management, reporting and quality control in one integrated system.' },
  },
  services: {
    de: { title: 'Dienstleistungen – Sicherheitsdienst & Security Management Schweiz', description: 'Sicherheitslösungen von LXV: Executive Protection, Objektschutz, Event Security, Secure Mobility, Risk & Security Consulting und Operational Security Management in der Schweiz.' },
    en: { title: 'Services – Security Services & Security Management Switzerland', description: 'Security solutions by LXV: executive protection, property security, event security, secure mobility, risk & security consulting and operational security management in Switzerland.' },
  },
  technology: {
    de: { title: 'Technologie – Digitale Security Infrastructure', description: 'LXV entwickelt schrittweise eine digitale Security Infrastructure, die Mitarbeitende, Einsätze, Standorte, Vorfälle, Rundgänge, Kommunikation, Dokumente und Reporting verbindet. Klar gekennzeichnet als im Aufbau.' },
    en: { title: 'Technology – Digital Security Infrastructure', description: 'LXV is progressively developing a digital security infrastructure connecting personnel, assignments, locations, incidents, patrols, communication, documents and reporting. Clearly marked as in development.' },
  },
  industries: {
    de: { title: 'Branchen – Sicherheitskonzepte für jede Umgebung', description: 'LXV entwickelt Sicherheitskonzepte für Corporate & Business, Private Clients & Family Offices, Luxury Hospitality, Real Estate, Events, Retail, Construction, Executive Mobility und institutionelle Umfelder in der Schweiz.' },
    en: { title: 'Industries – Security Concepts for Every Environment', description: 'LXV develops security concepts for corporate & business, private clients & family offices, luxury hospitality, real estate, events, retail, construction, executive mobility and institutional environments in Switzerland.' },
  },
  academy: {
    de: { title: 'LXV Academy – Ausbildung und Qualitätssystem', description: 'Die LXV Academy ist ein strukturiertes internes Ausbildungs- und Qualitätsframework: Deeskalation, Kommunikation, Service Excellence, operative Standards, Incident Management und Leadership. Im Aufbau.' },
    en: { title: 'LXV Academy – Training and Quality Framework', description: 'The LXV Academy is a structured internal training and quality framework: de-escalation, communication, service excellence, operational standards, incident management and leadership. In development.' },
  },
  founder: {
    de: { title: 'Founder – Luis Alberto Calderin de Flores', description: 'Luis Alberto Calderin de Flores, Founder & Strategic CEO von LXV International Security Management: operative Sicherheitsführung, Schichtleitung, Krisenintervention, Deeskalation, Ausbildung und Vision.' },
    en: { title: 'Founder – Luis Alberto Calderin de Flores', description: 'Luis Alberto Calderin de Flores, Founder & Strategic CEO of LXV International Security Management: operational security leadership, shift leadership, crisis intervention, de-escalation, training and vision.' },
  },
  careers: {
    de: { title: 'Karriere – Professionalität beginnt beim Team', description: 'Karriere bei LXV International Security Management: Security Personnel, Executive Protection, Chauffeurs, Operational Leadership, Administration und Specialists. Initiativbewerbung mit CV und Zertifikaten.' },
    en: { title: 'Careers – Professionalism Begins with the Team', description: 'Careers at LXV International Security Management: security personnel, executive protection, chauffeurs, operational leadership, administration and specialists. Unsolicited applications with CV and certificates.' },
  },
  contact: {
    de: { title: 'Kontakt – Vertraulich. Direkt. Persönlich.', description: 'Kontakt zu LXV International Security Management in Zürich: vertrauliche Sicherheitsanfragen, Beratung und erste Kontaktaufnahme per Telefon oder E-Mail.' },
    en: { title: 'Contact – Confidential. Direct. Personal.', description: 'Contact LXV International Security Management in Zurich: confidential security enquiries, consulting and an initial conversation by phone or email.' },
  },
  imprint: {
    de: { title: 'Impressum', description: 'Impressum von LXV International Security Management.', noindex: true },
    en: { title: 'Legal Notice', description: 'Legal notice of LXV International Security Management.', noindex: true },
  },
  privacy: {
    de: { title: 'Datenschutz', description: 'Datenschutzerklärung von LXV International Security Management.', noindex: true },
    en: { title: 'Privacy Policy', description: 'Privacy policy of LXV International Security Management.', noindex: true },
  },
}

/**
 * Build Next.js metadata for a page in a given language incl. canonical + hreflang alternates.
 * @param {'de'|'en'} lang
 * @param {string} key route key (see ROUTES) or 'service'
 * @param {object} [opts] { slug, title, description, image }
 */
export function buildMetadata(lang, key, opts = {}) {
  const m = opts.title ? { title: opts.title, description: opts.description } : META[key]?.[lang] || {}
  const dePath = key === 'service' ? href('de', 'service', opts.slug) : ROUTES[key]?.de || '/'
  const enPath = key === 'service' ? href('en', 'service', opts.slug) : ROUTES[key]?.en || '/en'
  const canonical = lang === 'en' ? enPath : dePath
  const isHome = key === 'home'
  return {
    title: isHome ? { absolute: m.title } : m.title,
    description: m.description,
    alternates: { canonical, languages: { de: dePath, en: enPath, 'x-default': dePath } },
    openGraph: {
      type: 'website',
      locale: lang === 'en' ? 'en_CH' : 'de_CH',
      alternateLocale: lang === 'en' ? 'de_CH' : 'en_CH',
      siteName: SITE_NAME,
      title: m.title,
      description: m.description,
      url: canonical,
      ...(opts.image ? { images: [{ url: opts.image }] } : {}),
    },
    ...(m.noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

export const serviceSlugsFor = (lang) => Object.keys(SERVICE_SLUGS).map((k) => ({ slug: SERVICE_SLUGS[k][lang] }))
