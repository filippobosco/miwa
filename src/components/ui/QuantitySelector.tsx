"use client";

interface QuantitySelectorProps {
  qty: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
}

export default function QuantitySelector({
  qty,
  onIncrease,
  onDecrease,
  min = 1,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center border border-dark/15 rounded-full overflow-hidden w-fit">
      <button
        onClick={onDecrease}
        disabled={qty <= min}
        aria-label="Diminuisci quantità"
        className="px-4 py-2 text-muted hover:text-dark disabled:opacity-30 transition-colors text-sm"
      >
        −
      </button>
      <span className="px-3 text-sm text-dark font-medium min-w-[2rem] text-center">
        {qty}
      </span>
      <button
        onClick={onIncrease}
        aria-label="Aumenta quantità"
        className="px-4 py-2 text-muted hover:text-dark transition-colors text-sm"
      >
        +
      </button>
    </div>
  );
}
