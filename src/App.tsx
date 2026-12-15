import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Heart,
  PackageCheck,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Navbar } from './components/Navbar';
import { ProductArtwork } from './components/ProductArtwork';
import { ProductModal } from './components/ProductModal';
import { CATEGORIES, PRODUCTS } from './data/products';
import type { CartItem, OrderRecord, Product, ProductCategory, SortOption } from './types';
import { calculateCartTotals, filterProducts, formatCurrency, sortProducts } from './utils/commerce';

const STORAGE_CART = 'novacommerce_cart_v1';
const STORAGE_WISHLIST = 'novacommerce_wishlist_v1';
const STORAGE_ORDERS = 'novacommerce_orders_v1';

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [category, setCategory] = useState<ProductCategory>('All');
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(1200);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cart, setCart] = useState<CartItem[]>(() => loadJSON(STORAGE_CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() => loadJSON(STORAGE_WISHLIST, ['nc-01']));
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadJSON(STORAGE_ORDERS, []));
  const [promoCode, setPromoCode] = useState('');

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    const filtered = filterProducts(PRODUCTS, { category, search, maxPrice });
    return sortProducts(filtered, sortBy);
  }, [category, search, maxPrice, sortBy]);

  const totals = useMemo(() => calculateCartTotals(cart, promoCode), [cart, promoCode]);

  const handleAddToCart = (product: Product, variant = product.variants[0]?.name ?? 'Standard') => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.variant === variant);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.variant === variant ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, variant, quantity: 1 }];
    });
    setToast(`Added ${product.name} (${variant}) to cart`);
  };

  const handleUpdateQty = (productId: string, variant: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variant: string) => {
    setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.variant === variant)));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar
        search={search}
        onSearchChange={setSearch}
        cartCount={totals.itemCount}
        wishlistCount={wishlist.length}
        orderCount={orders.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(56,189,248,0.16),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(129,140,248,0.16),_transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                Use code NOVA20 for 20% off · Free shipping over $300
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Precision gear for{' '}
                <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                  builders &amp; designers.
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                Curated studio hardware crafted for engineers, product designers, and creators. Built with React 19,
                TypeScript, Tailwind CSS v4, Express 5 REST API, and Vitest.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
                >
                  Explore Catalog
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveProduct(PRODUCTS[0])}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-700 hover:text-white cursor-pointer"
                >
                  Featured: Aether Pro ANC
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-sky-400">FEATURED DROP · 01</span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-300">
                    In Stock
                  </span>
                </div>
                <ProductArtwork
                  artwork="headphones"
                  accentFrom="#38BDF8"
                  accentTo="#818CF8"
                  className="my-3 h-48 w-full"
                />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">Aether Pro ANC Headphones</p>
                    <p className="text-xs text-slate-400">45mm Titanium · 48h Battery</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(PRODUCTS[0])}
                    className="rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500 hover:text-slate-950 cursor-pointer"
                  >
                    + Add · $349
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Controls & Grid */}
      <main id="catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Mobile search */}
        <div className="relative mb-5 md:hidden">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  category === cat
                    ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                    : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2.5 text-xs text-slate-400">
              <SlidersHorizontal className="h-3.5 w-3.5 text-sky-400" />
              <span>Max: <strong className="text-white">{formatCurrency(maxPrice)}</strong></span>
              <input
                type="range"
                min={150}
                max={1200}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-28 accent-sky-400"
              />
            </label>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 focus:border-sky-500 focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-slate-800 bg-slate-900/50 p-12 text-center">
            <p className="text-lg font-semibold text-white">No matching products found</p>
            <p className="mt-1 text-sm text-slate-400">Try clearing your search or expanding the price filter.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearch('');
                setMaxPrice(1200);
              }}
              className="mt-4 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const liked = wishlist.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/70 p-4 transition hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-xl hover:shadow-sky-950/40"
                >
                  <div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="block w-full cursor-pointer"
                        aria-label={`View ${product.name}`}
                      >
                        <ProductArtwork
                          artwork={product.artwork}
                          accentFrom={product.accentFrom}
                          accentTo={product.accentTo}
                          className="h-44 w-full transition duration-300 group-hover:scale-[1.02]"
                        />
                      </button>

                      {product.badge && (
                        <span className="absolute left-3 top-3 rounded-full bg-slate-950/85 px-2.5 py-1 text-[11px] font-semibold text-sky-300 backdrop-blur-sm">
                          {product.badge}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleToggleWishlist(product.id)}
                        className={`absolute right-3 top-3 rounded-full border p-2 backdrop-blur-sm transition cursor-pointer ${
                          liked
                            ? 'border-rose-500/50 bg-rose-500/20 text-rose-400'
                            : 'border-slate-700/80 bg-slate-950/75 text-slate-400 hover:text-white'
                        }`}
                        aria-label={`Wishlist ${product.name}`}
                      >
                        <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-rose-400' : ''}`} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="font-medium text-sky-400">{product.category}</span>
                      <span className="inline-flex items-center gap-1 text-amber-400">
                        <Star className="h-3 w-3 fill-amber-400" />
                        <span className="font-semibold text-slate-200">{product.rating}</span>
                        <span className="text-slate-500">({product.reviewCount})</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="mt-1.5 block text-left text-base font-bold text-white transition hover:text-sky-300 cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">{product.tagline}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <div>
                      <span className="text-lg font-bold text-white">{formatCurrency(product.price)}</span>
                      {product.originalPrice && (
                        <span className="ml-2 text-xs text-slate-500 line-through">
                          {formatCurrency(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-500 hover:text-slate-950 cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            Built by{' '}
            <a
              href="https://github.com/mohammed790"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sky-400 hover:underline"
            >
              Mohammed Adel
            </a>{' '}
            · React 19, TypeScript, Tailwind CSS v4, Express 5 &amp; Vitest
          </p>
          <p className="font-mono text-slate-400">Promo Codes: NOVA20 · WELCOME10</p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      {activeProduct && (
        <ProductModal
          product={activeProduct}
          isWishlisted={wishlist.includes(activeProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onClose={() => setActiveProduct(null)}
        />
      )}

      {/* Slide-Over Cart */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        totals={totals}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
        onClose={() => setCartOpen(false)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        totals={totals}
        promoCode={promoCode}
        onCompleteOrder={handleCompleteOrder}
        onClose={() => setCheckoutOpen(false)}
      />

      {/* Order History Modal */}
      {ordersOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="relative max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <PackageCheck className="h-5 w-5 text-emerald-400" />
                <h2 className="text-lg font-bold text-white">Order History ({orders.length})</h2>
              </div>
              <button
                type="button"
                onClick={() => setOrdersOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Close orders"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {orders.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-400">
                No orders yet — add gear to your cart and try the checkout flow!
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {orders.map((order) => (
                  <div key={order.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-sky-400">{order.id}</span>
                      <span className="text-slate-500">{order.createdAt}</span>
                    </div>
                    <p className="mt-1 text-slate-300">
                      {order.customerName} · {order.shippingCity}
                    </p>
                    <ul className="mt-2 space-y-1 text-slate-400">
                      {order.items.map((item, idx) => (
                        <li key={idx}>
                          {item.quantity}× {item.name} ({item.variant})
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex justify-between border-t border-slate-800 pt-2 font-bold text-white">
                      <span>Total Paid</span>
                      <span className="text-emerald-400">{formatCurrency(order.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-2xl border border-sky-500/40 bg-slate-900/95 px-4 py-3 text-xs font-medium text-sky-200 shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
