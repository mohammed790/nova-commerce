import type { CartItem, CartTotals, Product, ProductCategory, SortOption } from '../types';

export const FREE_SHIPPING_THRESHOLD = 300;
export const FLAT_SHIPPING_FEE = 18;
export const TAX_RATE = 0.08;

export const PROMO_CODES: Record<string, { rate: number; label: string }> = {
  NOVA20: { rate: 0.2, label: '20% off launch offer' },
  WELCOME10: { rate: 0.1, label: '10% off first order' },
};

export function validatePromoCode(code: string): { valid: boolean; code: string; rate: number; label: string } {
  const normalized = code.trim().toUpperCase();
  const match = PROMO_CODES[normalized];
  if (!match) {
    return { valid: false, code: normalized, rate: 0, label: '' };
  }
  return { valid: true, code: normalized, rate: match.rate, label: match.label };
}

export function filterProducts(
  products: Product[],
  options: { category: ProductCategory; search: string; maxPrice: number }
): Product[] {
  const query = options.search.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = options.category === 'All' || product.category === options.category;
    const matchesPrice = product.price <= options.maxPrice;
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.tagline.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.specs.some((spec) => spec.toLowerCase().includes(query));

    return matchesCategory && matchesPrice && matchesQuery;
  });
}

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const copy = [...products];
  switch (sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case 'featured':
    default:
      return copy;
  }
}

export function calculateCartTotals(items: CartItem[], promoCode = ''): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const promo = validatePromoCode(promoCode);
  const discount = roundCurrency(subtotal * promo.rate);
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const tax = roundCurrency(discountedSubtotal * TAX_RATE);
  const total = roundCurrency(discountedSubtotal + shipping + tax);
  const freeShippingRemaining = Math.max(0, roundCurrency(FREE_SHIPPING_THRESHOLD - discountedSubtotal));

  return {
    itemCount,
    subtotal: roundCurrency(subtotal),
    discountRate: promo.rate,
    discount,
    shipping,
    tax,
    total,
    freeShippingRemaining,
  };
}

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
