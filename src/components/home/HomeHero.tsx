import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-28 px-6">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/fonts/MIWA Hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-dark/75 via-dark/25 to-dark/10" />

      <div className="relative z-10 container mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.2em] uppercase text-white/60 mb-5">
          Nuova stagione — SS 2025
        </p>
        <h1 className="font-display text-6xl md:text-8xl lg:text-[7rem] font-light leading-[0.9] text-white mb-8 max-w-3xl">
          Collezioni wholesale per chi veste l&apos;Italia
        </h1>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/collezioni"
            className="bg-white text-dark px-8 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-accent transition-colors duration-300"
          >
            Scopri le collezioni
          </Link>
          <Link
            href="/chi-siamo"
            className="border border-white/40 text-white px-8 py-4 rounded-full text-sm tracking-wide hover:bg-white/10 transition-colors duration-300"
          >
            Chi siamo
          </Link>
        </div>
      </div>
    </section>
  );
}
