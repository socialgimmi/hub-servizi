# HUB SERVIZI — sito web

Sito istituzionale e commerciale di **HUB SERVIZI S.r.l.** — *Servizi coordinati per il settore sportivo.*
Contenuti tratti esclusivamente dal Company Profile (dicembre 2026). Placeholder e punti aperti: vedi [`HANDOFF.md`](HANDOFF.md).

## Stack
- **Next.js 15** (App Router, TypeScript) — pagine pre-renderizzate statiche, un solo route handler (`/api/contact`). Deploy pensato per **Vercel**.
- **Tailwind CSS v4** con design token generati da un'unica fonte (`src/design/tokens.ts`).
- **Motion** (`motion/react`, caricato con `LazyMotion`) per selettore profili, timeline, transizioni di pagina e form; reveal allo scroll in CSS + IntersectionObserver.
- **next-intl** per il routing: italiano su `/`, inglese su `/en` (home, Experience e Contatti tradotti).
- **Zod** (solo server) per la validazione del form; **nodemailer** solo se `MAIL_PROVIDER=smtp`; **lucide-react** per le icone di interfaccia.
- Font **Outfit** + **Manrope** self-hosted (`src/fonts`, licenza OFL), nessuna richiesta a servizi terzi.

## Comandi
```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # build di produzione
npm start            # serve la build
npm run lint
npm run typecheck
npm run tokens       # rigenera tokens.css / theme.css / public/brand/tokens.{css,json}
```
Verifiche (con il server avviato su :3000; usano il Playwright/Chromium installato sulla macchina):
```bash
npm run verify:screens -- http://localhost:3000 screenshots   # screenshot 390/1440 px + errori console + overflow
npm run verify:a11y                                            # axe-core WCAG 2.2 AA su tutte le pagine
npm run verify:form                                            # E2E del form (richiede ALLOW_CONSOLE_MAILER=true o un provider)
npm run verify:lighthouse                                      # Lighthouse mobile sulle pagine principali
```

## Struttura
```
src/
  app/[locale]/…          pagine (home, 4 aree, come-lavoriamo, chi-siamo, contatti, legali, brand, 404) + opengraph-image
  app/api/contact/        endpoint del form (validazione Zod, honeypot, tempo minimo, rate-limit, invio email)
  app/sitemap.ts robots.ts icon.svg
  components/brand/       Logo, Arcs (motivo ad archi), logo-paths (vettoriale estratto dal PDF)
  components/sections/    sezioni della home e template delle pagine (AreaPage, PageHero, LegalPage…)
  components/forms/       ContactForm (guidato a 3 step + variante rapida)
  components/motion/      MotionProvider, RevealObserver, CursorFx, PageTransition
  components/illustrations/ AreaIcon (line-art per area), ItalyMap (mappa a punti), PhotoPlaceholder
  content/it, content/en  TUTTI i testi, tipizzati (content/types.ts)
  config/site.ts          dati societari e contatti (unico punto da modificare)
  design/tokens.ts        design token (fonte unica)
  lib/                    seo, json-ld, regole/schema form, mailer, rate-limit, og
public/brand/             logo SVG (pieno, chiaro, scuro), simbolo, favicon, tokens.css, tokens.json
scripts/                  build-tokens.ts, verify/*
```

## Modificare i contenuti
- **Testi**: `src/content/it/*.ts` (italiano) e `src/content/en/index.ts` (inglese). I tipi in `src/content/types.ts` segnalano campi mancanti in fase di build.
  - aree: `content/it/areas.ts` · home, form, interfaccia: `content/it/index.ts` · come lavoriamo: `content/it/process.ts` · chi siamo: `content/it/about.ts` · legali: `content/it/legal.ts`.
- **Dati societari, email, telefono, indirizzo, social**: solo in `src/config/site.ts`. I valori `[DA COMPLETARE]` vengono mostrati così come sono finché non li sostituisci; i social vuoti sono nascosti; i placeholder sono esclusi dal JSON-LD.
- **Tradurre una nuova pagina in inglese**: aggiungi i testi EN e il percorso in `translatedPaths` (`src/content/index.ts`). Le pagine non tradotte mostrano un avviso, sono `noindex` e restano fuori da sitemap e hreflang.
- **Colori/token**: modifica `src/design/tokens.ts`, poi `npm run tokens`.
- **Foto**: vedi [`IMAGES_TODO.md`](IMAGES_TODO.md).

## Variabili d'ambiente
Vedi [`.env.example`](.env.example). In sintesi:

| Variabile | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pubblico (canonical, sitemap, OG, JSON-LD). **Obbligatoria in produzione.** |
| `MAIL_PROVIDER` | `resend`, `smtp` o `console` (default). |
| `RESEND_API_KEY` | per `resend`. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | per `smtp`. |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | destinatario e mittente della notifica (il mittente deve essere un dominio verificato sul provider). |
| `ALLOW_CONSOLE_MAILER` | `true` solo per test: in produzione, senza provider, il form risponde con errore invece di perdere richieste. |

## Deploy su Vercel
1. Importa il repository su Vercel (framework rilevato: Next.js, nessuna configurazione extra).
2. Imposta le variabili d'ambiente (almeno `NEXT_PUBLIC_SITE_URL`, `MAIL_PROVIDER` e le relative chiavi).
3. Collega il dominio; verifica che `NEXT_PUBLIC_SITE_URL` corrisponda al dominio principale.
4. Dopo il deploy: invia una richiesta di prova dal form e controlla `/sitemap.xml` e `/robots.txt`.

Header di sicurezza (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options) in `next.config.ts`.

## Privacy e cookie
Nessun analytics, nessun cookie (nemmeno per la lingua): nessun banner necessario. Se in futuro si aggiunge un analytics, preferire una soluzione cookieless e privacy-friendly e aggiornare la Cookie Policy.
