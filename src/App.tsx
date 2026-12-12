import { useEffect, useMemo, useState } from 'react';
import { AdminPage } from './components/AdminPage';
import { CartDrawer } from './components/CartDrawer';
import { CustomerReviewsMarquee } from './components/CustomerReviewsMarquee';
import {
  FilterBar,
  type CategoryFilter,
  type FinishFilter,
} from './components/FilterBar';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StoreFooter } from './components/StoreFooter';
import { StoreHeader } from './components/StoreHeader';
import {
  LIP_GLOSS_FINISHES,
  LIPSTICK_FINISHES,
  storeService,
} from './services/storeService';
import type {
  CartItem,
  CustomerReview,
  Order,
  Product,
  ProductShade,
} from './types/store';

function isAdminPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

export default function App() {
  const [pathname, setPathname] = useState<string>(
    () => window.location.pathname
  );

  const [products, setProducts] = useState<Product[]>(() =>
    storeService.getProducts()
  );
  const [orders, setOrders] = useState<Order[]>(() => storeService.getOrders());
  const [reviews] = useState<CustomerReview[]>(() => storeService.getReviews());

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeFinish, setActiveFinish] = useState<FinishFilter>('all');

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [detailState, setDetailState] = useState<{
    product: Product;
    shadeId: string;
  } | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
      window.scrollTo({ top: 0 });
    }
  };

  const handleSelectCategory = (category: CategoryFilter) => {
    setActiveCategory(category);
    if (category === 'lip_gloss' && activeFinish !== 'all') {
      if (!(LIP_GLOSS_FINISHES as string[]).includes(activeFinish)) {
        setActiveFinish('all');
      }
    } else if (category === 'lipstick' && activeFinish !== 'all') {
      if (!(LIPSTICK_FINISHES as string[]).includes(activeFinish)) {
        setActiveFinish('all');
      }
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (activeFinish !== 'all' && product.finish !== activeFinish) {
        return false;
      }
      return true;
    });
  }, [products, activeCategory, activeFinish]);

  const handleAddToCart = (product: Product, shade: ProductShade) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.shadeId === shade.id
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.shadeId === shade.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          category: product.category,
          shadeId: shade.id,
          shadeName: shade.name,
          shadeHex: shade.hex,
          priceEgp: product.priceEgp,
          imageUrl: shade.image_url || shade.imageUrl || product.imageUrl,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQuantity = (
    productId: string,
    shadeId: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.shadeId === shadeId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, shadeId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.shadeId === shadeId)
      )
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (isAdminPath(pathname)) {
    return (
      <AdminPage
        products={products}
        orders={orders}
        onProductsChange={setProducts}
        onOrdersChange={setOrders}
        onNavigateStore={() => navigate('/')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#24181D]">
      <StoreHeader
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onBrowseShades={() => {
            document
              .getElementById('our-products')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        <section
          id="our-products"
          className="scroll-mt-20 max-w-6xl mx-auto px-3.5 sm:px-6 py-8 sm:py-14 space-y-7 sm:space-y-10"
        >
          <FilterBar
            activeCategory={activeCategory}
            activeFinish={activeFinish}
            onSelectCategory={handleSelectCategory}
            onSelectFinish={setActiveFinish}
            resultCount={filteredProducts.length}
          />

          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-base font-semibold text-[#24181D]">
                No products match this filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setActiveFinish('all');
                }}
                className="px-5 py-2 rounded-full bg-[#FDF2F6] text-[#C44572] text-sm font-semibold hover:bg-[#FCE7F0] cursor-pointer transition-colors"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3.5 gap-y-8 sm:gap-x-7 sm:gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenDetail={(prod, shadeId) =>
                    setDetailState({ product: prod, shadeId })
                  }
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        <CustomerReviewsMarquee reviews={reviews} />
      </main>

      <StoreFooter />

      <FloatingWhatsAppButton />

      <ProductDetailModal
        product={detailState?.product ?? null}
        initialShadeId={detailState?.shadeId}
        onClose={() => setDetailState(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOrderCreated={(newOrder) =>
          setOrders((prev) => [newOrder, ...prev])
        }
      />
    </div>
  );
}
