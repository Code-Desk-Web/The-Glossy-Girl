import {
  ArrowLeft,
  Edit3,
  LogOut,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CATEGORY_LABELS,
  LIP_GLOSS_FINISHES,
  LIPSTICK_FINISHES,
  ORDER_STATUS_LIST,
  STUDIO_IMAGE_PRESETS,
  storeService,
} from '../services/storeService';
import type {
  AdminSession,
  Order,
  OrderStatus,
  Product,
  ProductCategory,
  ProductFinish,
  ProductShade,
} from '../types/store';

interface AdminPageProps {
  products: Product[];
  orders: Order[];
  onProductsChange: (products: Product[]) => void;
  onOrdersChange: (orders: Order[]) => void;
  onNavigateStore: () => void;
}

type AdminTab = 'products' | 'orders';

const STATUS_STYLES: Record<OrderStatus, string> = {
  New: 'bg-[#FCE7F0] text-[#AE3762]',
  Preparing: 'bg-[#FEF3C7] text-[#92400E]',
  Shipped: 'bg-[#E6F4EA] text-[#2C6E49]',
  Cancelled: 'bg-[#F5EDF0] text-[#6E5660]',
};

function createEmptyProduct(): Product {
  return {
    id: `prod-${Date.now()}`,
    category: 'lip_gloss',
    name: '',
    priceEgp: 320,
    finish: 'Clear',
    imageUrl: STUDIO_IMAGE_PRESETS[0].url,
    scentOrFlavor: '',
    keyIngredients: ['Plant Hyaluronic Acid', 'Vitamin E'],
    description: '',
    shades: [
      {
        id: `sh-${Date.now()}`,
        name: 'Signature Rose',
        hex: '#F2B5C6',
        inStock: true,
      },
    ],
  };
}

