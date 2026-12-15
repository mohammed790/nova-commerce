import { useState } from 'react';
import { CheckCircle2, CreditCard, Lock, X } from 'lucide-react';
import type { CartItem, CartTotals, OrderRecord } from '../types';
import { formatCurrency } from '../utils/commerce';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  totals: CartTotals;
  promoCode: string;
  onCompleteOrder: (order: OrderRecord) => void;
  onClose: () => void;
}

export function CheckoutModal({
  open,
  items,
  totals,
  promoCode,
  onCompleteOrder,
  onClose,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Giza, Egypt');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order: OrderRecord = {
      id: `NV-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: name.trim(),
      customerEmail: email.trim(),
      shippingCity: city.trim(),
      items: items.map((item) => ({
        name: item.product.name,
        variant: item.variant,
        quantity: item.quantity,
        price: item.product.price,
      })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      tax: totals.tax,
      total: totals.total,
      promoCode: promoCode || undefined,
      createdAt: new Date().toLocaleString(),
    };
    setConfirmedOrder(order);
    onCompleteOrder(order);
  };

  const handleDone = () => {
    setConfirmedOrder(null);
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <button
          type="button"
          onClick={handleDone}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          aria-label="Close checkout"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmedOrder ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-white">Order Confirmed!</h2>
            <p className="mt-1 text-sm text-slate-400">
              Confirmation <span className="font-mono text-sky-400">{confirmedOrder.id}</span> saved to your order history.
            </p>
            <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-left text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Recipient</span>
                <span className="font-medium text-white">{confirmedOrder.customerName}</span>
              </div>
              <div className="mt-2 flex justify-between text-slate-400">
                <span>Destination</span>
                <span className="font-medium text-white">{confirmedOrder.shippingCity}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-slate-800 pt-2 font-bold text-white">
                <span>Total Charged</span>
                <span className="text-emerald-400">{formatCurrency(confirmedOrder.total)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDone}
              className="mt-6 w-full rounded-xl bg-sky-500 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-sky-400" />
              <h2 className="text-xl font-bold text-white">Express Checkout</h2>
            </div>
            <p className="text-xs text-slate-400">
              Simulated checkout flow — no real payment is charged. Orders persist locally and integrate with the Express 5 API.
            </p>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Full Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Mohammed Adel"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Email Address</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Shipping City</label>
              <input
                required
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>{totals.itemCount} item(s)</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="mt-1 flex justify-between text-emerald-400">
                  <span>Promo ({promoCode})</span>
                  <span>-{formatCurrency(totals.discount)}</span>
                </div>
              )}
              <div className="mt-2 flex justify-between border-t border-slate-800 pt-2 font-bold text-white">
                <span>Order Total</span>
                <span>{formatCurrency(totals.total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 cursor-pointer"
            >
              <Lock className="h-4 w-4" />
              Place Demo Order · {formatCurrency(totals.total)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
