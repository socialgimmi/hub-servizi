# Immagini da produrre — HUB SERVIZI

Il sito non usa foto scaricate da internet né volti o loghi di persone e club reali.
Ogni slot fotografico è oggi un **placeholder** (gradiente sabbia + archi + icona line-art dell'area),
riconoscibile nel codice dall'attributo `data-image-slot`.

## Linee guida generali
- Fotografia sobria, luce naturale, toni caldi coerenti con la palette sabbia/terra; niente saturazioni forti.
- Nessun volto riconoscibile senza liberatoria; nessun logo di club, sponsor o marchi automobilistici in evidenza.
- Formato di consegna: JPG o AVIF, lato lungo ≥ 2000 px, sRGB. Il sito li servirà con `next/image` (WebP/AVIF responsivi).
- Lasciare "aria" in basso a destra: gli archi del brand restano sovrapposti in quell'angolo.

## Slot attivi

| Slot (`data-image-slot`) | Pagina | Rapporto | Dimensione minima | Soggetto consigliato |
|---|---|---|---|---|
| `area-mobility-hero` | /mobility | 4:5 verticale | 1600×2000 | Auto luxury in un interno sobrio (garage di design o showroom minimale), dettaglio di carrozzeria, nessun marchio leggibile. |
| `area-real-estate-hero` | /real-estate | 4:5 verticale | 1600×2000 | Interno di appartamento arredato e pronto all'uso, luce del mattino, toni caldi; eventualmente chiavi su un mobile. |
| `area-logistic-hero` | /logistic | 4:5 verticale | 1600×2000 | Navetta/minibus scuro davanti all'ingresso di uno stadio o centro sportivo, scatto architettonico, nessun logo club. |
| `area-experience-hero` | /experience | 4:5 verticale | 1600×2000 | Stadio al tramonto, scatto architettonico dalle tribune o area hospitality vuota e curata. |

## Slot opzionali (non ancora nel layout)
| Uso | Rapporto | Soggetto |
|---|---|---|
| Hero home (fondo dietro gli archi) | 16:9 | Dettaglio architettonico di stadio, molto desaturato — da valutare: oggi l'hero è solo tipografico. |
| Chi siamo | 3:2 | Mestre/Venezia, scorcio architettonico contemporaneo. |
| Open Graph | 1200×630 | Già generate automaticamente con il brand (`opengraph-image.tsx`): sostituire solo se si vuole una foto. |

## Come sostituire un placeholder
In `src/components/sections/pages/AreaPage.tsx` sostituire `<PhotoPlaceholder … />` con:
```tsx
<Image src="/images/mobility-hero.jpg" alt="Descrizione sintetica della foto" width={1600} height={2000}
  sizes="(min-width:1024px) 28rem, 100vw" className="aspect-[4/5] w-full max-w-md rounded-md object-cover lg:ml-auto" priority />
```
mettendo il file in `public/images/`.
