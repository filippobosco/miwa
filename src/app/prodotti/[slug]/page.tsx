import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimateIn from "@/components/AnimateIn";
import ProductImages from "@/components/products/ProductImages";
import ProductGrid from "@/components/products/ProductGrid";
import Badge from "@/components/ui/Badge";
import ProductDetailActions from "@/components/products/ProductDetailActions";
import { getProductBySlug, getRelatedProducts } from "@/lib/data";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-28 pb-16 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-muted mb-10">
            <Link href="/" className="hover:text-dark transition-colors duration-200">Home</Link>
            <span>/</span>
            <Link href="/prodotti" className="hover:text-dark transition-colors duration-200">Prodotti</Link>
            <span>/</span>
            <span className="text-dark">{product.name}</span>
          </nav>

          {/* Product layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Images */}
            <AnimateIn direction="left">
              <ProductImages images={product.images} name={product.name} />
            </AnimateIn>

            {/* Info */}
            <AnimateIn direction="right" delay={0.1}>
              <div className="flex flex-col">
                {/* Badges */}
                <div className="flex items-center gap-2 mb-4">
                  {!product.inStock && <Badge label="Esaurito" variant="out" />}
                  {discount && product.inStock && <Badge label={`−${discount}%`} variant="sale" />}
                </div>

                {/* Category */}
                <p className="text-xs tracking-[0.2em] uppercase text-muted mb-2">
                  {product.category}
                </p>

                {/* Name */}
                <h1 className="font-display text-4xl md:text-5xl font-light leading-[0.95] text-dark mb-5">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={i < Math.round(product.rating) ? "fill-dark text-dark" : "text-dark/20"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted">
                    {product.rating} ({product.reviewCount} recensioni)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-2xl font-medium text-dark">€{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-base text-muted line-through">€{product.originalPrice}</span>
                  )}
                </div>

                {/* Divider */}
                <div className="border-t border-dark/8 mb-6" />

                {/* Description */}
                <p className="text-sm text-muted leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Tags */}
                {product.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-muted border border-dark/12 rounded-full px-3 py-1 capitalize"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Add to cart (client component) */}
                <ProductDetailActions product={product} />
              </div>
            </AnimateIn>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div className="mt-20 pt-12 border-t border-dark/8">
              <AnimateIn>
                <div className="flex items-baseline justify-between mb-8">
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-muted mb-1">
                      Potrebbe interessarti
                    </p>
                    <h2 className="font-display text-3xl font-light text-dark">
                      Prodotti correlati
                    </h2>
                  </div>
                  <Link
                    href={`/prodotti?categoria=${product.category}`}
                    className="text-xs text-muted hover:text-dark transition-colors duration-200 hidden md:block"
                  >
                    Vedi tutti →
                  </Link>
                </div>
                <ProductGrid products={related} />
              </AnimateIn>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
