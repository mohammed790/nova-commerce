import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '../data/products';
import {
  calculateCartTotals,
  filterProducts,
  FLAT_SHIPPING_FEE,
  formatCurrency,
  sortProducts,
  validatePromoCode,
} from './commerce';

describe('NovaCommerce pricing & catalog utilities', () => {
  it('validates case-insensitive promo codes', () => {
    const valid = validatePromoCode(' nova20 ');
    expect(valid.valid).toBe(true);
    expect(valid.rate).toBe(0.2);

    const invalid = validatePromoCode('EXPIRED50');
    expect(invalid.valid).toBe(false);
    expect(invalid.rate).toBe(0);
  });

  it('filters catalog by category, maxPrice, and search query', () => {
    const audioItems = filterProducts(PRODUCTS, {
      category: 'Audio',
      search: '',
      maxPrice: 1500,
    });
    expect(audioItems.every((item) => item.category === 'Audio')).toBe(true);
    expect(audioItems.length).toBeGreaterThan(0);

    const budgetKeyboard = filterProducts(PRODUCTS, {
      category: 'Keyboards',
      search: 'aluminum',
      maxPrice: 250,
    });
    expect(budgetKeyboard).toHaveLength(1);
    expect(budgetKeyboard[0].id).toBe('nc-02');
  });

  it('sorts products by ascending price, descending price, and rating', () => {
    const asc = sortProducts(PRODUCTS, 'price-asc');
    expect(asc[0].price).toBeLessThanOrEqual(asc[asc.length - 1].price);

    const desc = sortProducts(PRODUCTS, 'price-desc');
    expect(desc[0].price).toBeGreaterThanOrEqual(desc[desc.length - 1].price);

    const rated = sortProducts(PRODUCTS, 'rating');
    expect(rated[0].rating).toBeGreaterThanOrEqual(rated[rated.length - 1].rating);
  });

  it('calculates subtotal, promo discount, free shipping threshold, and tax accurately', () => {
    const mouse = PRODUCTS.find((p) => p.id === 'nc-04')!; // $129
    const smallCart = calculateCartTotals([{ product: mouse, variant: 'Obsidian', quantity: 1 }]);
    expect(smallCart.subtotal).toBe(129);
    expect(smallCart.shipping).toBe(FLAT_SHIPPING_FEE);
    expect(smallCart.freeShippingRemaining).toBe(171);

    const headphones = PRODUCTS.find((p) => p.id === 'nc-01')!; // $349
    const promoCart = calculateCartTotals(
      [{ product: headphones, variant: 'Midnight Slate', quantity: 1 }],
      'NOVA20'
    );
    expect(promoCart.discount).toBe(69.8);
    expect(promoCart.shipping).toBe(FLAT_SHIPPING_FEE); // discounted subtotal is $279.20 < $300
    expect(promoCart.total).toBe(319.54);

    const freeShipCart = calculateCartTotals([
      { product: headphones, variant: 'Midnight Slate', quantity: 2 },
    ]);
    expect(freeShipCart.shipping).toBe(0);
    expect(freeShipCart.freeShippingRemaining).toBe(0);
  });

  it('formats USD currency cleanly', () => {
    expect(formatCurrency(349)).toBe('$349');
    expect(formatCurrency(319.54)).toBe('$319.54');
  });
});
