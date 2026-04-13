# Architettura di "IronClub"

Questo documento descrive l'architettura tecnica e di design per il sito web premium di una palestra, "IronClub". L'obiettivo è creare una presenza online drammatica e motivazionale che rifletta l'alta qualità dei servizi offerti.

---

## 1. Panoramica

### Obiettivo dell'App
Creare un sito web vetrina per "IronClub", una palestra italiana di fascia alta. L'obiettivo principale è attrarre nuovi membri, presentare l'ambiente esclusivo e i servizi offerti, e fungere da punto di contatto primario per potenziali clienti. Il sito dovrà trasmettere un senso di forza, dedizione e lusso nel mondo del fitness.

### Target Utente
*   **Appassionati di fitness:** Persone seriamente motivate a raggiungere i propri obiettivi fisici.
*   **Clientela premium:** Utenti che cercano un ambiente di allenamento superiore, attrezzature all'avanguardia e coaching esperto.
*   **Residenti locali:** Individui nelle vicinanze della palestra che cercano una soluzione di allenamento di alta qualità.
*   **Professionisti:** Persone con disponibilità economica e tempo limitato che valorizzano l'efficienza e l'eccellenza.

### Value Proposition
"IronClub" offre un'esperienza di allenamento senza pari in Italia, combinando:
1.  **Ambiente Esclusivo:** Strutture moderne, attrezzature di ultima generazione e un design interno che ispira disciplina e performance.
2.  **Coaching di Élite:** Istruttori certificati e personal trainer altamente qualificati dedicati a massimizzare il potenziale di ogni membro.
3.  **Community Dedicata:** Un network di individui con la stessa mentalità, focalizzati sul miglioramento personale e sul supporto reciproco.
4.  **Programmi Personalizzati:** Percorsi di allenamento e nutrizione su misura per ogni esigenza, dal bodybuilding al recupero funzionale.
5.  **Tecnologia Innovativa:** Integrazione delle ultime tecnologie per monitoraggio performance e analisi biometrica.

---

## 2. Design System

Il design system di IronClub è costruito su un tema scuro e drammatico, con una tipografia audace per trasmettere forza e serietà.

### Palette Colori (HEX)
*   **--color-primary-dark:** `#1A1A1A` (Nero Profondo - Sfondo principale)
*   **--color-secondary-dark:** `#2C2C2C` (Grigio Scuro - Sfondi secondari, carte)
*   **--color-accent-red:** `#E63946` (Rosso Acceso - Azioni principali, highlight)
*   **--color-accent-gold:** `#FFD700` (Oro - Elementi premium, hover, icone speciali)
*   **--color-text-light:** `#E0E0E0` (Grigio Chiaro - Testo principale)
*   **--color-text-secondary:** `#A0A0A0` (Grigio Medio - Testo secondario, descrizioni)
*   **--color-success:** `#28A745` (Verde - Messaggi di successo)
*   **--color-error:** `#DC3545` (Rosso - Messaggi di errore)

### Font Google
*   **Headings (Titoli):** `Montserrat` (Bold, ExtraBold, Black) - Stile forte e moderno.
    *   Esempio import: `@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&display=swap');`
*   **Body (Corpo del testo):** `Inter` (Regular, Medium, SemiBold) - Elevata leggibilità e aspetto contemporaneo.
    *   Esempio import: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');`

### Spaziatura
Utilizzeremo una scala di spaziatura modulare basata su multipli di `4px` per coerenza.
*   `--spacing-xs`: `4px`
*   `--spacing-sm`: `8px`
*   `--spacing-md`: `16px`
*   `--spacing-lg`: `24px`
*   `--spacing-xl`: `48px`
*   `--spacing-xxl`: `80px` (Utilizzato per il padding verticale delle sezioni principali)
*   `--spacing-3xl`: `120px`

