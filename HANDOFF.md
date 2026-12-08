# HANDOFF — HUB SERVIZI

Cosa resta da completare prima della messa online, scelte fatte e punti da validare.

## 1. Placeholder da completare
Tutti in **`src/config/site.ts`**, salvo dove indicato. Sul sito compaiono come `[DA COMPLETARE]`.

| Dato | Dove compare | Note |
|---|---|---|
| Email di contatto | footer, contatti, legali, JSON-LD, destinatario form | oggi fittizia: `info@hubservizi.example` |
| Telefono (`phone` + `phoneHref` in formato E.164) | footer, contatti | con `phoneHref` vuoto il numero non è cliccabile |
| Indirizzo completo (via, CAP) | footer, contatti, legali, JSON-LD | città e provincia (Mestre, VE) sono già presenti |
| P. IVA / Codice fiscale | footer, note legali, JSON-LD | |
| REA, capitale sociale, PEC | note legali, privacy | |
| Profili social (LinkedIn, Instagram…) | footer, JSON-LD `sameAs` | vuoti = nascosti |
| Dominio definitivo | env `NEXT_PUBLIC_SITE_URL` | oggi `https://www.hubservizi.example` |
| Provider email e chiavi | env (vedi `.env.example`) | senza provider il form in produzione risponde con errore |
| Fornitori di hosting e invio email | `src/content/it/legal.ts` (privacy §5–6) | |
| Durata conservazione dati del form | `src/content/it/legal.ts` (privacy §7) | |
| Date "Ultimo aggiornamento" e foro competente | `src/content/it/legal.ts` | |
| Fotografie | 4 slot, vedi `IMAGES_TODO.md` | |

## 2. Contenuti del profilo volutamente NON pubblicati
Il profilo è un documento interno. Non compaiono sul sito:
- modello di ricavo (percentuale/commissione sul ricavo del partner), "come genera ricavi";
- flussi di incasso Modalità A / Modalità B;
- "asset light", struttura leggera, scalabilità territoriale come argomento verso investitori;
- quota spettante a Hub Servizi negli accordi quadro;
- roadmap di avvio (fasi 1–4).

Sono stati tradotti in benefici per il cliente: unico referente, nessun fornitore da gestire, tempi sotto controllo, riservatezza, puntualità, più partner per categoria (continuità), valutazione dei partner sui riscontri dei clienti.

## 3. Scelte e assunzioni
- **Registro**: "tu"; **accento**: rame (`#9A4E26` su chiaro, `#ECBF9F` su scuro); **claim hero**: "Servizi coordinati per il settore sportivo." (scelte confermate in fase di piano).
- Sottotitolo hero scritto a partire da Executive summary e Mission (il claim del profilo era quasi identico al claim scelto).
- **Indicatori** in home solo da dati del profilo: 4 aree, 1 referente, 5 fasi, 4 piazze di avvio.
- **Valori** in Chi siamo (puntualità, riservatezza, coordinamento, selezione) derivati da mission e criteri partner, non presenti come elenco nel profilo.
- **FAQ** in Come lavoriamo: risposte ricavate solo da fatti del profilo.
- Frasi aggiunte a scopo di chiarezza commerciale, da confermare: Experience — "Disponibilità e contenuti di ogni esperienza vengono confermati in fase di proposta" e il box "Sei un'agenzia di viaggio?" (il profilo prevede il canale agenzie); Come lavoriamo — "Non pubblichiamo nomi e marchi: ti presentiamo il partner quando serve, all'interno della proposta"; privacy — comunicazione dei dati al partner solo dopo conferma della proposta.
- **Brianza** in mappa: punto indicativo tra Monza e Lecco. La mappa è stilizzata, non cartografica.
- **Logo**: vettorializzato dal PNG del PDF (potrace + pulizia), fedele all'originale. Varianti: taupe, chiara, scura, solo "hub", favicon. Se esiste un file vettoriale originale del designer, sostituire i file in `public/brand/` e `src/components/brand/logo-paths.ts`.
- **Tipografia**: Outfit (titoli) + Manrope (testi). Il PDF usa un font di sistema tipo Lato: scelta più vicina al tondeggiante del logo.
- **Inglese**: tradotti home, Experience, Contatti e tutta l'interfaccia (menu, footer, form). Le altre pagine su `/en/...` mostrano il testo italiano con avviso, sono `noindex` e fuori da sitemap. Gli slug restano italiani anche in inglese (`/en/come-lavoriamo`).
- **Nessun cookie**: next-intl configurato senza rilevamento automatico della lingua e senza cookie, quindi nessun banner.
- **Contrasti**: le coppie testo/fondo approvate sono in `src/design/tokens.ts` e nella pagina `/brand`. Il taupe del logo (`#AA967B`) non si usa per testo piccolo su chiaro (2,5:1): per le label si usa `sand-700`.

