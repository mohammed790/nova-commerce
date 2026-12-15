import { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import type { CartItem, CartTotals } from '../types';
import { formatCurrency, FREE_SHIPPING_THRESHOLD, validatePromoCode } from '../utils/commerce';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  totals: CartTotals;
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onUpdateQty: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onCheckout: () => void;
  onClose: () => void;
}

export function CartDrawer({
  open,
  items,
  totals,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onClose,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoError, setPromoError] = useState('');

  if (!open) return null;

  const shippingProgress = Math.min(
    100,
    Math.round(((FREE_SHIPPING_THRESHOLD - totals.freeShippingRemaining) / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) {
      onApplyPromo('');
      setPromoError('');
      return;
    }
    const result = validatePromoCode(promoInput);
    if (!result.valid) {
      setPromoError('Try NOVA20 (20% off) or WELCOME10 (10% off)');
      return;
    }
    setPromoError('');
    onApplyPromo(result.code);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-sky-400" />
            <h2 className="text-lg font-bold text-white">Your Cart ({totals.itemCount})</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white cursor-pointer"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="border-b border-slate-800/80 bg-slate-950/50 px-6 py-3">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-emerald-400" />
                {totals.freeShippingRemaining === 0
                  ? 'Unlocked Free Express Shipping!'
                  : `Add ${formatCurrency(totals.freeShippingRemaining)} more for Free Shipping`}
              </span>
              <span className="font-mono text-sky-400">{shippingProgress}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <ShoppingBag className="h-8 w-8 text-slate-500" />
              </div>
              <p className="mt-4 text-base font-semibold text-white">Your cart is empty</p>
              <p className="mt-1 text-sm text-slate-400">
                Explore studio gear and use promo code <code className="text-sky-400">NOVA20</code> for 20% off.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.variant}`}
                className="flex gap-3.5 rounded-2xl border border-slate-800 bg-slate-950/50 p-3.5"
              >
                <ProductArtwork
                  artwork={item.product.artwork}
                  accentFrom={item.product.accentFrom}
                  accentTo={item.product.accentTo}
                  className="h-20 w-24 shrink-0 rounded-xl"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white">{item.product.name}</h3>
                      <p className="text-xs text-slate-400">{item.variant}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.product.id, item.variant)}
                      className="text-slate-500 transition hover:text-rose-400 cursor-pointer"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-slate-800 bg-slate-900">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, item.variant, -1)}
                        className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold text-white">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.product.id, item.variant, 1)}
                        className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-white">
                      {formatCurrency(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-800 bg-slate-950/70 p-6">
            <form onSubmit={handlePromoSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try NOVA20)"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 cursor-pointer"
              >
                Apply
              </button>
            </form>
            {promoError && <p className="mt-1.5 text-xs text-rose-400">{promoError}</p>}
            {totals.discount > 0 && (
              <p className="mt-1.5 text-xs text-emerald-400">
                Promo <strong>{promoCode}</strong> applied — saving {formatCurrency(totals.discount)}!
              </p>
            )}

            <div className="mt-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({Math.round(totals.discountRate * 100)}%)</span>
                  <span>-{formatCurrency(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span>{totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Tax (8%)</span>
                <span>{formatCurrency(totals.tax)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-800 pt-2.5 text-base font-bold text-white">
                <span>Total</span>
                <span>{formatCurrency(totals.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
