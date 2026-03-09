"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import Badge from "@/components/ui/Badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="group">
      {/* Image */}
      <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-3 shadow-md bg-beige-light">
        <Link href={`/prodotti/${product.slug}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {!product.inStock && <Badge label="Esaurito" variant="out" />}
          {discount && product.inStock && (
            <Badge label={`−${discount}%`} variant="sale" />
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggle(product)}
          aria-label={wishlisted ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors duration-200"
        >
          <Heart
            size={14}
            className={wishlisted ? "text-dark fill-dark" : "text-muted"}
          />
        </button>

        {/* Add to cart — slide up on hover */}
        {product.inStock && (
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={() => addItem(product)}
              className="w-full bg-dark/90 backdrop-blur-sm text-white text-xs py-3 rounded-full tracking-wide hover:bg-dark transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <ShoppingBag size={13} />
              Aggiungi al carrello
            </button>
          </div>
        )}
      </div>

      {/* Info */}
      <Link href={`/prodotti/${product.slug}`} className="block">
        <p className="text-xs text-muted tracking-wide mb-0.5">{product.category}</p>
        <p className="text-sm text-dark font-medium mb-1 hover:text-accent transition-colors duration-200">
          {product.name}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-sm text-dark font-medium">€{product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">€{product.originalPrice}</span>
          )}
        </div>
      </Link>
    </div>
  );
}
