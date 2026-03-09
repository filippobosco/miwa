"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Search, User, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/prodotti", label: "Prodotti" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/chi-siamo", label: "Chi siamo" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count: cartCount, openCart } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <nav className="bg-white/90 backdrop-blur-md rounded-full shadow-lg px-6 py-3 flex items-center gap-6 w-full max-w-4xl">
          {/* Logo */}
          <Link href="/" className="font-display text-lg tracking-widest text-dark font-light shrink-0">
            MIWA
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-5 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.12em] uppercase transition-colors duration-300 ${
                  pathname === link.href ? "text-dark font-medium" : "text-muted hover:text-dark"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 shrink-0 ml-auto">
            <button aria-label="Cerca" className="hidden md:block text-muted hover:text-dark transition-colors duration-300">
              <Search size={18} />
            </button>
            <button aria-label="Account" className="hidden md:block text-muted hover:text-dark transition-colors duration-300">
              <User size={18} />
            </button>

            <button aria-label="Preferiti" className="relative text-muted hover:text-dark transition-colors duration-300">
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-dark text-white text-[9px] font-medium rounded-full flex items-center justify-center leading-none">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button onClick={openCart} aria-label="Carrello" className="relative text-muted hover:text-dark transition-colors duration-300">
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-dark text-white text-[9px] font-medium rounded-full flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            <a href="mailto:info@miwa.it" className="hidden md:block bg-dark text-white text-xs px-5 py-2.5 rounded-full tracking-wide hover:bg-accent hover:text-dark transition-colors duration-300">
              Richiedi accesso
            </a>

            <button className="md:hidden text-dark" onClick={() => setMobileOpen(true)} aria-label="Apri menu">
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          <div className="flex items-center justify-between px-6 py-5 border-b border-dark/10">
            <span className="font-display text-lg tracking-widest text-dark font-light">MIWA</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Chiudi menu" className="text-muted hover:text-dark transition-colors">
              <X size={22} />
            </button>
          </div>

          <nav className="flex-1 flex flex-col px-6 py-8 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-display text-3xl font-light py-4 border-b border-dark/8 transition-colors duration-200 ${
                  pathname === link.href ? "text-dark" : "text-muted hover:text-dark"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="px-6 pb-10">
            <a href="mailto:info@miwa.it" className="block w-full text-center bg-dark text-white text-sm py-4 rounded-full tracking-wide hover:bg-accent hover:text-dark transition-colors duration-300">
              Richiedi accesso
            </a>
          </div>
        </div>
      )}
    </>
  );
}
