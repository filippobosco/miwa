import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimateIn from "@/components/AnimateIn";

export const metadata: Metadata = {
  title: "Chi siamo",
  description: "MIWA nasce da Joeya Studio, boutique donna con sede a Milano. Scopri la nostra storia, la nostra visione e i valori che guidano ogni collezione.",
};

const values = [
  {
    n: "01",
    title: "Cura del dettaglio",
    text: "Ogni referenza nasce da una ricerca attenta di materiali e finiture. La qualità si vede nella vestibilità, nell'armonia delle proporzioni, nella coerenza stilistica di ogni capo.",
  },
  {
    n: "02",
    title: "Stile senza tempo",
    text: "Creiamo collezioni pensate per durare oltre le stagioni. Non inseguiamo i trend — li interpretiamo con equilibrio e autenticità, selezionando pezzi versatili che costruiscono un guardaroba solido.",
  },
  {
    n: "03",
    title: "Femminilità autentica",
    text: "Vogliamo che ogni donna si senta rappresentata. Le nostre linee accompagnano l'identità di chi le indossa, senza mai sovrastarla. Moda consapevole, lontana dal consumo rapido.",
  },
];

export default function ChiSiamoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-14 px-6 bg-beige-light border-b border-dark/8">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <p className="text-xs tracking-[0.2em] uppercase text-muted mb-3">
              Chi siamo
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-light leading-[0.9] text-dark mb-6 max-w-2xl">
              Moda progettata<br />con cura
            </h1>
            <p className="text-sm text-muted leading-relaxed max-w-md">
              MIWA è il progetto wholesale nato da Joeya Studio, boutique donna con sede nell&apos;area di Milano. Dal 2020 selezioniamo collezioni per retailer e buyer che cercano qualità editoriale e margini competitivi.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Storia / Missione */}
      <section className="py-16 md:py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Testo */}
          <AnimateIn direction="left">
            <p className="text-xs tracking-[0.2em] uppercase text-muted mb-4">
              La nostra storia
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-[0.95] text-dark mb-6">
              Nati dalla boutique,<br />pensati per il retail
            </h2>
            <p className="text-sm leading-relaxed text-muted mb-4">
              Joeya Studio nasce nel 2020 come boutique indipendente nell&apos;area di Milano, con una visione precisa: offrire moda femminile di qualità, elegante e contemporanea, lontana dalla grande distribuzione e dal consumo rapido.
            </p>
            <p className="text-sm leading-relaxed text-muted mb-4">
              Da quella esperienza diretta a contatto con le clienti e con il mercato retail nasce MIWA — il canale wholesale pensato per condividere questa selezione con boutique indipendenti, negozi multimarca e buyer professionali in tutta Italia.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              Non lavoriamo con la grande distribuzione. Il nostro focus è il retail di qualità: negozi che hanno una identità, una clientela fedele, e la necessità di partner affidabili stagione dopo stagione.
            </p>
          </AnimateIn>

          {/* Immagine */}
          <AnimateIn direction="right">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900&q=80"
                  alt="Joeya Studio — showroom donna Milano"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg px-5 py-4 hidden md:block">
                <p className="text-xs tracking-[0.15em] uppercase text-muted mb-1">Fondato nel</p>
                <p className="font-display text-xl font-light text-dark">2020 · Milano</p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Valori */}
      <section className="bg-dark py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <p className="text-xs tracking-[0.2em] uppercase text-white/50 mb-4">
              I nostri valori
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-[0.95] text-white mb-14 max-w-xl">
              Quello in cui crediamo
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {values.map((v, i) => (
              <AnimateIn key={v.n} delay={i * 0.1}>
                <div>
                  <p className="font-display text-6xl font-light text-white/15 mb-4 leading-none">
                    {v.n}
                  </p>
                  <h3 className="text-white font-medium text-base mb-3">
                    {v.title}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed">
                    {v.text}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-beige-light text-center">
        <AnimateIn>
          <p className="text-xs tracking-[0.2em] uppercase text-muted mb-5">
            Inizia ora
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light leading-tight text-dark mb-4">
            Scopri le collezioni
          </h2>
          <p className="text-sm leading-relaxed text-muted mb-8 max-w-sm mx-auto">
            Naviga il lookbook stagionale o sfoglia direttamente il catalogo prodotti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/lookbook"
              className="bg-dark text-white px-8 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-accent hover:text-dark transition-colors duration-300"
            >
              Vedi il lookbook
            </Link>
            <Link
              href="/prodotti"
              className="bg-white text-dark border border-dark/20 px-8 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-dark hover:text-white hover:border-dark transition-colors duration-300"
            >
              Sfoglia i prodotti
            </Link>
          </div>
        </AnimateIn>
      </section>

      <Footer />
    </div>
  );
}
