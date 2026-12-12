import type {
  AdminSession,
  CustomerReview,
  LipGlossFinish,
  LipstickFinish,
  Order,
  OrderCustomer,
  OrderItem,
  OrderStatus,
  Product,
  ProductCategory,
  ProductFinish,
  ShippingRate,
} from '../types/store';

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  lip_gloss: 'Lip Gloss',
  lipstick: 'Lipstick',
};

export const LIP_GLOSS_FINISHES: LipGlossFinish[] = [
  'Clear',
  'Shimmer',
  'Sheer Tint',
];

export const LIPSTICK_FINISHES: LipstickFinish[] = [
  'Matte',
  'Satin',
  'Creamy',
];

export const ALL_FINISHES: ProductFinish[] = [
  ...LIP_GLOSS_FINISHES,
  ...LIPSTICK_FINISHES,
];

export const ORDER_STATUS_LIST: OrderStatus[] = [
  'New',
  'Preparing',
  'Shipped',
  'Cancelled',
];

export const HYGIENE_RETURN_NOTE =
  'Hygiene Policy: For your safety and product integrity, opened or unsealed lip products are final sale and cannot be returned or exchanged.';

export const STORE_CONTACT = {
  whatsappPhone: '201000000000',
  whatsappPrefill:
    'Hi the glossy girl! I would love help choosing a lip shade.',
  facebookUrl: 'https://facebook.com',
  instagramUrl: 'https://instagram.com',
  tiktokUrl: 'https://tiktok.com',
};

export function getWhatsAppUrl(): string {
  const encoded = encodeURIComponent(STORE_CONTACT.whatsappPrefill);
  return `https://wa.me/${STORE_CONTACT.whatsappPhone}?text=${encoded}`;
}

