export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  tags: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  qty: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  image: string;
  count: number;
}