## 4. Punti tecnici da sapere
- **CSP** con `script-src 'self' 'unsafe-inline'`: necessario per gli script inline di Next.js su pagine statiche (con un nonce tutte le pagine diventerebbero dinamiche). Nessuna origine esterna ammessa; Zod è configurato `jitless` per non usare `eval`. Se si aggiungono servizi esterni (analytics, mappe, video) va aggiornata la CSP in `next.config.ts`.
- **Rate limit** del form in memoria (5 richieste / 10 minuti per IP): su Vercel ogni istanza ha la sua memoria, quindi è "best effort". Per un limite rigoroso usare uno store condiviso (es. Upstash Redis).
- **Anti-spam**: honeypot + tempo minimo di compilazione (2,5 s) + controllo `Origin`. Valutare un captcha privacy-friendly solo se arriva spam.
- **Email**: il mittente (`CONTACT_FROM_EMAIL`) deve appartenere a un dominio verificato sul provider (SPF/DKIM).
- **Lighthouse**: misurato in locale con throttling simulato (vedi sezione 6); i valori su Vercel possono variare.

## 5. Punti legali da far validare dal consulente
- Privacy Policy, Cookie Policy e Note legali sono **bozze** (banner visibile in pagina): base giuridica, tempi di conservazione, responsabili del trattamento, trasferimenti extra UE.
- **Inquadramento delle attività** prima di pubblicizzarle: intermediazione immobiliare (Real Estate), noleggio/compravendita veicoli e imbarcazioni (Mobility), organizzazione e vendita di pacchetti turistici (Experience — può richiedere requisiti da tour operator/agenzia, fondo di garanzia, assicurazione), NCC e trasporto persone tramite terzi (Logistic).
- Uso di espressioni come "visite allo stadio", "aree riservate", "meet & greet", "skybox": verificare che i relativi accordi con società sportive siano in essere prima di promuoverli.
- Denominazione "S.r.l." mentre la società è in costituzione: il footer riporta "Società in fase di costituzione"; aggiornare a costituzione avvenuta.
- Diritti sul marchio/logo.

## 6. Stato delle verifiche (build di produzione, in locale)
- `npm run lint`, `npm run typecheck`, `npm run build`: senza errori né warning.
- **axe-core** (WCAG 2.2 AA + best practice), 15 pagine × 390/1440 px: 0 violazioni.
- **Form E2E**: 11/11 controlli (prefill da profilo/area, errori e `aria-invalid`, step, invio, selettore profilo → form rapido, honeypot, 422 su dati non validi).
- **Screenshot** a 360, 390, 768, 1024, 1440, 1920 px: nessun overflow orizzontale, nessun errore in console (unico 404 atteso sulla pagina inesistente).
- **Lighthouse mobile** (throttling simulato): Accessibilità, Best Practices e SEO 100 su tutte le pagine misurate; Performance 95–98 (home 92–97 a seconda del run, CLS 0). L'LCP simulato è 2,3–2,8 s; quello osservato è circa 0,35 s. Il primo run su un server appena avviato esce più basso.
- Script riproducibili in `scripts/verify/` (vedi README, sezione Comandi).
