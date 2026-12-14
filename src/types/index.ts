export type ProductCategory = 
  | 'all' 
  | 'signature-varkey' 
  | 'artisanal-cookies' 
  | 'heritage-cakes' 
  | 'tea-time-rusks' 
  | 'gift-hampers';

export interface Product {
  id: string;
  name: string;
  tamilName?: string;
  tagline: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  weight: string;
  rating: number;
  reviewsCount: number;
  badge?: 'Best Seller' | 'Nilgiri Special' | 'Traditional' | 'New Batch' | 'Heritage Recipe';
  description: string;
  ingredients: string[];
  shelfLife: string;
  image: string;
  isCrispy?: boolean;
  inStock: boolean;
  bakingStyle: string; // e.g. "Slow Wood-Fired Baked"
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  deliveryNotes?: string;
}

export type PaymentMethod = 'upi' | 'card' | 'cod' | 'netbanking';

export interface Order {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingDetails: ShippingDetails;
  paymentMethod: PaymentMethod;
  status: 'Confirmed' | 'Baking Fresh' | 'Packed' | 'Dispatched' | 'Delivered';
  estimatedDelivery: string;
}
