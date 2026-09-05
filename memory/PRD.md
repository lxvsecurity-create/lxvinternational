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
