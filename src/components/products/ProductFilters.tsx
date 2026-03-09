"use client";

import { SlidersHorizontal } from "lucide-react";

interface ProductFiltersProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

export default function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
}: ProductFiltersProps) {
  return (
    <aside className="w-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal size={15} className="text-muted" />
        <span className="text-xs tracking-[0.15em] uppercase text-muted font-medium">Filtri</span>
      </div>

      {/* Categorie */}
      <div className="mb-8">
        <p className="text-xs tracking-[0.12em] uppercase text-dark font-medium mb-3">Categoria</p>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => onCategoryChange("")}
              className={`text-sm transition-colors duration-200 ${
                selectedCategory === ""
                  ? "text-dark font-medium"
                  : "text-muted hover:text-dark"
              }`}
            >
              Tutti i prodotti
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => onCategoryChange(cat)}
                className={`text-sm transition-colors duration-200 ${
                  selectedCategory === cat
                    ? "text-dark font-medium"
                    : "text-muted hover:text-dark"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Ordinamento */}
      <div>
        <p className="text-xs tracking-[0.12em] uppercase text-dark font-medium mb-3">Ordina per</p>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full text-sm text-dark bg-white border border-dark/15 rounded-xl px-3 py-2.5 focus:outline-none focus:border-accent/50 transition-colors duration-200"
        >
          <option value="default">Rilevanza</option>
          <option value="price-asc">Prezzo: crescente</option>
          <option value="price-desc">Prezzo: decrescente</option>
          <option value="rating">Più votati</option>
        </select>
      </div>
    </aside>
  );
}
