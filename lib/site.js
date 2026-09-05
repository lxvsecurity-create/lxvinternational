export const SITE = {
  name: 'LXV International Security Management',
  shortName: 'LXV',
  claim: 'Integrierte Sicherheit. Operative Kontrolle. Schweizer Qualitätsanspruch.',
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || '',
  locale: 'de_CH',
  // PLACEHOLDER – vor Veröffentlichung ersetzen (siehe LAUNCH_CHECKLIST.txt)
  legalName: 'LXV International Security Management [Rechtsform folgt]',
  address: {
    street: '[Strasse und Nr. folgt]',
    zip: '[PLZ]',
    city: '[Ort]',
    country: 'Schweiz',
  },
  phone: '[Telefonnummer folgt]',
  email: '[E-Mail-Adresse folgt]',
  uid: '[UID folgt]',
  responsible: 'Luis Alberto Calderin de Flores',
}

export const NAV = [
  { href: '/', label: 'Startseite' },
  { href: '/unternehmen', label: 'Unternehmen' },
  { href: '/dienstleistungen', label: 'Dienstleistungen' },
  { href: '/technologie', label: 'Technologie' },
  { href: '/branchen', label: 'Branchen' },
  { href: '/academy', label: 'Academy' },
  { href: '/founder', label: 'Founder' },
  { href: '/karriere', label: 'Karriere' },
  { href: '/kontakt', label: 'Kontakt' },
]

export const IMAGES = {
  heroArchitecture: 'https://images.unsplash.com/photo-1480944657103-7fed22359e1d?auto=format&fit=crop&w=2400&q=80',
  highrise: 'https://images.unsplash.com/photo-1569169507605-f91e088ce91a?auto=format&fit=crop&w=2000&q=80',
  zurichNight: 'https://images.unsplash.com/photo-1550173069-8284c9b38ae1?auto=format&fit=crop&w=2000&q=80',
  zurichLake: 'https://images.unsplash.com/photo-1560463285-95cf267aa912?auto=format&fit=crop&w=2000&q=80',
  eventVenue: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=2000&q=80',
  network: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=2000&q=80',
  jet: '/images/jet-protection.jpg',
  mobility: '/images/secure-mobility.jpg',
  teamLobby: '/images/team-lobby.jpg',
  founder1: '/images/founder-1.jpg',
  founder2: '/images/founder-2.jpg',
  portrait1: '/images/team-portrait-1.jpg',
  portrait2: '/images/team-portrait-2.jpg',
  logo: '/images/logo-crest.png',
}
