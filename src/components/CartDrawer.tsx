import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { CATEGORY_LABELS, storeService } from '../services/storeService';
import type { CartItem, Order } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, shadeId: string, delta: number) => void;
  onRemoveItem: (productId: string, shadeId: string) => void;
  onClearCart: () => void;
  onOrderCreated: (order: Order) => void;
}

const EGYPT_PHONE_REGEX = /^01[0125][0-9]{8}$/;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
}: CartDrawerProps) {
  const shippingRates = storeService.getShippingRates();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [governorate, setGovernorate] = useState(
    shippingRates[0]?.governorate ?? 'Cairo'
  );
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.priceEgp * item.quantity,
    0
  );
  const selectedRate = shippingRates.find(
    (r) => r.governorate === governorate
  );
  const shippingFee = items.length > 0 ? (selectedRate?.feeEgp ?? 0) : 0;
  const total = subtotal + shippingFee;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = fullName.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    const trimmedAddress = address.trim();

    if (trimmedName.length < 3) {
      setFormError('Please enter your full name (at least 3 characters).');
      return;
    }
    if (!EGYPT_PHONE_REGEX.test(cleanPhone)) {
      setFormError(
        'Please enter a valid 11-digit Egyptian mobile number starting with 010, 011, 012, or 015.'
      );
      return;
    }
    if (!governorate) {
      setFormError('Please select a governorate to calculate shipping.');
      return;
    }
    if (trimmedAddress.length < 8) {
      setFormError('Please enter your full street address for delivery.');
      return;
    }

    const order = storeService.createOrder({
      customer: {
        fullName: trimmedName,
        phone: cleanPhone,
        governorate,
        address: trimmedAddress,
        notes: notes.trim() || undefined,
      },
      items: items.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        category: item.category,
        shadeId: item.shadeId,
        shadeName: item.shadeName,
        shadeHex: item.shadeHex,
        priceEgp: item.priceEgp,
        quantity: item.quantity,
      })),
      shippingFeeEgp: shippingFee,
    });

    setConfirmedOrder(order);
    onOrderCreated(order);
    onClearCart();
    setFullName('');
    setPhone('');
    setAddress('');
    setNotes('');
  };

  const handleCloseDrawer = () => {
    if (confirmedOrder) {
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
      className="fixed inset-0 z-50 flex justify-end bg-[#24181D]/35 backdrop-blur-[2px]"
      onClick={handleCloseDrawer}
    >
      <aside
        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F6E8EE]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C44572]" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold text-[#24181D]">
              {confirmedOrder ? 'Order Confirmed' : 'Your Bag'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-[#FDF2F6] text-[#24181D] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {confirmedOrder ? (
            <div className="py-4 space-y-6">
              <div className="flex flex-col items-center text-center space-y-3 p-5 rounded-2xl bg-[#FFF6F9]">
                <CheckCircle2
                  className="w-11 h-11 text-[#2C6E49]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#6E5660]">
                    Order Reference
                  </p>
                  <p className="text-xl font-bold text-[#C44572] tabular-nums">
                    {confirmedOrder.reference}
                  </p>
                </div>
                <p className="text-sm text-[#24181D] leading-relaxed">
                  Thank you, {confirmedOrder.customer.fullName}. Your Cash on Delivery order has been placed and our team will reach out shortly to confirm delivery.
                </p>
              </div>

              <div className="space-y-3 text-sm border-t border-[#F6E8EE] pt-4">
                <h3 className="font-semibold text-[#24181D]">Order Summary</h3>
                <div className="space-y-2 text-xs sm:text-sm">
                  {confirmedOrder.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.shadeId}`}
                      className="flex items-center justify-between gap-2 text-[#6E5660]"
                    >
                      <span className="truncate">
                        {item.productName} ({item.shadeName}) × {item.quantity}
                      </span>
                      <span className="font-medium text-[#24181D] tabular-nums whitespace-nowrap">
                        {item.priceEgp * item.quantity} EGP
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#F6E8EE] text-xs sm:text-sm">
                  <div className="flex justify-between text-[#6E5660]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      {confirmedOrder.subtotalEgp} EGP
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6E5660]">
                    <span>Shipping ({confirmedOrder.customer.governorate})</span>
                    <span className="tabular-nums">
                      {confirmedOrder.shippingFeeEgp} EGP
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#24181D] pt-1">
                    <span>Total Due on Delivery</span>
                    <span className="text-[#C44572] tabular-nums">
                      {confirmedOrder.totalEgp} EGP
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-3 px-6 rounded-full bg-[#C44572] hover:bg-[#AE3762] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="mx-auto w-14 h-14 rounded-full bg-[#FFF6F9] flex items-center justify-center text-[#C44572]">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-[#24181D]">
                  Your bag is currently empty
                </p>
                <p className="text-sm text-[#6E5660]">
                  Pick your favorite Lip Gloss or Lipstick shade to begin.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#FDF2F6] hover:bg-[#FCE7F0] text-[#C44572] text-sm font-semibold cursor-pointer transition-colors"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <>
              {/* Itemized Cart List */}
              <ul className="divide-y divide-[#F6E8EE]">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.shadeId}`}
                    className="py-4 first:pt-0 flex gap-3.5"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.productName}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-xl object-cover bg-[#FFF7FA] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-medium text-[#C44572]">
                          {CATEGORY_LABELS[item.category]}
                        </p>
                        <h3 className="text-sm font-semibold text-[#24181D] truncate">
                          {item.productName}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-1 text-xs text-[#6E5660]">
                          <span
                            className="w-3 h-3 rounded-full ring-1 ring-black/10 shrink-0"
                            style={{ backgroundColor: item.shadeHex }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.shadeName}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-2.5">
                        {/* Quantity Steppers */}
                        <div className="inline-flex items-center gap-1 rounded-full bg-[#FFF6F9] px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.productId, item.shadeId, -1)
                            }
                            aria-label="Decrease quantity"
                            className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-white text-[#24181D] cursor-pointer transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#24181D]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.productId, item.shadeId, 1)
                            }
                            aria-label="Increase quantity"
                            className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-white text-[#24181D] cursor-pointer transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-semibold text-[#24181D] tabular-nums whitespace-nowrap">
                            {item.priceEgp * item.quantity} EGP
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onRemoveItem(item.productId, item.shadeId)
                            }
                            aria-label={`Remove ${item.productName}`}
                            className="p-1.5 rounded-full text-[#9A838C] hover:text-[#A23B58] hover:bg-[#FFF6F9] cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Order Summary */}
              <div className="p-4 rounded-2xl bg-[#FFF6F9] space-y-2 text-sm">
                <div className="flex items-center justify-between text-[#6E5660]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#24181D] tabular-nums">
                    {subtotal} EGP
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#6E5660]">
                  <span>
                    Shipping ({governorate})
                    {selectedRate ? ` · ${selectedRate.estimatedDays}` : ''}
                  </span>
                  <span className="font-medium text-[#24181D] tabular-nums">
                    {shippingFee} EGP
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#F3DCE4] text-base font-bold text-[#24181D]">
                  <span>Total</span>
                  <span className="text-[#C44572] tabular-nums">
                    {total} EGP
                  </span>
                </div>
              </div>

              {/* COD Checkout Form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4 pb-2">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-[#24181D]">
                    Delivery Details (Cash on Delivery)
                  </h3>
                  <p className="text-xs text-[#6E5660]">
                    Pay in cash to the courier when your package arrives.
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-[#FDF0F3] text-[#A23B58] text-xs font-medium leading-relaxed"
                  >
                    {formError}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold text-[#24181D]"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Sara Ahmed Mahmoud"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] focus:bg-white focus:border-[#C44572] focus:outline-none text-sm text-[#24181D]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold text-[#24181D]"
                  >
                    Egyptian Mobile Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01012345678"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] focus:bg-white focus:border-[#C44572] focus:outline-none text-sm text-[#24181D] tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-gov"
                    className="block text-xs font-semibold text-[#24181D]"
                  >
                    Governorate
                  </label>
                  <select
                    id="checkout-gov"
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] focus:bg-white focus:border-[#C44572] focus:outline-none text-sm text-[#24181D]"
                  >
                    {shippingRates.map((rate) => (
                      <option key={rate.governorate} value={rate.governorate}>
                        {rate.governorate} — {rate.feeEgp} EGP shipping
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-semibold text-[#24181D]"
                  >
                    Street Address
                  </label>
                  <textarea
                    id="checkout-address"
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Area, street name, building & floor number"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] focus:bg-white focus:border-[#C44572] focus:outline-none text-sm text-[#24181D] resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-semibold text-[#6E5660]"
                  >
                    Delivery Notes (Optional)
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred delivery hours or landmark"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0DFE6] focus:bg-white focus:border-[#C44572] focus:outline-none text-sm text-[#24181D]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-[#C44572] hover:bg-[#AE3762] active:scale-[0.99] text-white text-sm sm:text-base font-semibold cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] focus-visible:ring-offset-2"
                >
                  Place COD Order — {total} EGP
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
