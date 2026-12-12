export type ProductCategory = 'lip_gloss' | 'lipstick';

export type LipGlossFinish = 'Clear' | 'Shimmer' | 'Sheer Tint';
export type LipstickFinish = 'Matte' | 'Satin' | 'Creamy';
export type ProductFinish = LipGlossFinish | LipstickFinish;

export interface ProductShade {
  id: string;
  name: string;
  hex: string;
  inStock: boolean;
  image_url?: string;
  imageUrl?: string;
}

export interface Product {
  id: string;
  category: ProductCategory;
  name: string;
  priceEgp: number;
  finish: ProductFinish;
  imageUrl: string;
  scentOrFlavor: string;
  keyIngredients: string[];
  description: string;
  shades: ProductShade[];
}

export interface CartItem {
  productId: string;
  productName: string;
  category: ProductCategory;
  shadeId: string;
  shadeName: string;
  shadeHex: string;
  priceEgp: number;
  imageUrl: string;
  quantity: number;
}

export interface ShippingRate {
  governorate: string;
  feeEgp: number;
  estimatedDays: string;
}

export type OrderStatus = 'New' | 'Preparing' | 'Shipped' | 'Cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  category: ProductCategory;
  shadeId: string;
  shadeName: string;
  shadeHex: string;
  priceEgp: number;
  quantity: number;
}

export interface OrderCustomer {
  fullName: string;
  phone: string;
  governorate: string;
  address: string;
  notes?: string;
}

export interface Order {
  id: string;
  reference: string;
  createdAt: string;
  status: OrderStatus;
  customer: OrderCustomer;
  items: OrderItem[];
  subtotalEgp: number;
  shippingFeeEgp: number;
  totalEgp: number;
  paymentMethod: 'COD';
}

export interface AdminSession {
  email: string;
  authenticatedAt: string;
}

export interface CustomerReview {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  productName: string;
  category: ProductCategory;
  shadeName: string;
  shadeHex: string;
}
