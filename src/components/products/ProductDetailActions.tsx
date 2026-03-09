"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import Button from "@/components/ui/Button";
import QuantitySelector from "@/components/ui/QuantitySelector";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";

interface Props {
  product: Product;
}

export default function ProductDetailActions({ product }: Props) {
  const [qty, setQty] = useState(1);
  const { addItem, openCart } = useCart();

  if (!product.inStock) {
    return (
      <p className="text-sm text-muted">
        Questo prodotto è attualmente esaurito.{" "}
        <a href="mailto:info@miwa.it" className="underline hover:text-dark transition-colors duration-200">
          Contattaci per disponibilità
        </a>
        .
      </p>
    );
  }

  function handleAddToCart() {
    for (let i = 0; i < qty; i++) {
      addItem(product);
    }
    openCart();
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <span className="text-xs tracking-[0.12em] uppercase text-muted">Quantità</span>
        <QuantitySelector
          qty={qty}
          onIncrease={() => setQty((q) => q + 1)}
          onDecrease={() => setQty((q) => Math.max(1, q - 1))}
        />
      </div>
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={handleAddToCart}
        className="flex items-center justify-center gap-2"
      >
        <ShoppingBag size={15} />
        Aggiungi al carrello
      </Button>
      <p className="text-xs text-muted/70 text-center">
        Ordini minimi B2B ·{" "}
        <a href="mailto:info@miwa.it" className="underline hover:text-muted transition-colors duration-200">
          Contatta il buyer
        </a>
      </p>
    </div>
  );
}
