import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";

const categories = [
  {
    label: "Donna",
    count: "6 referenze",
    href: "/prodotti?categoria=Donna",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
  },
  {
    label: "Capispalla",
    count: "4 referenze",
    href: "/prodotti?categoria=Capispalla",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
  },
  {
    label: "Accessori",
    count: "3 referenze",
    href: "/prodotti?categoria=Accessori",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
  },
];

export default function LookbookPreview() {
  return (
    <section className="py-14 md:py-20 px-6 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <AnimateIn key={cat.label} delay={i * 0.08}>
              <Link href={cat.href} className="group block">
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-3 shadow-2xl">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent" />
                  {/* Label */}
                  <div className="absolute bottom-0 left-0 p-4">
                    <p className="text-white font-medium text-sm">{cat.label}</p>
                    <p className="text-white/60 text-xs mt-0.5">{cat.count}</p>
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
