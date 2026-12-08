/** "Come lavoriamo" page — Italian only for now. */
export const processPage = {
  metaTitle: "Come lavoriamo — Un interlocutore unico e una rete di partner selezionati",
  metaDescription:
    "Hub Servizi progetta, affida e coordina i servizi: un solo referente per il cliente, partner selezionati e abilitati, un ciclo in cinque fasi dalla richiesta alla chiusura.",
  eyebrow: "Come lavoriamo",
  title: "Un solo interlocutore, dalla richiesta alla chiusura.",
  lead: "Hub Servizi non produce direttamente i servizi: li progetta, li affida e li coordina. Tu hai un unico referente; l'esecuzione è affidata a partner selezionati e abilitati.",
  model: {
    eyebrow: "Il modello",
    title: "Tre ruoli, un unico punto di contatto.",
    columns: [
      {
        role: "Tu",
        title: "Il cliente",
        items: ["Esprimi l'esigenza", "Hai un unico referente", "Ricevi il servizio e gli aggiornamenti"],
      },
      {
        role: "Noi",
        title: "Hub Servizi",
        items: [
          "Analizziamo la richiesta",
          "Selezioniamo partner e soluzione",
          "Coordiniamo e controlliamo la qualità",
          "Ti assistiamo fino alla chiusura",
        ],
      },
      {
        role: "Partner",
        title: "Il partner",
        items: [
          "Esegue il servizio con propri mezzi e abilitazioni",
          "Rispetta gli standard concordati",
          "Aggiorna Hub Servizi sull'esecuzione",
        ],
      },
    ],
    flows: ["richiesta", "incarico"],
  },
  steps: {
    eyebrow: "Il ciclo del servizio",
    title: "Cinque fasi, uguali per ogni area.",
  },
  network: {
    eyebrow: "La rete di partner",
    title: "Partner diversi per ogni area. Gli stessi criteri per tutti.",
    lead: "Non pubblichiamo nomi e marchi: ti presentiamo il partner quando serve, all'interno della proposta.",
    byArea: [
      { area: "Mobility", items: ["Società di noleggio e di vendita di veicoli", "Operatori di noleggio e vendita di imbarcazioni"] },
      { area: "Real Estate", items: ["Agenzie immobiliari", "Società di traslochi", "Professionisti, come interior designer e tecnici"] },
      {
        area: "Logistic",
        items: ["NCC", "Società di trasporto", "Operatori di servizi logistici", "Operatori di voli privati, charter e trasferimenti nautici"],
      },
      {
        area: "Experience",
        items: ["Hotel", "Società di trasporti", "Agenzie di viaggio", "Società sportive", "Ristoranti e bar", "Guide turistiche"],
      },
    ],
    criteriaTitle: "Criteri di selezione",
    criteria: [
      { title: "Abilitazioni", text: "Possesso delle autorizzazioni richieste per l'attività svolta." },
      { title: "Standard qualitativi", text: "Mezzi, strutture e personale coerenti con una clientela premium." },
      { title: "Adesione agli standard Hub Servizi", text: "Tempi di risposta e aggiornamenti costanti sull'esecuzione." },
      { title: "Copertura territoriale", text: "Presenza sulle piazze in cui operiamo." },
    ],
    managementTitle: "Come gestiamo la rete",
    management: [
      { title: "Accordi chiari", text: "Con ogni partner definiamo standard di servizio scritti." },
      { title: "Più partner per categoria", text: "Per garantire continuità e disponibilità." },
      { title: "Valutazione periodica", text: "Basata sui riscontri dei clienti." },
    ],
  },
  faq: {
    eyebrow: "Domande frequenti",
    title: "In breve.",
    items: [
      {
        q: "Devo parlare con i partner?",
        a: "No. Il tuo interlocutore è sempre Hub Servizi: coordiniamo noi i partner e ti aggiorniamo sull'esecuzione.",
      },
      {
        q: "Chi esegue materialmente il servizio?",
        a: "Partner selezionati e abilitati, con propri mezzi, che rispettano gli standard concordati con noi.",
      },
      {
        q: "Cosa succede dopo la mia richiesta?",
        a: "Analizziamo l'esigenza, individuiamo il partner e ti inviamo una proposta. Procediamo solo dopo la tua conferma.",
      },
      {
        q: "In quali città operate?",
        a: "In Italia, con focus su Venezia, Milano, Roma e Brianza, e con un'estensione progressiva ad altre città.",
      },
    ],
  },
  closing: {
    title: "Mettici alla prova con la tua prossima richiesta.",
    text: "Scrivici cosa ti serve: ti rispondiamo con una proposta.",
    cta: { label: "Richiedi una proposta", href: "/contatti" },
  },
};
