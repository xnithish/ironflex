export interface ProductVariant {
  id: string;
  color: string;
  size: string;
  price?: number;
  originalPrice?: number;
  stock: number;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stock: number;
  tags: string[];
  features: string[];
  createdAt: Date;
  variants?: ProductVariant[];
  availableColors?: string[];
  availableSizes?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface CartContextType {
  cart: Cart;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export type ProductCategory =
  | "Men's Wear"
  | "Women's Wear"
  | "Accessories"
  | "Collections";

export type SortOption =
  | 'featured'
  | 'price-low-high'
  | 'price-high-low'
  | 'newest'
  | 'rating';

export interface FilterOptions {
  category?: ProductCategory;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: SortOption;
}