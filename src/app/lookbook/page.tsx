import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimateIn from "@/components/AnimateIn";

export const metadata: Metadata = {
  title: "Lookbook SS 2025",
  description: "Scopri la collezione wholesale donna SS 2025 di MIWA.",
};

const campaigns = [
  {
    category: "Donna",
    slug: "Donna",
    season: "SS 2025",
    count: 6,
    description: "Blazer sartoriali, abiti in lino, camicie oversize. La silhouette della stagione.",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1400&q=85",
    reverse: false,
    dark: false,
  },
  {
    category: "Capispalla",
    slug: "Capispalla",
    season: "AW 2024",
    count: 4,
    description: "Cappotti in misto lana, trench classici, parka tecnici. La protezione che veste bene.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=85",
    reverse: true,
    dark: true,
  },
  {
    category: "Accessori",
    slug: "Accessori",
    season: "SS 2025",
    count: 3,
    description: "Borse in pelle intrecciata, foulard in seta, cinture artigianali italiane.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1400&q=85",
    reverse: false,
    dark: false,
  },
];

export default function LookbookPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero full-bleed */}
      <section className="relative min-h-[90vh] flex items-end">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=85"
          alt="MIWA Lookbook SS 2025"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/75 via-dark/20 to-transparent" />
        <div className="relative z-10 px-8 md:px-16 pb-16 pt-32 max-w-3xl">
          <AnimateIn>
            <p className="text-xs tracking-[0.2em] uppercase text-white/60 mb-4">
              Lookbook · SS 2025
            </p>
            <h1 className="font-display text-6xl md:text-8xl font-light leading-[0.9] text-white mb-6">
              Primavera<br />Estate 2025
            </h1>
            <p className="text-sm text-white/60 leading-relaxed max-w-sm">
              Collezione donna. Selezione wholesale per retailer e buyer professionali.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Campaign sections */}
      {campaigns.map((c) => (
        <section
          key={c.slug}
          className={`flex flex-col ${c.reverse ? "md:flex-row-reverse" : "md:flex-row"} min-h-[80vh] ${c.dark ? "bg-dark" : "bg-beige-light"}`}
        >
          {/* Image */}
          <div className="relative w-full md:w-3/5 min-h-[55vw] md:min-h-0">
            <img
              src={c.image}
              alt={c.category}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Text */}
          <div className="w-full md:w-2/5 flex flex-col justify-center px-10 md:px-16 py-16 md:py-24">
            <AnimateIn direction={c.reverse ? "left" : "right"}>
              <p className={`text-xs tracking-[0.2em] uppercase mb-4 ${c.dark ? "text-white/50" : "text-muted"}`}>
                {c.season}
              </p>
              <h2 className={`font-display text-5xl md:text-6xl font-light leading-[0.9] mb-6 ${c.dark ? "text-white" : "text-dark"}`}>
                {c.category}
              </h2>
              <p className={`text-sm leading-relaxed mb-4 max-w-xs ${c.dark ? "text-white/60" : "text-muted"}`}>
                {c.description}
              </p>
              <p className={`text-xs tracking-wide mb-8 ${c.dark ? "text-white/40" : "text-muted/60"}`}>
                {c.count} referenze disponibili
              </p>
              <Link
                href={`/prodotti?categoria=${c.slug}`}
                className={`inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-colors duration-300 w-fit ${
                  c.dark
                    ? "bg-white text-dark hover:bg-accent"
                    : "bg-dark text-white hover:bg-accent hover:text-dark"
                }`}
              >
                Scopri la collezione
                <span>→</span>
              </Link>
            </AnimateIn>
          </div>
        </section>
      ))}

      {/* CTA finale */}
      <section className="bg-dark py-20 px-6 text-center">
        <AnimateIn>
          <p className="text-xs tracking-[0.2em] uppercase text-white/50 mb-5">
            Ordina ora
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light leading-tight text-white mb-4">
            Pronta ad ordinare<br />la collezione?
          </h2>
          <p className="text-sm leading-relaxed text-white/50 mb-8 max-w-sm mx-auto">
            Richiedi l&apos;accesso al catalogo stagionale completo. Risponderemo entro 24 ore lavorative.
          </p>
          <a
            href="mailto:info@miwa.it?subject=Richiesta%20catalogo%20MIWA%20SS%202025"
            className="bg-accent text-dark px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-white transition-colors duration-300 inline-block"
          >
            Richiedi il catalogo
          </a>
        </AnimateIn>
      </section>

      <Footer />
    </div>
  );
}
