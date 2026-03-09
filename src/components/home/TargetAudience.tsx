import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";

export default function TargetAudience() {
  return (
    <section className="py-14 md:py-24 px-6 bg-background border-t border-dark/10">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <AnimateIn direction="left">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-muted mb-4">
                Il brand
              </p>
              <h2 className="font-display text-5xl md:text-6xl font-light leading-[0.95] text-dark mb-6">
                Qualità editoriale per il retail professionale
              </h2>
              <p className="text-sm leading-relaxed text-muted mb-4">
                MIWA nasce per supportare boutique indipendenti, negozi multimarca e buyer che cercano collezioni capaci di distinguersi. Ogni stagione selezioniamo referenze con un criterio preciso: qualità dei materiali, coerenza stilistica e margini competitivi.
              </p>
              <p className="text-sm leading-relaxed text-muted mb-8">
                Non lavoriamo con la grande distribuzione. Il nostro focus è il retail di qualità: negozi che hanno una identità, una clientela fedele e la necessità di partner affidabili.
              </p>
              <Link
                href="/chi-siamo"
                className="bg-dark text-white px-8 py-4 rounded-full text-sm tracking-wide hover:bg-accent hover:text-dark transition-colors duration-300 inline-block"
              >
                Scopri chi siamo
              </Link>
            </div>
          </AnimateIn>

          {/* Image */}
          <AnimateIn direction="right">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80"
                  alt="Showroom MIWA"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg px-5 py-4 hidden md:block">
                <p className="text-xs tracking-[0.15em] uppercase text-muted mb-1">Stagione attiva</p>
                <p className="font-display text-xl font-light text-dark">SS 2025</p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