export const STUDIO_IMAGE_PRESETS: {
  label: string;
  url: string;
  category: ProductCategory;
}[] = [
  {
    label: 'Glass Dew Lip Gloss',
    url: '/src/assets/images/gloss_clear_dew_1797113443361.jpg',
    category: 'lip_gloss',
  },
  {
    label: 'Rose Shimmer Lip Gloss',
    url: '/src/assets/images/gloss_shimmer_rose_1797113443634.jpg',
    category: 'lip_gloss',
  },
  {
    label: 'Berry Tint Lip Gloss',
    url: '/src/assets/images/gloss_tint_berry_1797113444530.jpg',
    category: 'lip_gloss',
  },
  {
    label: 'Velvet Matte Lipstick',
    url: '/src/assets/images/lipstick_matte_velvet_1797113444155.jpg',
    category: 'lipstick',
  },
  {
    label: 'Silk Satin Lipstick',
    url: '/src/assets/images/lipstick_satin_petal_1797113444514.jpg',
    category: 'lipstick',
  },
  {
    label: 'Butter Cream Lipstick',
    url: '/src/assets/images/lipstick_creamy_butter_1797113444969.jpg',
    category: 'lipstick',
  },
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-gloss-dew',
    category: 'lip_gloss',
    name: 'Glass Dew Lip Oil-Gloss',
    priceEgp: 295,
    finish: 'Clear',
    imageUrl: '/src/assets/images/gloss_clear_dew_1797113443361.jpg',
    scentOrFlavor: 'Sweet Vanilla & Sugar Petal',
    keyIngredients: ['Plant Hyaluronic Acid', 'Cold-Pressed Jojoba Oil', 'Vitamin E'],
    description:
      'A weightless, non-sticky cushion gloss that wraps lips in mirror-like clarity and lasting hydration.',
    shades: [
      { id: 'sh-dew-1', name: 'Crystal Dew', hex: '#FADCE6', inStock: true },
      { id: 'sh-dew-2', name: 'Baby Petal', hex: '#F4AFC4', inStock: true },
      { id: 'sh-dew-3', name: 'Almond Milk', hex: '#EFC4B8', inStock: true },
    ],
  },
  {
    id: 'prod-gloss-shimmer',
    category: 'lip_gloss',
    name: 'Pearl Rose Shimmer Gloss',
    priceEgp: 325,
    finish: 'Shimmer',
    imageUrl: '/src/assets/images/gloss_shimmer_rose_1797113443634.jpg',
    scentOrFlavor: 'White Peach & Cherry Blossom',
    keyIngredients: ['Micro-Fine Mineral Pearl', 'Raspberry Seed Oil', 'Shea Butter'],
    description:
      'Delicate rose-gold micro-shimmer suspended in a plush gloss base for luminous dimension without grit.',
    shades: [
      { id: 'sh-shim-1', name: 'Rose Quartz', hex: '#E79CB3', inStock: true },
      { id: 'sh-shim-2', name: 'Champagne Pink', hex: '#F0B6B3', inStock: true },
      { id: 'sh-shim-3', name: 'Warm Pearl', hex: '#D67C99', inStock: false },
    ],
  },
  {
    id: 'prod-gloss-tint',
    category: 'lip_gloss',
    name: 'Berry Nectar Sheer Tint',
    priceEgp: 315,
    finish: 'Sheer Tint',
    imageUrl: '/src/assets/images/gloss_tint_berry_1797113444530.jpg',
    scentOrFlavor: 'Crushed Wild Strawberry',
    keyIngredients: ['Wild Cherry Extract', 'Olive Squalane', 'Tripeptide Complex'],
    description:
      'Juicy translucent tint that melts into your natural lip tone and leaves a soft rosy stain behind.',
    shades: [
      { id: 'sh-tint-1', name: 'Raspberry Pink', hex: '#D44D75', inStock: true },
      { id: 'sh-tint-2', name: 'Juicy Peach', hex: '#E67A82', inStock: true },
      { id: 'sh-tint-3', name: 'Cherry Glaze', hex: '#BA365D', inStock: true },
    ],
  },
  {
    id: 'prod-stick-matte',
    category: 'lipstick',
    name: 'Cashmere Velvet Matte',
    priceEgp: 365,
    finish: 'Matte',
    imageUrl: '/src/assets/images/lipstick_matte_velvet_1797113444155.jpg',
    scentOrFlavor: 'Soft Unscented Vanilla',
    keyIngredients: ['Silky Kaolin Cushion', 'Argan Oil', 'Vitamin E'],
    description:
      'Soft-focus velvet matte pigment that glides effortlessly in one swipe without tugging or drying.',
    shades: [
      { id: 'sh-mat-1', name: 'Rosewood', hex: '#A85266', inStock: true },
      { id: 'sh-mat-2', name: 'Blush Nude', hex: '#C8828A', inStock: true },
      { id: 'sh-mat-3', name: 'Muted Mauve', hex: '#8F5368', inStock: false },
    ],
  },
  {
    id: 'prod-stick-satin',
    category: 'lipstick',
    name: 'Silk Petal Satin Lipstick',
    priceEgp: 350,
    finish: 'Satin',
    imageUrl: '/src/assets/images/lipstick_satin_petal_1797113444514.jpg',
    scentOrFlavor: 'Damask Rose Petal',
    keyIngredients: ['Botanical Candelilla Wax', 'Sweet Almond Oil', 'Ceramides'],
    description:
      'Balanced, buildable color with a refined satin sheen made for effortless daytime-to-evening wear.',
    shades: [
      { id: 'sh-sat-1', name: 'Dusty Rose', hex: '#C26E82', inStock: true },
      { id: 'sh-sat-2', name: 'Warm Cashmere', hex: '#B97275', inStock: true },
      { id: 'sh-sat-3', name: 'French Pink', hex: '#D87590', inStock: true },
    ],
  },
  {
    id: 'prod-stick-creamy',
    category: 'lipstick',
    name: 'Whipped Butter Cream Stick',
    priceEgp: 340,
    finish: 'Creamy',
    imageUrl: '/src/assets/images/lipstick_creamy_butter_1797113444969.jpg',
    scentOrFlavor: 'Cocoa Butter & Berry',
    keyIngredients: ['Mango Seed Butter', 'Avocado Oil', 'Hyaluronic Spheres'],
    description:
      'Ultra-conditioning creamy formula that melts on contact to deliver rich pigment and cloud-like comfort.',
    shades: [
      { id: 'sh-crm-1', name: 'Berry Mauve', hex: '#A94B68', inStock: true },
      { id: 'sh-crm-2', name: 'Pink Butter', hex: '#D67492', inStock: true },
      { id: 'sh-crm-3', name: 'Rose Caramel', hex: '#B66A6F', inStock: true },
    ],
  },
];

