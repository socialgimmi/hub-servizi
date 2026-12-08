import type { Area, AreaSlug } from "../types";

export const areasIt: Record<AreaSlug, Area> = {
  mobility: {
    slug: "mobility",
    number: "01",
    name: "Mobility",
    subtitle: "Mobilità e automotive",
    summary: "Noleggio e compravendita di auto premium e luxury, veicoli di rappresentanza, nautica.",
    audienceShort: "Sportivi professionisti",
    highlights: [
      "Noleggio auto, anche luxury e supercar",
      "Compravendita di auto nuove e usate",
      "Veicoli di rappresentanza",
      "Imbarcazioni e yacht (complementare)",
    ],
    cta: "Scopri Mobility",
    page: {
      metaTitle: "Mobility — Noleggio e compravendita di auto premium e luxury",
      metaDescription:
        "Noleggio e compravendita di auto premium, luxury e supercar, veicoli di rappresentanza e nautica per sportivi professionisti. Un solo referente, consegna e ritiro coordinati.",
      title: "La tua auto, sempre nuova. Senza oneri di gestione.",
      lead: "Noleggio e compravendita di auto premium e luxury, veicoli di rappresentanza e, come servizio complementare, imbarcazioni e yacht. Tu scegli; al resto pensiamo noi.",
      audience: "Sportivi professionisti, con focus sul segmento premium e luxury.",
      need: "Disporre di vetture sempre nuove e prive di oneri di gestione: l'unico impegno è il canone.",
      delivery:
        "Raccogliamo le tue preferenze, selezioniamo l'offerta presso i partner e coordiniamo consegna e ritiro. Il veicolo è messo a disposizione dal partner.",
      services: [
        {
          title: "Automotive",
          badge: "Servizio principale",
          emphasis: "primary",
          items: [
            {
              title: "Noleggio auto, anche luxury e supercar",
              text: "Il modello che preferisci, con consegna e ritiro coordinati da noi.",
            },
            {
              title: "Compravendita di auto nuove e usate",
              text: "Ti affianchiamo nella scelta e seguiamo l'operazione con i partner.",
            },
            {
              title: "Veicoli di rappresentanza",
              text: "Vetture per gli spostamenti in cui conta anche l'immagine.",
            },
          ],
        },
        {
          title: "Nautica",
          badge: "Servizio complementare",
          emphasis: "secondary",
          items: [
            {
              title: "Imbarcazioni e yacht",
              text: "Noleggio e vendita per vacanze e tempo libero, con lo stesso referente.",
            },
          ],
        },
      ],
      outcome: "Guidi un'auto sempre nuova. Selezione, consegna e ritiro li coordiniamo noi.",
      partners: [
        "Società di noleggio e di vendita di veicoli",
        "Operatori di noleggio e vendita di imbarcazioni",
      ],
      closing: {
        title: "Dicci che auto vorresti guidare.",
        text: "Raccogliamo le tue preferenze e ti proponiamo l'offerta più adatta tra quelle dei nostri partner.",
        cta: { label: "Richiedi una proposta Mobility", href: "/contatti?profilo=sportivo&area=mobility" },
      },
    },
  },
  "real-estate": {
    slug: "real-estate",
    number: "02",
    name: "Real Estate",
    subtitle: "Relocation e gestione immobiliare",
    summary: "Ricerca della casa, assistenza in locazione e acquisto, relocation, arredo.",
    audienceShort: "Sportivi professionisti",
    highlights: [
      "Ricerca e selezione di immobili",
      "Assistenza in locazione e acquisto",
      "Trasferimenti e relocation",
      "Arredamento e interior design",
    ],
    cta: "Scopri Real Estate",
    page: {
      metaTitle: "Real Estate — Ricerca casa e relocation per sportivi professionisti",
      metaDescription:
        "Ricerca e selezione di immobili in locazione o acquisto, trasloco, relocation e arredo per sportivi professionisti in arrivo in una nuova città. Una casa pronta all'uso, un solo referente.",
      title: "Nuova squadra, nuova città. Una casa pronta all'uso.",
      lead: "Ricerca dell'immobile, assistenza in locazione e acquisto, trasloco e arredo: coordiniamo agenzie e professionisti e ti consegniamo una soluzione abitativa pronta all'uso.",
      audience:
        "Sportivi professionisti, in particolare al momento dell'arrivo in una nuova città per un cambio di squadra.",
      need: "Il trasferimento richiede, in tempi brevi, di trovare casa, organizzare il trasloco e arredare.",
      delivery:
        "Definiamo con te requisiti e tempi, coordiniamo agenzie immobiliari, traslocatori e professionisti, e ti consegniamo una soluzione abitativa pronta all'uso.",
      services: [
        {
          title: "Dalla ricerca alle chiavi",
          items: [
            {
              title: "Ricerca e selezione di immobili",
              text: "In locazione o in acquisto, sulla base dei requisiti e dei tempi che definiamo insieme.",
            },
            {
              title: "Assistenza completa in locazione e acquisto",
              text: "Tramite agenzie e professionisti partner, senza che tu debba coordinarli.",
            },
            {
              title: "Trasferimenti e relocation",
              text: "Organizziamo il trasloco e il trasferimento nella nuova città.",
            },
            {
              title: "Arredamento e interior design",
              text: "Per entrare in una casa già arredata e abitabile.",
            },
          ],
        },
      ],
      outcome: "Arrivi in città e la casa è pronta: trovata, sistemata e arredata.",
      partners: [
        "Agenzie immobiliari",
        "Società di traslochi",
        "Professionisti, come interior designer e tecnici",
      ],
      closing: {
        title: "Cambi città? Parliamone prima di partire.",
        text: "Raccontaci tempi e requisiti: ti proponiamo la soluzione e coordiniamo tutto fino alla consegna.",
        cta: { label: "Richiedi una proposta Real Estate", href: "/contatti?profilo=sportivo&area=real-estate" },
      },
    },
  },
  logistic: {
    slug: "logistic",
    number: "03",
    name: "Logistic",
    subtitle: "Logistica e viaggi",
    summary: "Logistica di squadra, matchday e trasferte.",
    audienceShort: "Società sportive",
    highlights: [
      "Shuttle service e car valet",
      "Organizzazione corriere",
      "Trasferte e ritiri",
      "Voli privati e charter",
    ],
    cta: "Scopri Logistic",
    page: {
      metaTitle: "Logistic — Logistica matchday e trasferte per società sportive",
      metaDescription:
        "Shuttle service, car valet, corriere e servizi ad hoc per il matchday; trasferte, ritiri, NCC, pullman, voli privati e charter per società sportive. Un'unica regia.",
      title: "Matchday e trasferte, con un'unica regia.",
      lead: "Supportiamo le società sportive nella gestione di flussi complessi di persone e mezzi: pianifichiamo con te, affidiamo l'esecuzione a operatori partner e coordiniamo i fornitori durante l'evento.",
      audience: "Società sportive e, in misura minore, singoli sportivi.",
      need: "Gestire flussi complessi di persone e mezzi, nel giorno della partita e in trasferta.",
      delivery:
        "Pianifichiamo il servizio con la società, ne affidiamo l'esecuzione a NCC, società di trasporto e operatori logistici partner e coordiniamo i fornitori durante l'evento.",
      services: [
        {
          title: "Logistica matchday",
          badge: "Focus principale",
          emphasis: "primary",
          items: [
            { title: "Shuttle service", text: "Navette per i flussi di persone nel giorno della partita." },
            { title: "Car valet", text: "Gestione delle vetture degli ospiti all'arrivo." },
            { title: "Organizzazione corriere", text: "Spedizioni e consegne legate all'evento." },
            {
              title: "Servizi logistici ad hoc",
              text: "Soluzioni costruite sulle esigenze specifiche di ogni evento.",
            },
          ],
        },
        {
          title: "Travel",
          badge: "Focus secondario",
          emphasis: "secondary",
          items: [
            { title: "Trasferimenti per trasferte e ritiri", text: "Spostamenti della squadra pianificati in anticipo." },
            { title: "NCC e pullman", text: "Mezzi con conducente per gruppi e delegazioni." },
            { title: "Voli privati e charter", text: "Per le trasferte in cui i tempi contano." },
            { title: "Trasferimenti nautici", text: "Quando la destinazione si raggiunge via acqua." },
          ],
        },
      ],
      outcome: "Il giorno della partita i flussi di persone e mezzi sono coordinati da un unico referente.",
      partners: [
        "NCC",
        "Società di trasporto",
        "Operatori di servizi logistici",
        "Operatori di voli privati, charter e trasferimenti nautici",
      ],
      closing: {
        title: "Pianifichiamo insieme il prossimo matchday.",
        text: "Raccontaci evento, numeri e tempi: ti proponiamo un piano e coordiniamo i fornitori sul campo.",
        cta: { label: "Richiedi una proposta Logistic", href: "/contatti?profilo=societa&area=logistic" },
      },
    },
  },
  experience: {
    slug: "experience",
    number: "04",
    name: "Experience",
    subtitle: "Esperienze sportive",
    summary: "Pacchetti turistici legati a premium experience sportive.",
    audienceShort: "Privati e aziende",
    highlights: [
      "Pacchetti di viaggio completi",
      "Visite esclusive allo stadio",
      "Hospitality, skybox e posti premium",
      "Meet & greet",
    ],
    cta: "Scopri Experience",
    page: {
      metaTitle: "Experience — Pacchetti di viaggio ed esperienze sportive premium",
      metaDescription:
        "Pacchetti di viaggio con esperienze sportive premium per privati e aziende: visite allo stadio e alle aree riservate, hospitality, skybox, meet & greet, academy e itinerari sulla storia del calcio.",
      title: "Lo sport da dentro. Esperienze difficili da organizzare da soli.",
      lead: "Pacchetti di viaggio costruiti attorno al mondo dello sport, per privati e aziende: stadio, aree riservate, hospitality e itinerari, con un solo referente dalla partenza al rientro.",
      audience:
        "Privati e aziende, con un'attenzione particolare a chi arriva dall'estero. Puoi rivolgerti a noi direttamente o tramite la tua agenzia di viaggio.",
      need: "Chi ama lo sport cerca più di un viaggio classico: vuole vivere esperienze esclusive, altrimenti inaccessibili o difficili da organizzare in autonomia.",
      delivery:
        "Componiamo il pacchetto grazie agli accordi con i partner e lo proponiamo in vendita diretta o tramite agenzie di viaggio.",
      services: [
        {
          title: "Il viaggio",
          items: [
            {
              title: "Pacchetti completi",
              text: "Trasporto, pernottamento, transfer, visite a città e monumenti e sport experience.",
            },
            {
              title: "Pacchetti su misura per aziende",
              text: "Per le aziende che ospitano clienti e collaboratori.",
            },
            {
              title: "Itinerari tematici sulla storia del calcio",
              text: "Percorsi costruiti attorno ai luoghi e alle storie del calcio.",
            },
          ],
        },
        {
          title: "L'esperienza",
          items: [
            {
              title: "Visite esclusive allo stadio",
              text: "Tour delle aree normalmente riservate al pubblico.",
            },
            { title: "Hospitality, skybox e posti premium", text: "Per vivere la partita dai posti migliori." },
            { title: "Meet & greet", text: "Occasioni di incontro, quando disponibili." },
            {
              title: "Centri sportivi e academy",
              text: "Visite a centri sportivi, academy e strutture di allenamento.",
            },
          ],
        },
      ],
      outcome: "Vivi il mondo dello sport da una prospettiva che da soli sarebbe difficile raggiungere.",
      note: "Disponibilità e contenuti di ogni esperienza vengono confermati in fase di proposta.",
      partners: [
        "Hotel",
        "Società di trasporti",
        "Agenzie di viaggio",
        "Società sportive",
        "Ristoranti e bar",
        "Guide turistiche",
      ],
      extra: {
        title: "Sei un'agenzia di viaggio?",
        text: "Le nostre esperienze sono disponibili anche tramite agenzie. Scrivici per costruire pacchetti dedicati ai tuoi clienti.",
        cta: { label: "Contattaci come agenzia", href: "/contatti?profilo=privato&area=experience" },
      },
      closing: {
        title: "Raccontaci l'esperienza che hai in mente.",
        text: "Per te, per la tua famiglia o per i tuoi ospiti: ti proponiamo un pacchetto e lo coordiniamo dall'inizio alla fine.",
        cta: { label: "Richiedi un'esperienza", href: "/contatti?profilo=privato&area=experience" },
      },
    },
  },
};
