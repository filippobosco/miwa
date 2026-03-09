"use client";

import Link from "next/link";
import { X, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import QuantitySelector from "@/components/ui/QuantitySelector";

const SHIPPING = 5.9;

export default function CartDrawer() {
  const { items, count, total, isOpen, closeCart, removeItem, updateQty } = useCart();
  const grandTotal = total + (count > 0 ? SHIPPING : 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-dark/30 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.aside
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-dark/10">
              <div>
                <h2 className="font-display text-2xl font-light text-dark">Carrello</h2>
                <p className="text-xs text-muted mt-0.5">
                  {count} {count === 1 ? "articolo" : "articoli"}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="text-muted hover:text-dark transition-colors duration-200"
                aria-label="Chiudi carrello"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <ShoppingBag size={40} className="text-muted/30 mb-4" strokeWidth={1} />
                  <p className="text-sm text-muted">Il tuo carrello è vuoto</p>
                  <p className="text-xs text-muted/60 mt-1">Aggiungi prodotti dalla collezione</p>
                  <button
                    onClick={closeCart}
                    className="mt-6 bg-dark text-white text-xs px-6 py-3 rounded-full tracking-wide hover:bg-accent hover:text-dark transition-colors duration-300"
                  >
                    Sfoglia i prodotti
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 py-4 border-b border-dark/8 last:border-0">
                      <div className="w-16 h-20 rounded-xl overflow-hidden shrink-0 bg-beige-light">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted tracking-wide mb-0.5">{item.category}</p>
                        <p className="text-sm text-dark font-medium leading-snug mb-2">{item.name}</p>
                        <div className="flex items-center justify-between gap-2">
                          <QuantitySelector
                            qty={item.qty}
                            onIncrease={() => updateQty(item.id, item.qty + 1)}
                            onDecrease={() => updateQty(item.id, item.qty - 1)}
                          />
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-dark font-medium">
                              €{(item.price * item.qty).toFixed(2)}
                            </span>
                            <button
                              onClick={() => removeItem(item.id)}
                              aria-label="Rimuovi"
                              className="text-muted/40 hover:text-dark transition-colors"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-dark/10">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted">Subtotale</span>
                  <span className="text-dark font-medium">€{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm mb-4">
                  <span className="text-muted">Spedizione</span>
                  <span className="text-dark font-medium">€{SHIPPING.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-medium mb-5 pb-4 border-t border-dark/10 pt-4">
                  <span className="text-dark">Totale</span>
                  <span className="text-dark">€{grandTotal.toFixed(2)}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full bg-dark text-white text-sm text-center py-4 rounded-full tracking-wide hover:bg-accent hover:text-dark transition-colors duration-300"
                >
                  Procedi al checkout
                </Link>
                <button
                  onClick={closeCart}
                  className="block w-full text-muted text-xs text-center mt-3 py-2 hover:text-dark transition-colors duration-300"
                >
                  Continua gli acquisti
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