export function AdminPage({
  products,
  orders,
  onProductsChange,
  onOrdersChange,
  onNavigateStore,
}: AdminPageProps) {
  const [session, setSession] = useState<AdminSession | null>(() =>
    storeService.getAdminSession()
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [ingredientsText, setIngredientsText] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [orderFilter, setOrderFilter] = useState<'all' | OrderStatus>('all');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const result = storeService.adminSignIn(email, password);
    if (result.error || !result.session) {
      setAuthError(result.error ?? 'Unable to sign in.');
      return;
    }
    setSession(result.session);
  };

  const handleFillDemoCredentials = () => {
    setEmail('admin@theglossygirl.eg');
    setPassword('glossygirl2026');
    setAuthError('');
  };

  const handleLogout = () => {
    storeService.adminSignOut();
    setSession(null);
  };

  const openNewProductForm = () => {
    const draft = createEmptyProduct();
    setEditingProduct(draft);
    setIngredientsText(draft.keyIngredients.join(', '));
    setFormError('');
  };

  const openEditProductForm = (product: Product) => {
    setEditingProduct({
      ...product,
      shades: product.shades.map((s) => ({ ...s })),
    });
    setIngredientsText(product.keyIngredients.join(', '));
    setFormError('');
  };

  const handleCategoryChange = (newCategory: ProductCategory) => {
    if (!editingProduct) return;
    const validFinishes: ProductFinish[] =
      newCategory === 'lip_gloss' ? LIP_GLOSS_FINISHES : LIPSTICK_FINISHES;
    const nextFinish = validFinishes.includes(editingProduct.finish)
      ? editingProduct.finish
      : validFinishes[0];
    setEditingProduct({
      ...editingProduct,
      category: newCategory,
      finish: nextFinish,
    });
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProduct) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingProduct((prev) =>
          prev ? { ...prev, imageUrl: reader.result as string } : prev
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddShade = () => {
    if (!editingProduct) return;
    const nextShade: ProductShade = {
      id: `sh-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: '',
      hex: '#E48DA5',
      inStock: true,
    };
    setEditingProduct({
      ...editingProduct,
      shades: [...editingProduct.shades, nextShade],
    });
  };

  const handleUpdateShade = (
    shadeId: string,
    patch: Partial<ProductShade>
  ) => {
    if (!editingProduct) return;
    setEditingProduct({
      ...editingProduct,
      shades: editingProduct.shades.map((s) =>
        s.id === shadeId ? { ...s, ...patch } : s
      ),
    });
  };

  const handleRemoveShade = (shadeId: string) => {
    if (!editingProduct) return;
    setEditingProduct({
      ...editingProduct,
      shades: editingProduct.shades.filter((s) => s.id !== shadeId),
    });
  };

  const handleSaveProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setFormError('');

    if (editingProduct.name.trim().length < 2) {
      setFormError('Please enter a product name.');
      return;
    }
    if (editingProduct.priceEgp <= 0) {
      setFormError('Please enter a valid price in EGP.');
      return;
    }
    const validShades = editingProduct.shades
      .map((s) => ({ ...s, name: s.name.trim() }))
      .filter((s) => s.name.length > 0);
    if (validShades.length === 0) {
      setFormError('Please add at least one shade with a name.');
      return;
    }

    const parsedIngredients = ingredientsText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const productToSave: Product = {
      ...editingProduct,
      name: editingProduct.name.trim(),
      scentOrFlavor:
        editingProduct.scentOrFlavor.trim() || 'Soft Vanilla',
      description:
        editingProduct.description.trim() ||
        'Cushiony conditioning formula designed for everyday wear.',
      keyIngredients:
        parsedIngredients.length > 0
          ? parsedIngredients
          : ['Vitamin E', 'Plant Oils'],
      shades: validShades,
    };

    const updated = storeService.saveProduct(productToSave);
    onProductsChange(updated);
    setEditingProduct(null);
  };

  const handleToggleShadeStock = (productId: string, shadeId: string) => {
    const updated = storeService.toggleShadeStock(productId, shadeId);
    onProductsChange(updated);
  };

  const handleDeleteProduct = (productId: string) => {
    const updated = storeService.deleteProduct(productId);
    onProductsChange(updated);
    setConfirmDeleteId(null);
  };

  const handleOrderStatusChange = (orderId: string, status: OrderStatus) => {
    const updated = storeService.updateOrderStatus(orderId, status);
    onOrdersChange(updated);
  };

  // Login Screen
  if (!session) {
    return (
      <div className="min-h-screen bg-[#FFF9FB] flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#F6E8EE] space-y-6">
          <div className="text-center space-y-1.5">
            <span className="font-wordmark text-3xl font-semibold lowercase text-[#24181D] inline-block">
              the glossy girl
            </span>
            <h1 className="text-lg font-bold text-[#24181D]">Admin Sign In</h1>
            <p className="text-xs sm:text-sm text-[#6E5660]">
              Manage products, shades, and Cash on Delivery orders
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-[#FDF0F3] text-[#A23B58] text-xs font-medium"
              >
                {authError}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-[#24181D]"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@theglossygirl.eg"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] focus:bg-white focus:border-[#C44572] focus:outline-none text-sm text-[#24181D]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#24181D]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] focus:bg-white focus:border-[#C44572] focus:outline-none text-sm text-[#24181D]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-full bg-[#C44572] hover:bg-[#AE3762] text-white text-sm font-semibold cursor-pointer transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="pt-2 border-t border-[#F6E8EE] flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={handleFillDemoCredentials}
              className="text-[#C44572] hover:underline font-medium cursor-pointer"
            >
              Use demo credentials
            </button>
            <button
              type="button"
              onClick={onNavigateStore}
              className="inline-flex items-center gap-1 text-[#6E5660] hover:text-[#24181D] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Store</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const filteredOrders =
    orderFilter === 'all'
      ? orders
      : orders.filter((o) => o.status === orderFilter);

  const finishOptionsForDraft =
    editingProduct?.category === 'lip_gloss'
      ? LIP_GLOSS_FINISHES
      : LIPSTICK_FINISHES;

  return (
    <div className="min-h-screen bg-[#FFFBFD] text-[#24181D]">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#F6E8EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-wordmark text-xl sm:text-2xl font-semibold lowercase text-[#24181D] whitespace-nowrap">
              the glossy girl
            </span>
            <span className="text-xs text-[#6E5660] whitespace-nowrap hidden sm:inline">
              · Admin
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={onNavigateStore}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#6E5660] hover:text-[#C44572] hover:bg-[#FFF6F9] cursor-pointer transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Storefront</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FDF2F6] hover:bg-[#FCE7F0] text-[#AE3762] text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Admin Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Admin sections"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FDF2F6]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'products'}
              onClick={() => setActiveTab('products')}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'products'
                  ? 'bg-[#C44572] text-white'
                  : 'text-[#6E5660] hover:text-[#24181D]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Products &amp; Shades ({products.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'orders'}
              onClick={() => setActiveTab('orders')}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'orders'
                  ? 'bg-[#C44572] text-white'
                  : 'text-[#6E5660] hover:text-[#24181D]'
              }`}
            >
              <Package className="w-4 h-4" aria-hidden="true" />
              <span>Orders ({orders.length})</span>
            </button>
          </div>

          {activeTab === 'products' && (
            <button
              type="button"
              onClick={openNewProductForm}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C44572] hover:bg-[#AE3762] text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Product</span>
            </button>
          )}
        </div>

        {/* TAB 1: Products & Shades */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            {products.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#F6E8EE] space-y-3">
                <p className="text-base font-semibold text-[#24181D]">
                  No products yet
                </p>
                <button
                  type="button"
                  onClick={openNewProductForm}
                  className="px-5 py-2 rounded-full bg-[#C44572] text-white text-sm font-semibold cursor-pointer"
                >
                  Add First Product
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl p-5 border border-[#F6E8EE] space-y-4"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-xl object-cover bg-[#FFF7FA] shrink-0"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs text-[#6E5660]">
                          <span className="font-semibold text-[#C44572]">
                            {CATEGORY_LABELS[product.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{product.finish}</span>
                        </div>
                        <h2 className="text-base font-bold text-[#24181D] truncate">
                          {product.name}
                        </h2>
                        <p className="text-sm font-semibold text-[#24181D] tabular-nums">
                          {product.priceEgp} EGP
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditProductForm(product)}
                          aria-label={`Edit ${product.name}`}
                          className="p-2 rounded-full text-[#6E5660] hover:text-[#C44572] hover:bg-[#FFF6F9] cursor-pointer transition-colors"
                        >
                          <Edit3 className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDeleteId(
                              confirmDeleteId === product.id ? null : product.id
                            )
                          }
                          aria-label={`Delete ${product.name}`}
                          className="p-2 rounded-full text-[#9A838C] hover:text-[#A23B58] hover:bg-[#FFF6F9] cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {confirmDeleteId === product.id && (
                      <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#FDF0F3] text-xs">
                        <span className="text-[#A23B58] font-medium">
                          Delete this product?
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product.id)}
                            className="px-3 py-1 rounded-full bg-[#A23B58] text-white font-semibold cursor-pointer"
                          >
                            Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-3 py-1 rounded-full bg-white text-[#6E5660] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Quick Shade Stock Toggles */}
                    <div className="pt-3 border-t border-[#F8EDF1] space-y-2">
                      <p className="text-xs font-medium text-[#6E5660]">
                        Shades (click to toggle stock):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {product.shades.map((shade) => (
                          <button
                            key={shade.id}
                            type="button"
                            onClick={() =>
                              handleToggleShadeStock(product.id, shade.id)
                            }
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs cursor-pointer transition-colors ${
                              shade.inStock
                                ? 'bg-[#FFF6F9] text-[#24181D] hover:bg-[#FCE7F0]'
                                : 'bg-[#F5EDF0] text-[#8A707A]'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full ring-1 ring-black/10 shrink-0"
                              style={{ backgroundColor: shade.hex }}
                              aria-hidden="true"
                            />
                            <span>{shade.name}</span>
                            <span
                              className={`text-[11px] font-semibold ${
                                shade.inStock
                                  ? 'text-[#2C6E49]'
                                  : 'text-[#A23B58]'
                              }`}
                            >
                              · {shade.inStock ? 'In Stock' : 'Out'}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setOrderFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer ${
                  orderFilter === 'all'
                    ? 'bg-[#FCE7F0] text-[#AE3762] font-semibold'
                    : 'bg-white text-[#6E5660] hover:bg-[#FFF6F9]'
                }`}
              >
                All ({orders.length})
              </button>
              {ORDER_STATUS_LIST.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setOrderFilter(st)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer ${
                    orderFilter === st
                      ? 'bg-[#FCE7F0] text-[#AE3762] font-semibold'
                      : 'bg-white text-[#6E5660] hover:bg-[#FFF6F9]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#F6E8EE] text-sm text-[#6E5660]">
                No orders with this status.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl p-5 sm:p-6 border border-[#F6E8EE] space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F8EDF1]">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-sm sm:text-base text-[#24181D] tabular-nums">
                          {order.reference}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[order.status]}`}
                        >
                          {order.status}
                        </span>
                        <span className="text-xs text-[#6E5660]">
                          {new Date(order.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <label
                          htmlFor={`status-${order.id}`}
                          className="text-xs text-[#6E5660]"
                        >
                          Status:
                        </label>
                        <select
                          id={`status-${order.id}`}
                          value={order.status}
                          onChange={(e) =>
                            handleOrderStatusChange(
                              order.id,
                              e.target.value as OrderStatus
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-[#FFF6F9] border border-[#F0DFE6] text-xs font-semibold text-[#24181D] focus:outline-none focus:border-[#C44572]"
                        >
                          {ORDER_STATUS_LIST.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 text-sm">
                      {/* Customer Details */}
                      <div className="md:col-span-5 space-y-1.5 text-xs sm:text-sm">
                        <h3 className="text-xs font-semibold text-[#C44572]">
                          Customer Details
                        </h3>
                        <p className="font-semibold text-[#24181D]">
                          {order.customer.fullName}
                        </p>
                        <p className="text-[#6E5660] tabular-nums">
                          {order.customer.phone}
                        </p>
                        <p className="text-[#6E5660]">
                          {order.customer.governorate} — {order.customer.address}
                        </p>
                        {order.customer.notes && (
                          <p className="text-xs text-[#8A707A]">
                            Note: {order.customer.notes}
                          </p>
                        )}
                      </div>

                      {/* Order Items */}
                      <div className="md:col-span-7 space-y-2.5">
                        <h3 className="text-xs font-semibold text-[#C44572]">
                          Items (Cash on Delivery)
                        </h3>
                        <ul className="space-y-2 text-xs sm:text-sm">
                          {order.items.map((item, idx) => (
                            <li
                              key={`${item.productId}-${item.shadeId}-${idx}`}
                              className="flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className="w-3 h-3 rounded-full ring-1 ring-black/10 shrink-0"
                                  style={{ backgroundColor: item.shadeHex }}
                                  aria-hidden="true"
                                />
                                <span className="truncate text-[#24181D]">
                                  <span className="text-[#6E5660]">
                                    [{CATEGORY_LABELS[item.category]}]
                                  </span>{' '}
                                  {item.productName} — {item.shadeName} ×{' '}
                                  {item.quantity}
                                </span>
                              </div>
                              <span className="font-medium text-[#24181D] tabular-nums whitespace-nowrap">
                                {item.priceEgp * item.quantity} EGP
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-2 border-t border-[#F8EDF1] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                          <span className="text-[#6E5660] tabular-nums">
                            Subtotal: {order.subtotalEgp} EGP · Shipping:{' '}
                            {order.shippingFeeEgp} EGP
                          </span>
                          <span className="font-bold text-[#C44572] tabular-nums">
                            Total: {order.totalEgp} EGP
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Add / Edit Product Modal */}
      {editingProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add or Edit Product"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24181D]/40 backdrop-blur-[2px] p-0 sm:p-4"
          onClick={() => setEditingProduct(null)}
        >
          <div
            className="w-full sm:max-w-2xl max-h-[92dvh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F6E8EE]">
              <h2 className="text-lg font-bold text-[#24181D]">
                {products.some((p) => p.id === editingProduct.id)
                  ? 'Edit Product'
                  : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                aria-label="Close"
                className="w-9 h-9 rounded-full hover:bg-[#FDF2F6] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#FDF0F3] text-[#A23B58] text-xs font-medium"
                >
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#24181D]">
                    Category
                  </label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      handleCategoryChange(e.target.value as ProductCategory)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] text-sm"
                  >
                    <option value="lip_gloss">Lip Gloss</option>
                    <option value="lipstick">Lipstick</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#24181D]">
                    Finish
                  </label>
                  <select
                    value={editingProduct.finish}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        finish: e.target.value as ProductFinish,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] text-sm"
                  >
                    {finishOptionsForDraft.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-[#24181D]">
                    Product Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        name: e.target.value,
                      })
                    }
                    placeholder="e.g., Petal Glass Lip Gloss"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#24181D]">
                    Price (EGP)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={editingProduct.priceEgp}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        priceEgp: Number(e.target.value),
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] text-sm tabular-nums"
                  />
                </div>
              </div>

              {/* Image Upload + Studio Presets */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#24181D]">
                  Product Image
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <img
                    src={editingProduct.imageUrl}
                    alt="Product preview"
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 rounded-xl object-cover bg-[#FFF7FA] border border-[#F0DFE6]"
                  />
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDF2F6] hover:bg-[#FCE7F0] text-[#AE3762] text-xs font-semibold cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>

                  <select
                    aria-label="Choose studio image preset"
                    value={
                      STUDIO_IMAGE_PRESETS.some(
                        (p) => p.url === editingProduct.imageUrl
                      )
                        ? editingProduct.imageUrl
                        : ''
                    }
                    onChange={(e) => {
                      if (e.target.value) {
                        setEditingProduct({
                          ...editingProduct,
                          imageUrl: e.target.value,
                        });
                      }
                    }}
                    className="px-3 py-2 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] text-xs"
                  >
                    <option value="">Or select studio image...</option>
                    {STUDIO_IMAGE_PRESETS.map((preset) => (
                      <option key={preset.url} value={preset.url}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#24181D]">
                    Scent / Flavor
                  </label>
                  <input
                    type="text"
                    value={editingProduct.scentOrFlavor}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        scentOrFlavor: e.target.value,
                      })
                    }
                    placeholder="e.g., Sweet Vanilla & Berry"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#24181D]">
                    Key Ingredients (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={ingredientsText}
                    onChange={(e) => setIngredientsText(e.target.value)}
                    placeholder="Jojoba Oil, Vitamin E, Squalane"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#24181D]">
                  Short Description
                </label>
                <input
                  type="text"
                  value={editingProduct.description}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] text-sm"
                />
              </div>

              {/* Shades Editor */}
              <div className="space-y-2.5 pt-2 border-t border-[#F6E8EE]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#24181D]">
                    Shades
                  </span>
                  <button
                    type="button"
                    onClick={handleAddShade}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C44572] hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Shade</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {editingProduct.shades.map((shade) => (
                    <div
                      key={shade.id}
                      className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-[#FFF9FB]"
                    >
                      <input
                        type="color"
                        aria-label="Shade hex color"
                        value={shade.hex}
                        onChange={(e) =>
                          handleUpdateShade(shade.id, { hex: e.target.value })
                        }
                        className="w-8 h-8 rounded-lg border border-[#F0DFE6] cursor-pointer bg-white"
                      />
                      <span className="text-[11px] font-mono text-[#6E5660] uppercase w-16">
                        {shade.hex}
                      </span>
                      <input
                        type="text"
                        value={shade.name}
                        onChange={(e) =>
                          handleUpdateShade(shade.id, { name: e.target.value })
                        }
                        placeholder="Shade name"
                        className="flex-1 min-w-[120px] px-3 py-1.5 rounded-lg bg-white border border-[#F0DFE6] text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateShade(shade.id, {
                            inStock: !shade.inStock,
                          })
                        }
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                          shade.inStock
                            ? 'bg-[#E6F4EA] text-[#2C6E49]'
                            : 'bg-[#F5EDF0] text-[#A23B58]'
                        }`}
                      >
                        {shade.inStock ? 'In Stock' : 'Out of Stock'}
                      </button>
                      {editingProduct.shades.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveShade(shade.id)}
                          aria-label="Remove shade"
                          className="p-1.5 text-[#9A838C] hover:text-[#A23B58] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-[#6E5660] hover:bg-[#FFF6F9] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#C44572] hover:bg-[#AE3762] text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
