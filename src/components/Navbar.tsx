import { Heart, PackageCheck, Search, ShoppingBag, Sparkles } from 'lucide-react';

interface NavbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  wishlistCount: number;
  orderCount: number;
  onOpenCart: () => void;
  onOpenOrders: () => void;
}

export function Navbar({
  search,
  onSearchChange,
  cartCount,
  wishlistCount,
  orderCount,
  onOpenCart,
  onOpenOrders,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 glass-panel">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#catalog" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-indigo-500 to-emerald-400 text-slate-950 shadow-lg shadow-sky-500/20">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <span className="block text-base font-bold tracking-tight text-white">NovaCommerce</span>
            <span className="block text-[11px] font-medium tracking-wider text-slate-400 uppercase">
              Precision Studio Gear
            </span>
          </div>
        </a>

        <div className="relative hidden max-w-md flex-1 md:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search headphones, 5K display, mechanical keyboard..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2 pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenOrders}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white cursor-pointer"
          >
            <PackageCheck className="h-4 w-4 text-emerald-400" />
            <span className="hidden sm:inline">Orders</span>
            {orderCount > 0 && (
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                {orderCount}
              </span>
            )}
          </button>

          <div
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-300"
            title="Saved items"
          >
            <Heart className="h-4 w-4 text-rose-400" />
            <span>{wishlistCount}</span>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-xl bg-sky-500 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 cursor-pointer shadow-lg shadow-sky-500/20"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-950 px-1.5 text-xs font-bold text-sky-300">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