### Border-Radius
Angoli leggermente arrotondati per un look moderno ma deciso.
*   `--border-radius-sm`: `4px` (Per elementi piccoli, input)
*   `--border-radius-md`: `8px` (Per bottoni, card)
*   `--border-radius-lg`: `12px` (Per elementi più grandi, sezioni specifiche)

---

## 3. Pagine e Route

Il sito sarà principalmente una single-page application con sezioni ancorate, ma avrà alcune pagine legali dedicate.

*   **`/` (Home Page):** La pagina principale contenente tutte le sezioni descritte di seguito, navigabili tramite anchor link dalla Navbar.
    *   `#hero`: Sezione di benvenuto
    *   `#features`: Punti di forza della palestra
    *   `#stats`: Statistiche e traguardi
    *   `#pricing`: Piani di abbonamento
    *   `#testimonials`: Testimonianze dei clienti
    *   `#faq`: Domande frequenti
    *   `#contact`: Modulo di contatto e informazioni
*   **`/privacy` (Privacy Policy):** Pagina informativa sulla gestione dei dati personali.
*   **`/termini` (Termini e Condizioni):** Pagina che descrive i termini di servizio e le condizioni d'uso.
*   **`/404` (Pagina Non Trovata):** Pagina di errore standard per URL inesistenti.

---

## 4. Componenti Principali

Elenco dei componenti chiave con il loro scopo e le props principali.

1.  **`Navbar`**
    *   **Scopo:** Barra di navigazione fissa in alto. Contiene il logo, i link alle sezioni principali della pagina, e una CTA.
    *   **Props:**
        *   `logoSrc: string` (Percorso immagine logo)
        *   `navItems: { label: string, href: string }[]` (Array di link di navigazione)
        *   `ctaLabel: string` (Testo della CTA)
        *   `ctaHref: string` (Link della CTA)

2.  **`Button`**
    *   **Scopo:** Componente riutilizzabile per bottoni interattivi con vari stili.
    *   **Props:**
        *   `variant: 'primary' | 'secondary' | 'ghost'` (Stile del bottone)
        *   `size: 'sm' | 'md' | 'lg'` (Dimensione del bottone)
        *   `children: ReactNode` (Contenuto testuale o icona)
        *   `onClick?: () => void` (Handler del click)
        *   `href?: string` (Se il bottone agisce come link)
        *   `type?: 'button' | 'submit' | 'reset'` (Tipo HTML del bottone)

3.  **`SectionHeader`**
    *   **Scopo:** Componente standard per i titoli e sottotitoli delle sezioni.
    *   **Props:**
        *   `title: string` (Titolo H2 principale della sezione)
        *   `subtitle?: string` (Testo descrittivo sotto il titolo)
        *   `align: 'left' | 'center' | 'right'` (Allineamento del testo)

