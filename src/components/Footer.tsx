import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark py-8 md:py-12 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="font-display text-xl text-white font-light tracking-wide">
              MIWA
            </span>
            <p className="text-white/40 text-xs mt-1">P.IVA 12345678901</p>
          </div>

          <nav className="flex flex-wrap gap-6">
            {[
              { href: "/", label: "Home" },
              { href: "/chi-siamo", label: "Chi siamo" },
              { href: "/lookbook", label: "Lookbook" },
              { href: "/privacy", label: "Privacy Policy" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/50 text-xs tracking-wide hover:text-white transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} MIWA. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}
