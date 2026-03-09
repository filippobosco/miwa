"use client";

import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import type { Product } from "@/context/CartContext";

const featured: Product[] = [
  {
    id: "blazer-strutturato",
    name: "Blazer Strutturato",
    category: "Donna",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500&q=80",
    tag: "Novità",
  },
  {
    id: "cappotto-misto-lana",
    name: "Cappotto Misto Lana",
    category: "Capispalla",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80",
    tag: "Best seller",
  },
  {
    id: "pantalone-palazzo",
    name: "Pantalone Palazzo",
    category: "Donna",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80",
  },
  {
    id: "borsa-intrecciata",
    name: "Borsa Intrecciata",
    category: "Accessori",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80",
    tag: "Novità",
  },
];

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-3 shadow-md">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />

        {/* Tag badge */}
        {product.tag && (
          <span className="absolute top-3 left-3 bg-white text-dark text-[10px] font-medium tracking-wide px-2.5 py-1 rounded-full">
            {product.tag}
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={() => toggle(product)}
          aria-label={wishlisted ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors duration-200"
        >
          <svg
            width="15" height="15" viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor" strokeWidth="1.5"
            className={wishlisted ? "text-dark" : "text-muted"}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Add to cart — visible on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={() => addItem(product)}
            className="w-full bg-dark/90 backdrop-blur-sm text-white text-xs py-3 rounded-full tracking-wide hover:bg-dark transition-colors duration-200"
          >
            Aggiungi al carrello
          </button>
        </div>
      </div>

      <p className="text-xs text-muted tracking-wide mb-0.5">{product.category}</p>
      <p className="text-sm text-dark font-medium">{product.name}</p>
    </div>
  );
}

export default function HomeCTA() {
  return (
    <section className="bg-background border-t border-dark/10">
      {/* Dark header row */}
      <div className="bg-dark px-6 py-6">
        <div className="container mx-auto max-w-7xl flex items-center justify-between">
          <div>
            <p className="text-white/50 text-xs tracking-[0.15em] uppercase mb-1">
              In evidenza
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-white leading-tight">
              Nuovi arrivi SS 2025
            </h2>
          </div>
          <Link
            href="/lookbook"
            className="border border-white/40 text-white text-xs px-6 py-3 rounded-full tracking-wide hover:bg-white/10 transition-colors duration-300 shrink-0 hidden md:block"
          >
            Vedi tutto
          </Link>
        </div>
      </div>

      {/* Product cards */}
      <div className="px-6 py-10 md:py-14">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product, i) => (
              <AnimateIn key={product.id} delay={i * 0.08}>
                <ProductCard product={product} />
              </AnimateIn>
            ))}
          </div>

          <div className="flex justify-center mt-8 md:hidden">
            <Link
              href="/lookbook"
              className="bg-dark text-white px-8 py-4 rounded-full text-sm tracking-wide hover:bg-accent hover:text-dark transition-colors duration-300"
            >
              Vedi tutto il lookbook
            </Link>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-dark px-6 py-14 md:py-20">
        <div className="container mx-auto max-w-3xl text-center">
          <AnimateIn>
            <p className="text-xs tracking-[0.2em] uppercase text-white/50 mb-5">
              Inizia ora
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-tight text-white mb-4">
              Pronto a scoprire le collezioni?
            </h2>
            <p className="text-sm leading-relaxed text-white/50 mb-8 max-w-sm mx-auto">
              Richiedi l&apos;accesso al catalogo stagionale. Risponderemo entro 24 ore lavorative.
            </p>
            <a
              href="mailto:info@miwa.it?subject=Richiesta%20catalogo%20MIWA"
              className="bg-accent text-dark px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-white transition-colors duration-300 inline-block"
            >
              Richiedi il catalogo
            </a>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
