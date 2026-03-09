import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import { categories } from "@/lib/data";

export default function CategoryBanner() {
  return (
    <section className="py-0 md:py-0 px-6 pb-14 md:pb-20 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <AnimateIn key={cat.id} delay={i * 0.08}>
              <Link href={`/prodotti?categoria=${cat.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] shadow-2xl">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/55 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <p className="text-white font-medium text-sm">{cat.name}</p>
                    <p className="text-white/60 text-xs mt-0.5">{cat.count} referenze</p>
                  </div>
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