export const SHIPPING_RATES: ShippingRate[] = [
  { governorate: 'Cairo', feeEgp: 55, estimatedDays: '1–2 business days' },
  { governorate: 'Giza', feeEgp: 55, estimatedDays: '1–2 business days' },
  { governorate: 'Alexandria', feeEgp: 65, estimatedDays: '2–3 business days' },
  { governorate: 'Qalyubia', feeEgp: 65, estimatedDays: '2–3 business days' },
  { governorate: 'Dakahlia', feeEgp: 75, estimatedDays: '2–4 business days' },
  { governorate: 'Sharqia', feeEgp: 75, estimatedDays: '2–4 business days' },
  { governorate: 'Gharbia', feeEgp: 75, estimatedDays: '2–4 business days' },
  { governorate: 'Monufia', feeEgp: 75, estimatedDays: '2–4 business days' },
  { governorate: 'Port Said', feeEgp: 80, estimatedDays: '3–4 business days' },
  { governorate: 'Ismailia', feeEgp: 80, estimatedDays: '3–4 business days' },
  { governorate: 'Red Sea', feeEgp: 95, estimatedDays: '3–5 business days' },
  { governorate: 'Assiut', feeEgp: 90, estimatedDays: '3–5 business days' },
  { governorate: 'Luxor & Aswan', feeEgp: 105, estimatedDays: '4–6 business days' },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    reference: 'TGG-4812',
    createdAt: '2026-12-11T16:20:00Z',
    status: 'New',
    customer: {
      fullName: 'Mariam Khaled Abdelrahman',
      phone: '01094821735',
      governorate: 'Cairo',
      address: '14 Abbas El-Akkad St., Nasr City, Floor 4',
      notes: 'Please call 30 mins before delivery',
    },
    items: [
      {
        productId: 'prod-gloss-shimmer',
        productName: 'Pearl Rose Shimmer Gloss',
        category: 'lip_gloss',
        shadeId: 'sh-shim-1',
        shadeName: 'Rose Quartz',
        shadeHex: '#E79CB3',
        priceEgp: 325,
        quantity: 1,
      },
      {
        productId: 'prod-stick-satin',
        productName: 'Silk Petal Satin Lipstick',
        category: 'lipstick',
        shadeId: 'sh-sat-1',
        shadeName: 'Dusty Rose',
        shadeHex: '#C26E82',
        priceEgp: 350,
        quantity: 1,
      },
    ],
    subtotalEgp: 675,
    shippingFeeEgp: 55,
    totalEgp: 730,
    paymentMethod: 'COD',
  },
  {
    id: 'ord-1002',
    reference: 'TGG-4795',
    createdAt: '2026-12-10T11:45:00Z',
    status: 'Preparing',
    customer: {
      fullName: 'Salma Hossam Eldin',
      phone: '01125849012',
      governorate: 'Alexandria',
      address: 'Smouha, Fawzy Moaz St., Building 22',
    },
    items: [
      {
        productId: 'prod-gloss-dew',
        productName: 'Glass Dew Lip Oil-Gloss',
        category: 'lip_gloss',
        shadeId: 'sh-dew-2',
        shadeName: 'Baby Petal',
        shadeHex: '#F4AFC4',
        priceEgp: 295,
        quantity: 2,
      },
    ],
    subtotalEgp: 590,
    shippingFeeEgp: 65,
    totalEgp: 655,
    paymentMethod: 'COD',
  },
  {
    id: 'ord-1003',
    reference: 'TGG-4760',
    createdAt: '2026-12-08T19:10:00Z',
    status: 'Shipped',
    customer: {
      fullName: 'Nourhan Tarek',
      phone: '01278412093',
      governorate: 'Giza',
      address: 'Sheikh Zayed, District 8, Villa 19',
    },
    items: [
      {
        productId: 'prod-stick-matte',
        productName: 'Cashmere Velvet Matte',
        category: 'lipstick',
        shadeId: 'sh-mat-1',
        shadeName: 'Rosewood',
        shadeHex: '#A85266',
        priceEgp: 365,
        quantity: 1,
      },
    ],
    subtotalEgp: 365,
    shippingFeeEgp: 55,
    totalEgp: 420,
    paymentMethod: 'COD',
  },
];

const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    reviewerName: 'Nour',
    rating: 5,
    comment:
      'Zero stickiness and feels like a lip mask all day. Baby Petal gives the prettiest clean pink sheen over bare lips.',
    productName: 'Glass Dew Lip Oil-Gloss',
    category: 'lip_gloss',
    shadeName: 'Baby Petal',
    shadeHex: '#F4AFC4',
  },
  {
    id: 'rev-2',
    reviewerName: 'Salma',
    rating: 5,
    comment:
      'Finally a matte lipstick that does not dry out my lips in Cairo weather. Rosewood is my everyday go-to.',
    productName: 'Cashmere Velvet Matte',
    category: 'lipstick',
    shadeName: 'Rosewood',
    shadeHex: '#A85266',
  },
  {
    id: 'rev-3',
    reviewerName: 'Hana',
    rating: 5,
    comment:
      'The shimmer is super fine and glassy, never gritty. Looks gorgeous in sunlight and smells like fresh white peach.',
    productName: 'Pearl Rose Shimmer Gloss',
    category: 'lip_gloss',
    shadeName: 'Rose Quartz',
    shadeHex: '#E79CB3',
  },
  {
    id: 'rev-4',
    reviewerName: 'Yara',
    rating: 5,
    comment:
      'Leaves a soft berry tint even after my morning coffee. I already ordered a backup for my handbag.',
    productName: 'Berry Nectar Sheer Tint',
    category: 'lip_gloss',
    shadeName: 'Raspberry Pink',
    shadeHex: '#D44D75',
  },
  {
    id: 'rev-5',
    reviewerName: 'Mariam',
    rating: 5,
    comment:
      'Glides on like butter with rich color in a single swipe. Dusty Rose pairs with literally every outfit.',
    productName: 'Silk Petal Satin Lipstick',
    category: 'lipstick',
    shadeName: 'Dusty Rose',
    shadeHex: '#C26E82',
  },
  {
    id: 'rev-6',
    reviewerName: 'Lina',
    rating: 5,
    comment:
      'So cushiony and nourishing. Pink Butter melts right in and keeps my lips soft for hours.',
    productName: 'Whipped Butter Cream Stick',
    category: 'lipstick',
    shadeName: 'Pink Butter',
    shadeHex: '#D67492',
  },
];

