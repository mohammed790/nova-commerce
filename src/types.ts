export type ProductCategory =
  | 'All'
  | 'Audio'
  | 'Keyboards'
  | 'Displays'
  | 'Peripherals'
  | 'Workspace'
  | 'Storage';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  badge?: string;
  specs: string[];
  variants: ProductVariant[];
  artwork: 'headphones' | 'keyboard' | 'display' | 'mouse' | 'mic' | 'dock' | 'lamp' | 'ssd';
  accentFrom: string;
  accentTo: string;
}

export interface CartItem {
  product: Product;
  variant: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerEmail: string;
  shippingCity: string;
  items: { name: string; variant: string; quantity: number; price: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  promoCode?: string;
  createdAt: string;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discountRate: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  freeShippingRemaining: number;
}
