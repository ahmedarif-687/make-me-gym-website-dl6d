import { heroGym, trainerPhoto } from "@/assets/images";
import { NavBar } from "@/sections/NavBar";
import { HeroSection } from "@/sections/HeroSection";
import { FeaturesSection } from "@/sections/FeaturesSection";
import { StatsSection } from "@/sections/StatsSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { PricingSection } from "@/sections/PricingSection";
import { FAQSection } from "@/sections/FAQSection";
import { CTASection } from "@/sections/CTASection";
import { ContactSection } from "@/sections/ContactSection";
import { FooterSection } from "@/sections/FooterSection";
import { CookieBanner } from "@/sections/CookieBanner";
import { motion } from "framer-motion";
import {
  Dumbbell,
  UserCheck,
  Flame,
  Apple,
  Trophy,
  Wifi,
  Heart,
  ShieldCheck,
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-iron-900 font-body overflow-x-hidden">
      {/* ── NAVBAR ─────────────────────────────────────────── */}
      <NavBar
        brand="IronClub"
        links={[
          { label: "Servizi",      href: "#servizi" },
          { label: "Numeri",       href: "#numeri" },
          { label: "Abbonamenti",  href: "#abbonamenti" },
          { label: "Recensioni",   href: "#recensioni" },
          { label: "FAQ",          href: "#faq" },
          { label: "Contatti",     href: "#contatti" },
        ]}
        ctaText="Prova Gratis"
      />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section id="hero">
        <HeroSection
          badge="🏆 La Palestra #1 a Milano"
          title="Forgia il Tuo"
          highlight="Corpo Ideale"
          subtitle="Attrezzature di ultima generazione, personal trainer certificati e programmi su misura. Unisciti a oltre 2.000 membri che hanno già trasformato la loro vita con IronClub."
          ctaText="Inizia Gratis"
          imageUrl={heroGym}
        />
      </section>

      {/* ── TRAINER SPOTLIGHT ───────────────────────────────── */}
      <section className="bg-iron-900 py-16 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-glow"
            >
              <img
                src={trainerPhoto}
                alt="Personal Trainer IronClub"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-iron-900/60 to-transparent" />
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-6 left-6 bg-primary-500/90 backdrop-blur-sm rounded-2xl px-5 py-3 flex items-center gap-3"
              >
                <Trophy className="text-accent-500 size-5" />
                <div>
                  <p className="text-white text-xs font-semibold">Certified Coaches</p>
                  <p className="text-accent-300 text-xs">25+ Istruttori Certificati</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-primary-400 text-sm font-semibold tracking-widest uppercase">
                <Flame className="size-4" /> Chi siamo
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-black text-white leading-tight">
                Non solo una palestra.{" "}
                <span className="text-primary-400">Un percorso di vita.</span>
              </h2>
              <p className="text-iron-300 text-base leading-relaxed">
                Dal 2009 accompagniamo i nostri membri nel raggiungimento dei propri
                obiettivi fisici e mentali. Il nostro team di istruttori certificati
                CONI crea programmi d'allenamento completamente personalizzati,
                adattati al tuo corpo, al tuo ritmo e alla tua vita.
              </p>
              <p className="text-iron-400 text-sm leading-relaxed">
                Che tu voglia perdere peso, aumentare la massa muscolare o semplicemente
                sentirti meglio, da IronClub troverai il supporto e le strutture per farcela.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                {[
                  { icon: ShieldCheck, label: "Certificazione CONI" },
                  { icon: Heart,       label: "Approccio Olistico" },
                  { icon: Trophy,      label: "15 Anni di Esperienza" },
                ].map(({ icon: Icon, label }) => (
                  <motion.div
                    key={label}
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="flex items-center gap-2 bg-iron-800/70 border border-iron-700 hover:border-primary-500/50 rounded-xl px-4 py-2 cursor-default transition-colors"
                  >
                    <Icon className="size-4 text-primary-400" />
                    <span className="text-iron-200 text-xs font-medium">{label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────── */}
      <section id="servizi">
        <FeaturesSection
          title="Tutto Ciò di cui Hai Bisogno"
          subtitle="Servizi pensati per ogni tipo di atleta, dal principiante all'agonista"
          features={[
            {
              icon: Dumbbell,
              title: "Sala Pesi Premium",
              description:
                "Oltre 500 mq di attrezzature Technogym e Hammer Strength, macchine isotoniche e zona pesi liberi aggiornata ogni anno.",
            },
            {
              icon: UserCheck,
              title: "Personal Trainer Certificati",
              description:
                "25 personal trainer con certificazioni internazionali. Schede personalizzate, follow-up settimanale e supporto via app.",
            },
            {
              icon: Flame,
              title: "Corsi di Gruppo",
              description:
                "Oltre 60 corsi settimanali: CrossFit, Pilates, Spinning, Boxe, Yoga e molto altro. Istruttori motivanti e ambienti attrezzati.",
            },
            {
              icon: Apple,
              title: "Consulenza Nutrizionale",
              description:
                "Nutrizionisti sportivi interni per piani alimentari su misura. Integra allenamento e alimentazione per risultati doppi.",
            },
            {
              icon: Heart,
              title: "Area Wellness & Spa",
              description:
                "Sauna finlandese, bagno turco, idromassaggio e area relax. Il recupero è parte fondamentale di ogni programma.",
            },
            {
              icon: Wifi,
              title: "App IronClub",
              description:
                "Prenota corsi, traccia i progressi, chatta con il tuo trainer e guarda i video-tutorial. Tutto in un'unica app.",
            },
          ]}
        />
      </section>

      {/* ── STATS ──────────────────────────────────────────── */}
      <section id="numeri">
        <StatsSection
          stats={[
            { value: 2000,  suffix: "+", label: "Membri Attivi" },
            { value: 25,    suffix: "",  label: "Trainer Certificati" },
            { value: 15,    suffix: "",  label: "Anni di Esperienza" },
            { value: 98,    suffix: "%", label: "Clienti Soddisfatti" },
          ]}
        />
      </section>

      {/* ── PRICING ────────────────────────────────────────── */}
      <section id="abbonamenti">
        <PricingSection
          plans={[
            {
              name: "Base",
              monthly: 59,
              yearly: 49,
              featured: false,
              features: [
                "Accesso sala pesi",
                "Spogliatoi premium",
                "App IronClub",
                "1 scheda iniziale",
                "Wi-Fi gratuito",
              ],
            },
            {
              name: "Premium",
              monthly: 89,
              yearly: 74,
              featured: true,
              features: [
                "Tutto del Piano Base",
                "Corsi di gruppo illimitati",
                "1 sessione PT / mese",
                "Accesso area wellness",
                "Analisi composizione corporea",
                "Sconto integratori 15%",
              ],
            },
            {
              name: "Elite",
              monthly: 149,
              yearly: 124,
              featured: false,
              features: [
                "Tutto del Piano Premium",
                "4 sessioni PT / mese",
                "Consulenza nutrizionale",
                "Accesso illimitato spa",
                "Priorità prenotazione corsi",
                "Locker privato incluso",
                "Guest pass mensile",
              ],
            },
          ]}
        />
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────── */}
      <section id="recensioni">
        <TestimonialsSection
          testimonials={[
            {
              name: "Marco Bianchi",
              role: "Membro da 3 anni",
              text: "Ho perso 18 kg in 6 mesi grazie al programma personalizzato di IronClub. I trainer sono professionali e sempre disponibili. La cosa migliore? Non mi sono mai sentito a disagio come principiante.",
              rating: 5,
            },
            {
              name: "Sofia Romano",
              role: "Atleta Crossfit",
              text: "Le strutture di IronClub sono semplicemente le migliori di Milano. L'area functional training è enorme e sempre ben tenuta. I corsi di gruppo sono motivanti e mai noiosi.",
              rating: 5,
            },
            {
              name: "Luca Ferretti",
              role: "Abbonato Elite",
              text: "Il mio personal trainer ha trasformato il mio corpo in 4 mesi. La consulenza nutrizionale abbinata all'allenamento ha fatto una differenza enorme. Vale ogni centesimo.",
              rating: 5,
            },
            {
              name: "Giulia Conti",
              role: "Yoga & Pilates",
              text: "Adoro i corsi di yoga e Pilates. Le istruttrice sono preparatissime. L'area spa dopo l'allenamento è un lusso che non riuscirei più a fare a meno.",
              rating: 5,
            },
            {
              name: "Antonio De Luca",
              role: "Membro Premium",
              text: "Ho provato molte palestre a Milano, ma IronClub è su un altro livello. Ambiente pulito, attrezzature sempre funzionanti e staff sempre disponibile.",
              rating: 5,
            },
          ]}
        />
      </section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <section id="faq">
        <FAQSection
          faqs={[
            {
              title: "Quali sono gli orari di apertura?",
              content:
                "Siamo aperti dal Lunedì al Venerdì dalle 6:00 alle 23:00, Sabato dalle 7:00 alle 20:00 e Domenica dalle 8:00 alle 14:00. Nei giorni festivi l'orario può variare — consulta la nostra app per aggiornamenti in tempo reale.",
            },
            {
              title: "Posso provare la palestra prima di iscrivermi?",
              content:
                "Assolutamente sì! Offriamo una prova gratuita di 3 giorni senza impegno per tutti i nuovi visitatori. Basta contattarci o presentarti alla reception con un documento d'identità.",
            },
            {
              title: "Con quanta frequenza devo allenarmi per vedere risultati?",
              content:
                "Per risultati ottimali consigliamo 3-4 sessioni a settimana, ma ogni percorso è diverso. Il tuo personal trainer costruirà un programma sostenibile in base ai tuoi obiettivi e al tempo che hai a disposizione.",
            },
            {
              title: "Offrite abbonamenti con pagamento mensile o solo annuale?",
              content:
                "Entrambe le opzioni sono disponibili. L'abbonamento mensile ti dà massima flessibilità, mentre quello annuale ti permette di risparmiare fino al 17% sul costo totale. Disponibile anche il pagamento trimestrale.",
            },
            {
              title: "È possibile congelare l'abbonamento?",
              content:
                "Sì, puoi congelare il tuo abbonamento per un massimo di 60 giorni all'anno (es. per vacanza o motivi di salute). La richiesta va fatta almeno 7 giorni prima alla reception o tramite l'app IronClub.",
            },
            {
              title: "I personal trainer sono certificati?",
              content:
                "Tutti i nostri 25 personal trainer possiedono almeno la laurea in Scienze Motorie o la certificazione CONI/FIPE. Molti hanno specializzazioni aggiuntive in nutrizione sportiva, riabilitazione e discipline specifiche.",
            },
            {
              title: "Come funziona la consulenza nutrizionale?",
              content:
                "I piani Elite e Premium includono sessioni con i nostri nutrizionisti sportivi interni. Verrà effettuata un'analisi della composizione corporea (bioimpedenziometria), dopodiché riceverai un piano alimentare personalizzato e aggiornato mensilmente.",
            },
          ]}
        />
      </section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <CTASection
        title="Pronto a Iniziare la Tua Trasformazione?"
        subtitle="Unisciti a oltre 2.000 membri e ottieni 3 giorni di prova gratuita. Nessun impegno, nessuna carta di credito richiesta."
        ctaText="Prova Gratis per 3 Giorni"
      />

      {/* ── CONTACT ────────────────────────────────────────── */}
      <section id="contatti">
        <ContactSection
          info={{
            address: "Via della Forza, 10, 20121 Milano MI",
            phone: "+39 02 9876 5432",
            email: "info@ironclub.it",
          }}
        />
      </section>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <FooterSection
        brand="IronClub"
        description="La palestra premium di Milano dal 2009. Attrezzature di ultima generazione, trainer certificati e un ambiente esclusivo per raggiungere i tuoi obiettivi."
        links={{
          "Servizi": ["Sala Pesi", "Personal Trainer", "Corsi di Gruppo", "Area Wellness", "Nutrizione"],
          "Abbonamenti": ["Piano Base", "Piano Premium", "Piano Elite", "Prova Gratuita"],
          "Legale": ["Privacy Policy", "Termini di Servizio", "Cookie Policy"],
        }}
        piva="12345678901"
      />

      {/* ── COOKIE BANNER ──────────────────────────────────── */}
      <CookieBanner />
    </div>
  );
}
