# LXV International Security Management – Website PRD

## Ziel
Premium-Corporate-Website (Deutsch) für ein Schweizer Security-Management-Unternehmen. Positionierung: "LXV managt Sicherheitsoperationen" statt "stellt Wachpersonal". Ästhetik: Swiss Private Banking, dunkel (#050505), subtile Goldakzente (#D4AF37).

## Umsetzung (Stand: MVP fertig)
- **Stack**: Next.js 15 (App Router, JS), Tailwind, MongoDB, lucide-react.
- **Seiten (17)**: /, /unternehmen, /dienstleistungen, /dienstleistungen/[6 slugs], /technologie, /branchen, /academy, /founder, /karriere, /kontakt, /impressum, /datenschutz + /admin, sitemap.xml, robots.txt, 404.
- **Komponenten** (`components/lxv/`): Navbar (sticky, mobile overlay), Footer, Hero, PageHeader, SectionHeader, ServiceCard, IndustryCard, SecuritySystem (interaktives Diagramm), TechnologyDashboard (Konzept-Mockup, "im Aufbau"), FounderSection, CTASection, ContactForm, CareerForm, Reveal (Scroll-Reveal).
- **Content-Layer**: `lib/content.js` (alle deutschen Texte, Services, Branchen, Founder), `lib/site.js` (SITE-Platzhalter, NAV, IMAGES).
- **Backend** (`app/api/[[...path]]/route.js`): POST /api/contact, POST /api/careers (multipart, Dateien in UPLOAD_DIR), Admin-Endpunkte mit ADMIN_KEY (inquiries, applications, stats, PATCH status, DELETE, files download).
- **SEO**: Metadata pro Seite, OG, Organization/Service/Person JSON-LD, Sitemap, Robots.
- **Assets**: Kunden-Bilder in /public/images (Founder, Team, Jet, Limousine, Lobby, Wappen-Logo); Unsplash für Architektur/Zürich.

## Entscheidungen des Kunden
- Founder-Foto = zweites Upload (Portrait vor schwarzem Hintergrund, Brille, Anzug) → /public/images/founder-1.jpg & founder-2.jpg (ersetzt ursprüngliches Foto). Löwenwappen = Logo, klein/subtil. Formulare -> DB + Admin-Inbox (kein E-Mail). Firmenangaben = Platzhalter (siehe LAUNCH_CHECKLIST.txt).

## Backlog / Ideen
- E-Mail-Benachrichtigungen (Resend), Spam-Schutz, mehrsprachig (EN/FR), Cookie-freies Analytics.

## Update: Kontakt + DE/EN (Sept 2026)
- Reale Kontaktdaten: Zürich, Schweiz · +41 76 392 11 89 (tel:+41763921189) · info@lxvinternational.com. Keine Strasse/PLZ/UID (nicht erfunden).
- Kontaktformular STATISCH: Client-side Gmail-Compose (view=cm&fs=1, to/su/body, encodeURIComponent, _blank noopener) + mailto-Fallback. Keine Speicherung, kein Backend. Status-Text "E-Mail wurde vorbereitet" (kein "gesendet").
- Bilingual: DE = Root-Pfade, EN = /en/* mit englischen Slugs (lib/i18n.js: ROUTES, SERVICE_SLUGS, switchLangPath). Sprachschalter DE | EN in Navbar (Desktop + Mobile), erhält aktuelle Seite. hreflang/canonical via lib/seo.js buildMetadata; Sitemap DE+EN.
- Architektur: components/pages/* = geteilte Seitenkomponenten mit lang-Prop; app/*/page.js (DE) und app/en/*/page.js (EN) sind dünne Wrapper. Inhalte in lib/content.js (DE+EN).
- Karriere-Formular weiterhin Backend (/api/careers) + Admin. /api/contact bleibt vorhanden, wird vom Frontend nicht mehr genutzt.
