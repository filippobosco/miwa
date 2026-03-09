"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import { products, categories } from "@/lib/data";
import type { Product } from "@/types";

function ProdottiContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("categoria") ?? "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get("categoria") ?? "");
  }, [searchParams]);

  const categoryNames = categories.map((c) => c.name);

  const filtered = useMemo(() => {
    let list: Product[] = selectedCategory
      ? products.filter((p) => p.category === selectedCategory)
      : [...products];

    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 px-6 bg-beige-light border-b border-dark/8">
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <p className="text-xs tracking-[0.2em] uppercase text-muted mb-3">
              Stagione SS 2025
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-light leading-[0.95] text-dark mb-4">
              Collezione
            </h1>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              Selezione curata per retailer e buyer professionali. Qualità editoriale, prezzi wholesale.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Main content */}
      <section className="px-6 py-10">
        <div className="max-w-7xl mx-auto">

          {/* Mobile: filter toggle */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <p className="text-xs text-muted">
              {filtered.length} prodott{filtered.length === 1 ? "o" : "i"}
              {selectedCategory && ` · ${selectedCategory}`}
            </p>
            <button
              onClick={() => setFiltersOpen((v) => !v)}
              className="flex items-center gap-2 text-xs tracking-wide text-dark border border-dark/15 rounded-full px-4 py-2 hover:bg-dark hover:text-white transition-colors duration-200"
            >
              {filtersOpen ? <X size={13} /> : <SlidersHorizontal size={13} />}
              {filtersOpen ? "Chiudi" : "Filtri"}
            </button>
          </div>

          {/* Mobile: collapsible filters */}
          {filtersOpen && (
            <div className="lg:hidden mb-8 p-5 bg-white rounded-2xl border border-dark/8 shadow-sm">
              <ProductFilters
                categories={categoryNames}
                selectedCategory={selectedCategory}
                onCategoryChange={(cat) => { setSelectedCategory(cat); setFiltersOpen(false); }}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            </div>
          )}

          <div className="flex gap-10 lg:gap-14">
            {/* Desktop sidebar */}
            <aside className="hidden lg:block w-52 shrink-0">
              <div className="sticky top-28">
                <ProductFilters
                  categories={categoryNames}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                />
              </div>
            </aside>

            {/* Grid */}
            <div className="flex-1 min-w-0">
              <div className="hidden lg:flex items-center justify-between mb-6">
                <p className="text-xs text-muted">
                  {filtered.length} prodott{filtered.length === 1 ? "o" : "i"}
                  {selectedCategory && ` · ${selectedCategory}`}
                </p>
              </div>
              <ProductGrid products={filtered} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function ProdottiPage() {
  return (
    <Suspense>
      <ProdottiContent />
    </Suspense>
  );
}
