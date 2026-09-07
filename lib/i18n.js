// Lightweight i18n for the LXV website: German (default, root paths) and English (/en/...).
// No external library – routes, slugs and UI strings are mapped here.

export const LANGS = ['de', 'en']
export const DEFAULT_LANG = 'de'

export const ROUTES = {
  home: { de: '/', en: '/en' },
  company: { de: '/unternehmen', en: '/en/company' },
  services: { de: '/dienstleistungen', en: '/en/services' },
  technology: { de: '/technologie', en: '/en/technology' },
  industries: { de: '/branchen', en: '/en/industries' },
  academy: { de: '/academy', en: '/en/academy' },
  founder: { de: '/founder', en: '/en/founder' },
  careers: { de: '/karriere', en: '/en/careers' },
  contact: { de: '/kontakt', en: '/en/contact' },
  imprint: { de: '/impressum', en: '/en/imprint' },
  privacy: { de: '/datenschutz', en: '/en/privacy' },
}

// key = canonical (German) service slug
export const SERVICE_SLUGS = {
  'executive-protection': { de: 'executive-protection', en: 'executive-protection' },
  'objektschutz': { de: 'objektschutz', en: 'property-security' },
  'event-security': { de: 'event-security', en: 'event-security' },
  'secure-mobility': { de: 'secure-mobility', en: 'secure-mobility' },
  'risk-security-consulting': { de: 'risk-security-consulting', en: 'risk-security-consulting' },
  'operational-security-management': { de: 'operational-security-management', en: 'operational-security-management' },
}

export const getLangFromPath = (pathname = '') => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'de')

export const canonicalServiceSlug = (slug) => Object.keys(SERVICE_SLUGS).find((k) => SERVICE_SLUGS[k].de === slug || SERVICE_SLUGS[k].en === slug) || null

export const href = (lang, key, slug) => {
  const l = LANGS.includes(lang) ? lang : DEFAULT_LANG
  if (key === 'service') {
    const c = canonicalServiceSlug(slug)
    return c ? `${ROUTES.services[l]}/${SERVICE_SLUGS[c][l]}` : ROUTES.services[l]
  }
  return ROUTES[key]?.[l] || ROUTES.home[l]
}

// Equivalent path in the other language, preserving the current page where possible.
export const switchLangPath = (pathname = '/', to = 'en') => {
  const from = getLangFromPath(pathname)
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (from === to) return clean
  for (const key of Object.keys(ROUTES)) {
    if (ROUTES[key][from] === clean) return ROUTES[key][to]
  }
  const base = `${ROUTES.services[from]}/`
  if (clean.startsWith(base)) {
    const c = canonicalServiceSlug(clean.slice(base.length))
    if (c) return href(to, 'service', c)
  }
  return ROUTES.home[to]
}

export const UI = {
  de: {
    nav: [
      { key: 'home', label: 'Startseite' },
      { key: 'company', label: 'Unternehmen' },
      { key: 'services', label: 'Dienstleistungen' },
      { key: 'technology', label: 'Technologie' },
      { key: 'industries', label: 'Branchen' },
      { key: 'academy', label: 'Academy' },
      { key: 'founder', label: 'Founder' },
      { key: 'careers', label: 'Karriere' },
      { key: 'contact', label: 'Kontakt' },
    ],
    skip: 'Zum Inhalt springen',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schliessen',
    mainNav: 'Hauptnavigation',
    langSwitch: 'Sprache wählen',
    cta: {
      nav: 'Vertrauliche Anfrage',
      consult: 'Sicherheitsberatung anfragen',
      discover: 'Leistungen entdecken',
      allServices: 'Alle Leistungen',
      founderMore: 'Mehr über den Founder',
      contact: 'Kontakt',
    },
    values: 'Sicherheit · Diskretion · Präzision · Vertrauen',
    footer: { company: 'Unternehmen', services: 'Dienstleistungen', legal: 'Rechtliches', academy: 'LXV Academy', poweredBy: 'Powered by' },
    inBuild: 'im Aufbau',
    targetEnv: 'Zielumgebung',
    layer: 'Ebene',
    notFound: { title: 'Seite nicht gefunden.', body: 'Die angeforderte Seite existiert nicht oder wurde verschoben.', cta: 'Zur Startseite' },
  },
  en: {
    nav: [
      { key: 'home', label: 'Home' },
      { key: 'company', label: 'Company' },
      { key: 'services', label: 'Services' },
      { key: 'technology', label: 'Technology' },
      { key: 'industries', label: 'Industries' },
      { key: 'academy', label: 'Academy' },
      { key: 'founder', label: 'Founder' },
      { key: 'careers', label: 'Careers' },
      { key: 'contact', label: 'Contact' },
    ],
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    mainNav: 'Main navigation',
    langSwitch: 'Select language',
    cta: {
      nav: 'Confidential Enquiry',
      consult: 'Request a Security Consultation',
      discover: 'Explore Services',
      allServices: 'All Services',
      founderMore: 'More about the Founder',
      contact: 'Contact',
    },
    values: 'Security · Discretion · Precision · Trust',
    footer: { company: 'Company', services: 'Services', legal: 'Legal', academy: 'LXV Academy', poweredBy: 'Powered by' },
    inBuild: 'in development',
    targetEnv: 'Target environment',
    layer: 'Layer',
    notFound: { title: 'Page not found.', body: 'The requested page does not exist or has been moved.', cta: 'Back to Home' },
  },
}

export const ui = (lang) => UI[lang] || UI.de