4.  **`HeroSection`**
    *   **Scopo:** La prima sezione della homepage, accoglie l'utente con un impatto visivo e un messaggio forte.
    *   **Props:**
        *   `title: string` (Titolo principale H1)
        *   `subtitle: string` (Breve descrizione d'impatto)
        *   `ctaLabel: string` (Testo del bottone di call-to-action)
        *   `ctaHref: string` (Link del bottone CTA)
        *   `backgroundImage: string` (URL dell'immagine di sfondo drammatica)

5.  **`FeaturesSection`**
    *   **Scopo:** Presenta i punti di forza e i servizi distintivi della palestra.
    *   **Props:**
        *   `features: { icon: ReactNode, title: string, description: string }[]` (Array di feature da visualizzare)

6.  **`StatsSection`**
    *   **Scopo:** Mostra numeri e statistiche significative per costruire fiducia e autorevolezza.
    *   **Props:**
        *   `stats: { value: string, label: string }[]` (Array di statistiche)

7.  **`PricingSection`**
    *   **Scopo:** Dettaglia i piani di abbonamento disponibili.
    *   **Props:**
        *   `plans: { name: string, price: string, frequency: string, benefits: string[], ctaLabel: string }[]` (Array di piani con dettagli)

8.  **`TestimonialsSection`**
    *   **Scopo:** Mostra recensioni e testimonianze positive dei membri.
    *   **Props:**
        *   `testimonials: { quote: string, author: string, role: string, avatarSrc: string }[]` (Array di testimonianze)

9.  **`FAQSection`**
    *   **Scopo:** Risponde alle domande più comuni in un formato espandibile (accordion).
    *   **Props:**
        *   `faqItems: { question: string, answer: string }[]` (Array di domande e risposte)

10. **`ContactSection`**
    *   **Scopo:** Fornisce un modulo di contatto e informazioni utili come indirizzo, telefono, email e orari.
    *   **Props:**
        *   `address: string`
        *   `phone: string`
        *   `email: string`
        *   `openingHours: string[]`
        *   `mapEmbedUrl?: string` (URL per l'embed di Google Maps)

11. **`FormInput` / `FormTextarea`**
    *   **Scopo:** Campi riutilizzabili per il modulo di contatto, con gestione dello stato e validazione.
    *   **Props:**
        *   `label: string`
        *   `name: string`
        *   `type?: string` (Per `FormInput`)
        *   `placeholder?: string`
        *   `value: string`
        *   `onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void`
        *   `error?: string` (Messaggio di errore di validazione)

12. **`Footer`**
    *   **Scopo:** Piè di pagina con logo, navigazione secondaria (pagine legali), link social e copyright.
    *   **Props:**
        *   `logoSrc: string`
        *   `socialLinks: { icon: ReactNode, href: string }[]`
        *   `legalLinks: { label: string, href: string }[]`
        *   `copyrightText: string`

---

## 5. Gestione Stato

Per un sito web vetrina come "IronClub", l'approccio alla gestione dello stato sarà mirato alla semplicità e all'efficienza.

*   **Stato Locale dei Componenti (React `useState`):**
    *   Utilizzato per gestire lo stato interno di singoli componenti, come la visibilità di un menu mobile nella `Navbar`, lo stato espanso/collassato degli accordion nella `FAQSection`, o i valori dei campi di input e i messaggi di errore/successo nel `ContactSection`.

*   **Stato del Form (`useState`):**
    *   Il modulo di contatto sarà gestito tramite `useState` per ogni campo input (nome, email, messaggio). La validazione verrà eseguita client-side prima dell'invio e i messaggi di feedback (errore/successo) verranno anch'essi gestiti tramite `useState`.

*   **Assenza di Gestione Stato Globale Complessa:**
    *   Per questo tipo di applicazione, soluzioni come `Zustand` o `Redux` sono eccessive. Non ci sono stati complessi da condividere tra componenti profondamente annidati o logica di business complessa che giustifichi un store globale.
    *   `React Context` potrebbe essere considerato solo se si introducesse un tema dinamico (chiaro/scuro) o una lingua dinamica, ma non è richiesto dall'attuale scope.

---

## 6. API e Dati

Il sito sarà prevalentemente statico, con l'unica interazione dinamica rappresentata dal modulo di contatto.

### Endpoint API
*   **Contatto (Invio Modulo):**
    *   **Endpoint:** `/api/contact` (o un servizio di terze parti come Formspree, Netlify Forms, etc. per semplicità)
    *   **Metodo HTTP:** `POST`
    *   **Scopo:** Ricevere i dati del modulo di contatto e inoltrarli (es. via email all'amministrazione della palestra).
    *   **Struttura Richiesta (JSON):**
        ```json
        {
          "name": "Mario Rossi",
          "email": "mario.rossi@example.com",
          "phone": "+393331234567", // Opzionale
          "message": "Vorrei maggiori informazioni sui vostri abbonamenti premium."
        }
        ```
    *   **Struttura Risposta (Successo - JSON):**
        ```json
        {
          "status": "success",
          "message": "Grazie per il tuo messaggio! Ti risponderemo al più presto."
        }
        ```
    *   **Struttura Risposta (Errore - JSON):**
        ```json
        {
          "status": "error",
          "message": "Si è verificato un errore durante l'invio. Riprova più tardi."
        }
        ```
        (Codice HTTP 400/500)

### Dati (Mock/Hardcoded)
Tutti i dati per le sezioni (Features, Stats, Pricing, Testimonials, FAQ) saranno inizialmente hardcoded direttamente nei componenti o in file JSON locali (es. `src/data/content.json`) per semplicità e prestazioni.

#### Esempio `src/data/content.json`

```json
{
  "hero": {
    "title": "IronClub: Forgia il Tuo Destino",
    "subtitle": "L'eccellenza nell'allenamento premium. Dove la forza incontra la determinazione.",
    "ctaLabel": "Scopri i Piani",
    "ctaHref": "#pricing",
    "backgroundImage": "/images/hero-bg.jpg"
  },
  "features": [
    {
      "icon": "💪",
      "title": "Attrezzature di Ultima Generazione",
      "description": "Solo il meglio per le tue performance, dalle macchine isotoniche ai pesi liberi."
    },
    {
      "icon": "🧠",
      "title": "Coaching Personalizzato",
      "description": "Istruttori esperti dedicati al tuo successo e alla tua evoluzione."
    },
    {
      "icon": "💎",
      "title": "Ambiente Esclusivo",
      "description": "Allenati in un'atmosfera premium, stimolante e priva di distrazioni."
    }
  ],
  "stats": [
    { "value": "15+", "label": "Anni di Esperienza" },
    { "value": "300+", "label": "Membri Soddisfatti" },
    { "value": "50+", "label": "Certificazioni Istruttori" }
  ],
  "pricingPlans": [
    {
      "name": "Base",
      "price": "€59",
      "frequency": "al mese",
      "benefits": ["Accesso Sala Pesi", "Scheda Allenamento Base"],
      "ctaLabel": "Inizia Ora"
    },
    {
      "name": "Premium",
      "price": "€89",
      "frequency": "al mese",
      "benefits": ["Tutto del Piano Base", "Accesso Corsi Illimitato", "1 Consulenza PT/Mese"],
      "ctaLabel": "Il più Scelto"
    },
    {
      "name": "Elite",
      "price": "€149",
      "frequency": "al mese",
      "benefits": ["Tutto del Piano Premium", "Programma PT Personalizzato", "Consulenza Nutrizionale"],
      "ctaLabel": "Massimizza i Risultati"
    }
  ],
  "testimonials": [
    {
      "quote": "IronClub ha trasformato il mio approccio al fitness. Professionalità e risultati garantiti!",
      "author": "Marco Bianchi",
      "role": "Membro Attivo",
      "avatarSrc": "/images/avatar-marco.jpg"
    },
    {
      "quote": "Un ambiente stimolante con attrezzature top. Non potrei chiedere di meglio per i miei allenamenti.",
      "author": "Laura Verdi",
      "role": "Atleta CrossFit",
      "avatarSrc": "/images/avatar-laura.jpg"
    }
  ],
  "faqItems": [
    {
      "question": "Quali sono gli orari di apertura?",
      "answer": "Siamo aperti dal Lunedì al Venerdì dalle 6:00 alle 22:00, Sabato dalle 8:00 alle 18:00 e Domenica dalle 9:00 alle 13:00."
    },
    {
      "question": "Offrite lezioni di prova?",
      "answer": "Sì, offriamo una lezione di prova gratuita per tutti i nuovi iscritti. Contattaci per prenotare!"
    }
  ],
  "contactInfo": {
    "address": "Via della Forza, 10, 20100 Milano MI",
    "phone": "+39 02 1234567",
    "email": "info@ironclub.it",
    "openingHours": [
      "Lunedì-Venerdì: 6:00 - 22:00",
      "Sabato: 8:00 - 18:00",
      "Domenica: 9:00 - 13:00"
    ],
    "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12345.6789!2d9.123456!3d45.678901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDXCsDQwJzM1LjMiTiA5wrAwNScxMy41IkU!5e0!3m2!1sit!2sit!4v1678901234567!5m2!1sit!2sit"
  },
  "footer": {
    "copyrightText": "© 2024 IronClub. Tutti i diritti riservati."
  }
}
```

---

## 7. Ordine di Implementazione

Questo è un piano numerato step-by-step per la costruzione dell'applicazione.

1.  **Setup del Progetto:**
    *   Inizializzazione di un progetto React (es. con Next.js per SSR/SSG e routing).
    *   Configurazione di Tailwind CSS per uno sviluppo rapido e coerente del UI.

2.  **Definizione del Design System:**
    *   Creazione dei file CSS globali o `tailwind.config.js` per definire variabili CSS per colori, font, spaziatura e border-radius come specificato nella sezione 2.
    *   Importazione dei font Google `Montserrat` e `Inter`.

3.  **Componenti UI di Base:**
    *   Implementazione del componente `Button` con le varianti `primary`, `secondary`, `ghost` e diverse dimensioni.
    *   Creazione di un componente `Card` generico per elementi riquadrati.
    *   Sviluppo del componente `SectionHeader` per i titoli delle sezioni.

4.  **Layout Globale:**
    *   Creazione del componente `Navbar` con logo, link di navigazione e CTA. Posizionamento fisso in alto.
    *   Implementazione del componente `Footer` con logo, link legali, social media e copyright.

5.  **Struttura Dati Mock:**
    *   Creazione del file `src/data/content.json` o moduli JS con i dati mock per tutte le sezioni del sito.

6.  **Sviluppo delle Sezioni Principali (con dati mock):**
    *   **`HeroSection`:** Layout visivo d'impatto, titolo, sottotitolo, CTA e immagine di sfondo.
    *   **`FeaturesSection`:** Griglia o slider per presentare le caratteristiche principali.
    *   **`StatsSection`:** Visualizzazione dei numeri chiave con animazioni semplici (contatori se il tempo lo permette).
    *   **`PricingSection`:** Layout a carte per i piani di abbonamento con i dettagli e le CTA.
    *   **`TestimonialsSection`:** Componente slider o griglia di card per le testimonianze.
    *   **`FAQSection`:** Implementazione di un componente accordion per le domande e risposte.
    *   **`ContactSection`:** Layout della sezione con testo informativo, indirizzo, orari e integrazione di Google Maps (iframe).

7.  **Modulo di Contatto:**
    *   Sviluppo dei componenti `FormInput` e `FormTextarea`.
    *   Integrazione dei campi nel `ContactSection`.
    *   Implementazione della logica di gestione dello stato locale per i campi del form.
    *   Aggiunta di validazione client-side (es. campi obbligatori, formato email).
    *   Implementazione della chiamata API `/api/contact` (o servizio esterno) per l'invio del form e gestione dei feedback (messaggi di successo/errore).

8.  **Pagine Legali e di Servizio:**
    *   Creazione delle pagine `/privacy` e `/termini` con contenuto testuale placeholder (o reale se disponibile).
    *   Sviluppo della pagina `/404` personalizzata.

9.  **Responsiveness e Accessibilità:**
    *   Assicurare che tutte le sezioni e i componenti siano completamente responsive su dispositivi mobili, tablet e desktop.
    *   Verificare i contrasti cromatici e l'accessibilità (es. ARIA attributes, focus management per tastiera).

10. **Ottimizzazioni e Refinement:**
    *   Ottimizzazione delle immagini per velocità di caricamento.
    *   Aggiunta di effetti di micro-interazione e animazioni CSS per migliorare l'esperienza utente.
    *   Implementazione di metadati SEO (titoli, descrizioni, Open Graph).
    *   Review del codice per pulizia e performance.

11. **Test e Deployment:**
    *   Test funzionali su tutti i browser supportati.
    *   Test del modulo di contatto.
    *   Deployment su una piattaforma hosting (es. Vercel, Netlify).