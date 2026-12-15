import { useState } from 'react';
import { Check, Heart, ShieldCheck, ShoppingBag, Star, Truck, X } from 'lucide-react';
import type { Product } from '../types';
import { formatCurrency } from '../utils/commerce';
import { ProductArtwork } from './ProductArtwork';

interface ProductModalProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: string) => void;
  onClose: () => void;
}

export function ProductModal({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onClose,
}: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]?.name ?? 'Standard');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full border border-slate-700 bg-slate-900/90 p-2 text-slate-400 transition hover:text-white cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="flex flex-col justify-between bg-slate-950/70 p-6">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-sky-300">
                {product.category}
              </span>
              {product.badge && (
                <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
                  {product.badge}
                </span>
              )}
            </div>
            <ProductArtwork
              artwork={product.artwork}
              accentFrom={product.accentFrom}
              accentTo={product.accentTo}
              className="my-4 h-56 w-full"
            />
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-emerald-400" /> Free shipping over $300
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-400" /> 2-Year Warranty
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-amber-400">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <span className="font-semibold text-slate-100">{product.rating}</span>
                <span className="text-slate-400">({product.reviewCount} verified reviews)</span>
              </div>

              <h2 id="product-modal-title" className="mt-2 text-2xl font-bold text-white">
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{product.description}</p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-white">{formatCurrency(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-sm text-slate-500 line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
                <span className="text-xs font-medium text-emerald-400">{product.stock} in stock</span>
              </div>

              <div className="mt-5">
                <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Finish — <span className="text-slate-200">{selectedVariant}</span>
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant.name;
                    return (
                      <button
                        key={variant.name}
                        type="button"
                        onClick={() => setSelectedVariant(variant.name)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                          active
                            ? 'border-sky-400 bg-sky-500/15 text-white'
                            : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/20"
                          style={{ backgroundColor: variant.hex }}
                        />
                        {variant.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                {product.specs.map((spec) => (
                  <div
                    key={spec}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-800/90 bg-slate-950/60 px-2.5 py-1.5 text-xs text-slate-300"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                    <span className="truncate">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedVariant);
                  onClose();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart · {formatCurrency(product.price)}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                className={`rounded-xl border p-3 transition cursor-pointer ${
                  isWishlisted
                    ? 'border-rose-500/50 bg-rose-500/15 text-rose-400'
                    : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-white'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-rose-400' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
