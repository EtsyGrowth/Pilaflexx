# PILAFLEXX — Premium Pilates Brand Shop

**Domain:** [pilaflexx.com](https://pilaflexx.com)
**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind · Supabase · Stripe · Vercel
**Brand:** PilaFlexX · *Flexibel. Leicht. Effektiv.*

Vollständiger E-Commerce für ein einzelnes Hero-Produkt (PilaFlexX Pilates Board), mit Trainings-Bibliothek, Kunden-Konto, Admin-Dashboard und vollständigem Stripe-Flow.

---

## ✨ Was drin ist

- **Premium Storefront** (Apple/Tesla-inspired, dunkel/hell, dezente Violet-Akzente)
- **Produktseite** — Galerie, Sticky-ATC, Bundle-Upsell, Specs-Tabs, FAQ
- **Warenkorb** — Drawer + dedizierte `/warenkorb` Seite, persistent in `localStorage`
- **Stripe Checkout** — Card · Klarna · PayPal · Address-Collection · Promo-Codes
- **Stripe Webhook** — speichert bezahlte Bestellungen + Order-Items in Supabase
- **Training-Videos** — Public-Preview + Member-Only Sessions (auto-freigeschaltet nach Kauf)
- **Kunden-Konto** — Register, Login, Passwort-Reset, Bestellhistorie
- **Admin-Dashboard** (`/admin`) — Produkte · Bestellungen + Status · Videos · Bewertungen · Nachrichten
- **Kontakt-Formular** — speichert in `contact_messages`
- **Legal Pages** — Impressum, Datenschutz, AGB, Widerruf, Versand (Vorlagen)
- **SEO** — Metadata, OpenGraph, sitemap.xml, robots.txt
- **RLS** — vollständig vorbereitet (sicher per Default)

---

## 🚀 Setup in 6 Schritten

### 1. Repository klonen & Dependencies installieren
```bash
git clone <dein-repo> pilaflexx
cd pilaflexx
npm install
```

### 2. Supabase aufsetzen
1. Neues Projekt erstellen: <https://supabase.com/dashboard>
2. Im Dashboard → **SQL Editor** → Datei [`supabase/schema.sql`](./supabase/schema.sql) kopieren und ausführen.
   Das erstellt alle Tabellen, RLS-Policies, Trigger und Seed-Daten.
3. Settings → API → kopiere `URL`, `anon key` und `service_role key` in deine `.env.local`.

### 3. Stripe aufsetzen
1. <https://dashboard.stripe.com> → API-Keys kopieren.
2. Webhook hinzufügen:
   - URL: `https://pilaflexx.com/api/webhooks/stripe`
   - Event: `checkout.session.completed`
   - Webhook-Secret in `.env.local` als `STRIPE_WEBHOOK_SECRET`.
3. (Optional) Stripe Klarna + PayPal aktivieren → Settings → Payment methods.

### 4. Environment Variables
```bash
cp .env.example .env.local
# Werte ausfüllen
```

### 5. Lokale Entwicklung
```bash
npm run dev
# In zweitem Terminal — leitet Webhooks an localhost weiter:
npm run stripe:listen
```
→ <http://localhost:3000>

### 6. Admin-User anlegen
1. `/konto/register` aufrufen und ersten Account anlegen.
2. In Supabase SQL Editor:
   ```sql
   insert into admin_users (user_id, email, role)
   select id, email, 'owner' from auth.users where email = 'DEINE@EMAIL.de';
   ```
3. Jetzt ist `/admin` für dich freigeschaltet.

---

## 🌐 Deployment auf Vercel

1. Push zu GitHub (z.B. `gh repo create pilaflexx --public --source=.`).
2. <https://vercel.com> → New Project → Repo importieren.
3. Environment Variables aus `.env.local` in Vercel hinterlegen.
4. Domain `pilaflexx.com` verbinden → Vercel zeigt dir die DNS-Records.
5. Stripe Webhook-URL auf `https://pilaflexx.com/api/webhooks/stripe` umstellen.

---

## 📸 Produkt-Bilder

Lege deine echten Produktfotos in [`public/images/`](./public/images/README.md):
- `product-main.jpg`, `product-set.jpg`, `product-use.jpg`, `product-detail.jpg`, `og.jpg`

Die Komponenten linken sie automatisch.

---

## 📂 Struktur

```
src/
├── app/
│   ├── page.tsx                     ← Homepage
│   ├── produkt/[slug]/page.tsx      ← Produktseite
│   ├── warenkorb/page.tsx
│   ├── checkout/{success,cancel}/
│   ├── training/{page.tsx,[slug]/}  ← Video-Bibliothek + Detail
│   ├── konto/{page,login,register}/
│   ├── admin/                        ← Dashboard
│   ├── kontakt, impressum, datenschutz, agb, widerruf, versand
│   └── api/
│       ├── checkout/route.ts         ← Stripe-Session
│       ├── webhooks/stripe/route.ts  ← Order-Persistierung
│       └── contact/route.ts
├── components/{layout, home, product, cart, ui}/
├── lib/
│   ├── supabase/{client,server,admin}.ts
│   ├── stripe.ts, utils.ts, get-product.ts, seed-product.ts
├── store/cart.ts                     ← Zustand
├── types/index.ts
└── middleware.ts                     ← Auth-Schutz für /konto, /admin
supabase/schema.sql
```

---

## 🛒 Bestell-Flow End-to-End

1. Kunde fügt Board zum Warenkorb → CartDrawer öffnet.
2. *Zur Kasse* → `POST /api/checkout` erstellt Stripe Session.
3. Kunde zahlt auf Stripe-Hosted-Checkout.
4. Stripe sendet `checkout.session.completed` → Webhook speichert Order + Items in Supabase.
5. Kunde landet auf `/checkout/success` (Warenkorb wird geleert).
6. Bestellung erscheint sofort in:
   - **`/konto`** (für den Käufer)
   - **`/admin/bestellungen`** (für dich)
7. Nach `status = paid` schaltet sich automatisch der Zugriff auf alle Trainings-Videos frei.

---

## 🛡️ Sicherheit

- **Service-Role-Key** wird **nur** im Webhook (Server-Only) verwendet.
- Alle Tabellen haben RLS aktiviert mit expliziten Policies.
- Admin-Route `/admin` ist via Middleware **doppelt** geschützt (Auth + `admin_users` Check).
- Form-Validation, Längen-Limits, Email-Validation auf API-Routen.

---

## 📝 Vor dem Go-Live

- [ ] Platzhalter in `impressum`, `datenschutz`, `agb`, `widerruf` durch echte Daten ersetzen.
- [ ] Anwaltliche Prüfung der Rechtstexte (Pflicht in DE/AT/CH).
- [ ] Echte Produktfotos in `public/images/` hochladen.
- [ ] Stripe von Test- auf Live-Mode umstellen + neuen Webhook-Secret einsetzen.
- [ ] Supabase: prüfen ob Test-Daten gelöscht sind.
- [ ] OG-Image (`/images/og.jpg`, 1200×630) hochladen.
- [ ] DNS für pilaflexx.com auf Vercel zeigen.
- [ ] Erste echte Admin-User in `admin_users` eintragen.

---

## 🧱 Brand-Identität (Kurzfassung)

| Element       | Wert                                              |
| ------------- | ------------------------------------------------- |
| Name          | **PILAFLEXX**                                      |
| Wortmarke     | pilaflex**x** (das X in Brand-Violet)              |
| Tagline       | *Flexibel · Leicht · Effektiv*                     |
| Stimme        | klar, ehrlich, hochwertig — kein Druckverkauf      |
| Primärfarben  | Ink #070708 · Bone #FAFAF7 · Violet #5F4391        |
| Akzentfarbe   | Glow #B69BE0                                       |
| Schrift       | Space Grotesk (Display) · Inter (Body)             |

**Sprachregeln (Copy):**
- Kein "10.000+ Kunden", keine erfundenen Statistiken.
- Kein Fake-Countdown.
- Kein "schmilzt 12kg in 4 Wochen".
- Stattdessen: ehrliche Funktionsbeschreibung, konkrete Specs, glaubwürdige Reviews verifizierter Käufer.

---

## 📞 Support

hallo@pilaflexx.com
