import { siteConfig, PLACEHOLDER } from "@/config/site";

/** Legal drafts — Italian only. TO BE VALIDATED BY LEGAL COUNSEL before going live. */
export interface LegalDoc {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  sections: { title: string; paragraphs: string[] }[];
}

const holder = `${siteConfig.legalName}, sede legale in ${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city} (${siteConfig.address.provinceCode}), P. IVA ${siteConfig.company.vatNumber}`;

export const privacyDoc: LegalDoc = {
  metaTitle: "Privacy Policy",
  metaDescription: "Informativa sul trattamento dei dati personali raccolti tramite il sito di Hub Servizi.",
  title: "Privacy Policy",
  updated: `Ultimo aggiornamento: ${PLACEHOLDER}`,
  sections: [
    {
      title: "1. Titolare del trattamento",
      paragraphs: [
        `Il titolare del trattamento è ${holder}. Email: ${siteConfig.contact.email}. PEC: ${siteConfig.company.pec}.`,
      ],
    },
    {
      title: "2. Dati trattati",
      paragraphs: [
        "Dati forniti volontariamente tramite il modulo di contatto: nome e cognome, indirizzo email, numero di telefono (facoltativo), società o club di appartenenza (facoltativo), profilo, aree di interesse, città, tempistiche e testo del messaggio.",
        "Dati di navigazione: i sistemi informatici che fanno funzionare il sito acquisiscono, per la sola durata necessaria alla sicurezza e al corretto funzionamento del servizio, alcuni dati tecnici (ad esempio indirizzo IP e orario della richiesta). Il sito non utilizza strumenti di analisi statistica né di profilazione.",
      ],
    },
    {
      title: "3. Finalità e base giuridica",
      paragraphs: [
        "a) Rispondere alla tua richiesta e predisporre una proposta: base giuridica l'esecuzione di misure precontrattuali adottate su tua richiesta (art. 6.1.b GDPR).",
        "b) Garantire la sicurezza del sito e prevenire abusi del modulo di contatto: base giuridica il legittimo interesse del titolare (art. 6.1.f GDPR).",
      ],
    },
    {
      title: "4. Conferimento dei dati",
      paragraphs: [
        "Il conferimento dei dati contrassegnati come obbligatori è necessario per ricevere una risposta; il mancato conferimento impedisce di dare seguito alla richiesta.",
      ],
    },
    {
      title: "5. Destinatari",
      paragraphs: [
        `I dati sono trattati da personale autorizzato di ${siteConfig.legalName} e da fornitori che agiscono come responsabili del trattamento: fornitore di hosting del sito (${PLACEHOLDER}) e fornitore del servizio di invio email (${PLACEHOLDER}).`,
        "Qualora la tua richiesta richieda il coinvolgimento di un partner per l'esecuzione del servizio, i dati strettamente necessari saranno comunicati al partner solo dopo la tua conferma della proposta.",
      ],
    },
    {
      title: "6. Trasferimenti extra UE",
      paragraphs: [
        `Alcuni fornitori potrebbero trattare dati al di fuori dello Spazio Economico Europeo. In tal caso il trasferimento avviene sulla base di decisioni di adeguatezza o di clausole contrattuali standard. ${PLACEHOLDER}: verificare i fornitori effettivamente utilizzati.`,
      ],
    },
    {
      title: "7. Conservazione",
      paragraphs: [
        `I dati del modulo di contatto sono conservati per il tempo necessario a gestire la richiesta e, in assenza di un successivo rapporto contrattuale, per un periodo massimo di ${PLACEHOLDER} mesi.`,
      ],
    },
    {
      title: "8. Diritti dell'interessato",
      paragraphs: [
        `Puoi esercitare in qualsiasi momento i diritti previsti dagli artt. 15–22 GDPR (accesso, rettifica, cancellazione, limitazione, portabilità, opposizione) scrivendo a ${siteConfig.contact.email}.`,
        "Hai inoltre diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
      ],
    },
  ],
};

export const cookieDoc: LegalDoc = {
  metaTitle: "Cookie Policy",
  metaDescription: "Informazioni sull'uso di cookie e tecnologie simili sul sito di Hub Servizi.",
  title: "Cookie Policy",
  updated: `Ultimo aggiornamento: ${PLACEHOLDER}`,
  sections: [
    {
      title: "1. Nessun cookie di profilazione",
      paragraphs: [
        "Questo sito non installa cookie di profilazione, di marketing o di analisi statistica, né cookie di terze parti. Per questo motivo non viene mostrato alcun banner per la raccolta del consenso.",
      ],
    },
    {
      title: "2. Strumenti tecnici",
      paragraphs: [
        "Il sito non imposta cookie neppure per la scelta della lingua: la lingua è determinata dall'indirizzo della pagina (ad esempio /en per l'inglese).",
        "Il browser può memorizzare in cache file statici (caratteri, immagini, fogli di stile) per velocizzare la navigazione: si tratta di un meccanismo tecnico del browser, gestibile dalle sue impostazioni.",
      ],
    },
    {
      title: "3. Modifiche future",
      paragraphs: [
        "Se in futuro venissero introdotti strumenti di analisi o altri cookie non tecnici, questa informativa sarà aggiornata e, ove richiesto, sarà chiesto il tuo consenso preventivo con la possibilità di rifiutare in modo semplice.",
      ],
    },
    {
      title: "4. Contatti",
      paragraphs: [`Per qualsiasi domanda puoi scrivere a ${siteConfig.contact.email}.`],
    },
  ],
};

export const legalNotesDoc: LegalDoc = {
  metaTitle: "Note legali",
  metaDescription: "Dati societari e condizioni d'uso del sito di Hub Servizi.",
  title: "Note legali",
  updated: `Ultimo aggiornamento: ${PLACEHOLDER}`,
  sections: [
    {
      title: "1. Dati societari",
      paragraphs: [
        `${siteConfig.legalName} — ${siteConfig.company.status}.`,
        `Sede legale: ${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city} (${siteConfig.address.provinceCode}).`,
        `P. IVA e Codice fiscale: ${siteConfig.company.vatNumber} · REA: ${siteConfig.company.rea} · Capitale sociale: ${siteConfig.company.shareCapital}.`,
        `Email: ${siteConfig.contact.email} · PEC: ${siteConfig.company.pec}.`,
      ],
    },
    {
      title: "2. Natura del servizio",
      paragraphs: [
        `${siteConfig.legalName} organizza e coordina servizi la cui esecuzione è affidata a partner qualificati e abilitati. Le condizioni di ciascun servizio sono indicate nella proposta inviata al cliente. ${PLACEHOLDER}: verificare con il consulente l'inquadramento delle singole attività (ad esempio intermediazione immobiliare, noleggio veicoli, organizzazione di pacchetti turistici).`,
      ],
    },
    {
      title: "3. Proprietà intellettuale",
      paragraphs: [
        `Il marchio, il logo, i testi e gli elementi grafici del sito sono di proprietà di ${siteConfig.legalName} o utilizzati con autorizzazione. Ne è vietata la riproduzione senza consenso scritto.`,
      ],
    },
    {
      title: "4. Responsabilità",
      paragraphs: [
        "Le informazioni del sito hanno carattere generale e non costituiscono offerta al pubblico. Disponibilità, contenuti e condizioni dei servizi sono confermati solo nella proposta.",
      ],
    },
    {
      title: "5. Legge applicabile",
      paragraphs: [`Le presenti note sono regolate dalla legge italiana. Foro competente: ${PLACEHOLDER}.`],
    },
  ],
};