const STORAGE_KEYS = {
  PRODUCTS: 'tgg_products_v2',
  ORDERS: 'tgg_orders_v2',
  ADMIN_SESSION: 'tgg_admin_session_v2',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

/**
 * Clean service layer ready to swap with Supabase queries later without rewriting UI components.
 */
export const storeService = {
  getProducts(): Product[] {
    const existing = safeRead<Product[] | null>(STORAGE_KEYS.PRODUCTS, null);
    if (!existing || existing.length === 0) {
      safeWrite(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
      return INITIAL_PRODUCTS;
    }
    return existing;
  },

  saveProduct(product: Product): Product[] {
    const current = this.getProducts();
    const index = current.findIndex((p) => p.id === product.id);
    const updated =
      index >= 0
        ? current.map((p) => (p.id === product.id ? product : p))
        : [product, ...current];
    safeWrite(STORAGE_KEYS.PRODUCTS, updated);
    return updated;
  },

  deleteProduct(productId: string): Product[] {
    const updated = this.getProducts().filter((p) => p.id !== productId);
    safeWrite(STORAGE_KEYS.PRODUCTS, updated);
    return updated;
  },

  toggleShadeStock(productId: string, shadeId: string): Product[] {
    const updated = this.getProducts().map((product) => {
      if (product.id !== productId) return product;
      return {
        ...product,
        shades: product.shades.map((shade) =>
          shade.id === shadeId ? { ...shade, inStock: !shade.inStock } : shade
        ),
      };
    });
    safeWrite(STORAGE_KEYS.PRODUCTS, updated);
    return updated;
  },

  getShippingRates(): ShippingRate[] {
    return SHIPPING_RATES;
  },

  getShippingFee(governorate: string): number {
    return (
      SHIPPING_RATES.find((rate) => rate.governorate === governorate)?.feeEgp ??
      0
    );
  },

  getOrders(): Order[] {
    const existing = safeRead<Order[] | null>(STORAGE_KEYS.ORDERS, null);
    if (!existing) {
      safeWrite(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
      return INITIAL_ORDERS;
    }
    return existing;
  },

  createOrder(input: {
    customer: OrderCustomer;
    items: OrderItem[];
    shippingFeeEgp: number;
  }): Order {
    const subtotalEgp = input.items.reduce(
      (sum, item) => sum + item.priceEgp * item.quantity,
      0
    );
    const randomRef = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      reference: `TGG-${randomRef}`,
      createdAt: new Date().toISOString(),
      status: 'New',
      customer: input.customer,
      items: input.items,
      subtotalEgp,
      shippingFeeEgp: input.shippingFeeEgp,
      totalEgp: subtotalEgp + input.shippingFeeEgp,
      paymentMethod: 'COD',
    };
    const updated = [newOrder, ...this.getOrders()];
    safeWrite(STORAGE_KEYS.ORDERS, updated);
    return newOrder;
  },

  updateOrderStatus(orderId: string, status: OrderStatus): Order[] {
    const updated = this.getOrders().map((order) =>
      order.id === orderId ? { ...order, status } : order
    );
    safeWrite(STORAGE_KEYS.ORDERS, updated);
    return updated;
  },

  getReviews(): CustomerReview[] {
    return INITIAL_REVIEWS;
  },

  // Placeholder auth helpers ready to connect to supabase.auth.signInWithPassword
  getAdminSession(): AdminSession | null {
    return safeRead<AdminSession | null>(STORAGE_KEYS.ADMIN_SESSION, null);
  },

  adminSignIn(
    email: string,
    password: string
  ): { session?: AdminSession; error?: string } {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { error: 'Please enter a valid email address.' };
    }
    if (password.trim().length < 6) {
      return { error: 'Password must be at least 6 characters.' };
    }
    const session: AdminSession = {
      email: cleanEmail,
      authenticatedAt: new Date().toISOString(),
    };
    safeWrite(STORAGE_KEYS.ADMIN_SESSION, session);
    return { session };
  },

  adminSignOut(): void {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    } catch {
      // Ignore
    }
  },
};
