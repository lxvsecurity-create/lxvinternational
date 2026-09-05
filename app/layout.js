import './globals.css'
import { Providers } from './providers'
import Navbar from '@/components/lxv/Navbar'
import Footer from '@/components/lxv/Footer'
import { SITE } from '@/lib/site'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'LXV International Security Management – Security Management Schweiz',
    template: '%s | LXV International Security Management',
  },
  description: 'LXV International Security Management: Premium Security Management in der Schweiz. Executive Protection, Objektschutz, Event Security, Secure Mobility, Sicherheitsberatung und operative Einsatzführung mit Schweizer Qualitätsanspruch.',
  keywords: ['Sicherheitsdienst Schweiz', 'Security Management Schweiz', 'Personenschutz Schweiz', 'Executive Protection Schweiz', 'Objektschutz Schweiz', 'Event Security Schweiz', 'VIP Security Schweiz', 'Chauffeur Service Schweiz', 'Sicherheitsberatung Schweiz'],
  openGraph: {
    type: 'website',
    locale: 'de_CH',
    siteName: SITE.name,
    title: 'LXV International Security Management',
    description: 'Integrierte Sicherheit. Operative Kontrolle. Schweizer Qualitätsanspruch.',
    images: [{ url: '/images/team-lobby.jpg', width: 1200, height: 630, alt: 'LXV International Security Management' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: { icon: '/icon.png' },
}

export const viewport = { themeColor: '#050505', width: 'device-width', initialScale: 1 }

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  alternateName: 'LXV',
  url: baseUrl,
  logo: `${baseUrl}/images/logo-crest.png`,
  slogan: SITE.claim,
  founder: { '@type': 'Person', name: 'Luis Alberto Calderin de Flores', jobTitle: 'Founder & Strategic CEO' },
  address: { '@type': 'PostalAddress', addressCountry: 'CH' },
  areaServed: { '@type': 'Country', name: 'Switzerland' },
  knowsAbout: ['Executive Protection', 'Objektschutz', 'Event Security', 'Secure Mobility', 'Sicherheitsberatung', 'Operational Security Management'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="de-CH" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lxv-gold focus:px-4 focus:py-2 focus:text-lxv-black">Zum Inhalt springen</a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
