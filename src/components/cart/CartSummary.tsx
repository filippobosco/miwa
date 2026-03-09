import Link from "next/link";
import { useCart } from "@/context/CartContext";

const SHIPPING = 5.9;

export default function CartSummary() {
  const { total, count } = useCart();
  const grandTotal = total + (count > 0 ? SHIPPING : 0);

  return (
    <div className="bg-beige-light rounded-2xl p-6 border border-dark/8">
      <h2 className="font-display text-2xl font-light text-dark mb-6">
        Riepilogo ordine
      </h2>

      <div className="space-y-3 mb-5">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Subtotale</span>
          <span className="text-dark font-medium">€{total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Spedizione</span>
          <span className="text-dark font-medium">
            {count > 0 ? `€${SHIPPING.toFixed(2)}` : "—"}
          </span>
        </div>
      </div>

      <div className="border-t border-dark/10 pt-4 mb-6">
        <div className="flex justify-between">
          <span className="text-dark font-medium">Totale</span>
          <span className="text-dark font-medium text-lg">€{grandTotal.toFixed(2)}</span>
        </div>
        <p className="text-xs text-muted/60 mt-1">IVA inclusa</p>
      </div>

      <Link
        href="/checkout"
        className={`block w-full text-center bg-dark text-white py-4 rounded-full text-sm tracking-wide transition-colors duration-300 ${
          count === 0
            ? "opacity-40 pointer-events-none"
            : "hover:bg-accent hover:text-dark"
        }`}
      >
        Procedi al checkout
      </Link>

      <Link
        href="/prodotti"
        className="block w-full text-center text-muted text-xs mt-3 hover:text-dark transition-colors duration-200"
      >
        Continua gli acquisti
      </Link>
    </div>
  );
}
