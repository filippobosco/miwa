import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import ProductCard from "@/components/products/ProductCard";
import { getFeaturedProducts } from "@/lib/data";

export default function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <section className="py-14 md:py-20 px-6 bg-background">
      <div className="container mx-auto max-w-7xl">
        {/* Header row */}
        <div className="bg-dark px-6 py-6 rounded-2xl mb-8 flex items-center justify-between">
          <div>
            <p className="text-white/50 text-xs tracking-[0.15em] uppercase mb-1">In evidenza</p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-white leading-tight">
              Nuovi arrivi SS 2025
            </h2>
          </div>
          <Link
            href="/prodotti"
            className="border border-white/40 text-white text-xs px-6 py-3 rounded-full tracking-wide hover:bg-white/10 transition-colors duration-300 shrink-0 hidden md:block"
          >
            Vedi tutto
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <AnimateIn key={product.id} delay={i * 0.08}>
              <ProductCard product={product} />
            </AnimateIn>
          ))}
        </div>

        <div className="flex justify-center mt-8 md:hidden">
          <Link
            href="/prodotti"
            className="bg-dark text-white px-8 py-4 rounded-full text-sm tracking-wide hover:bg-accent hover:text-dark transition-colors duration-300"
          >
            Vedi tutti i prodotti
          </Link>
        </div>
      </div>
    </section>
  );
}
