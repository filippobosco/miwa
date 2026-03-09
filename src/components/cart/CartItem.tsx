"use client";

import { Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "@/types";
import QuantitySelector from "@/components/ui/QuantitySelector";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeItem, updateQty } = useCart();

  return (
    <div className="flex gap-4 py-5 border-b border-dark/8 last:border-0">
      {/* Image */}
      <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0 bg-beige-light">
        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted tracking-wide mb-0.5">{item.category}</p>
        <p className="text-sm text-dark font-medium leading-snug mb-3">{item.name}</p>

        <div className="flex items-center justify-between gap-3">
          <QuantitySelector
            qty={item.qty}
            onIncrease={() => updateQty(item.id, item.qty + 1)}
            onDecrease={() => updateQty(item.id, item.qty - 1)}
          />
          <div className="flex items-center gap-3">
            <span className="text-sm text-dark font-medium">
              €{(item.price * item.qty).toFixed(2)}
            </span>
            <button
              onClick={() => removeItem(item.id)}
              aria-label="Rimuovi articolo"
              className="text-muted/50 hover:text-dark transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
