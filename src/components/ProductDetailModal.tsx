import { Check, Info, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CATEGORY_LABELS,
  HYGIENE_RETURN_NOTE,
} from '../services/storeService';
import type { Product, ProductShade } from '../types/store';
import { ShadePreviewImage } from './ShadePreviewImage';

interface ProductDetailModalProps {
  product: Product | null;
  initialShadeId?: string;
  onClose: () => void;
  onAddToCart: (product: Product, shade: ProductShade) => void;
}

export function ProductDetailModal({
  product,
  initialShadeId,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedShadeId, setSelectedShadeId] = useState<string>('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setJustAdded(false);
    const matching = product.shades.find((s) => s.id === initialShadeId);
    const fallback = product.shades.find((s) => s.inStock) ?? product.shades[0];
    setSelectedShadeId(matching?.id ?? fallback?.id ?? '');
  }, [product, initialShadeId]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeShade =
    product.shades.find((s) => s.id === selectedShadeId) ?? product.shades[0];

  const handleAdd = () => {
    if (!activeShade || !activeShade.inStock) return;
    onAddToCart(product, activeShade);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24181D]/35 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky top-4 right-4 float-right z-10 m-4 sm:m-5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-[#FDF2F6] text-[#24181D] shadow-sm cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8">
          {/* Image Column with Live Shade Color-Shift Preview */}
          <div className="md:col-span-5">
            <ShadePreviewImage
              imageUrl={product.imageUrl}
              alt={product.name}
              category={product.category}
              finish={product.finish}
              activeShade={activeShade}
              className="aspect-[4/3] md:aspect-square rounded-2xl w-full"
            />
          </div>

          {/* Info & Purchase Module */}
          <div className="md:col-span-7 flex flex-col space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-[#6E5660]">
                <span className="font-semibold text-[#C44572]">
                  {CATEGORY_LABELS[product.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span>Finish: {product.finish}</span>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <h2
                  id="product-detail-title"
                  className="text-xl sm:text-2xl font-bold text-[#24181D]"
                >
                  {product.name}
                </h2>
                <span className="text-lg sm:text-xl font-bold text-[#C44572] whitespace-nowrap shrink-0 tabular-nums">
                  {product.priceEgp} EGP
                </span>
              </div>

              <p className="text-sm text-[#6E5660] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Shade Selector */}
            {product.shades.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-[#24181D]">
                    Shade:{' '}
                    <span className="text-[#C44572]">{activeShade?.name}</span>
                  </span>
                  {activeShade && (
                    <span
                      className={`font-medium ${
                        activeShade.inStock ? 'text-[#2C6E49]' : 'text-[#A23B58]'
                      }`}
                    >
                      {activeShade.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.shades.map((shade) => {
                    const isSelected = shade.id === activeShade?.id;
                    return (
                      <button
                        key={shade.id}
                        type="button"
                        onClick={() => setSelectedShadeId(shade.id)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] ${
                          isSelected
                            ? 'bg-[#FDF2F6] text-[#24181D] font-semibold ring-1 ring-[#C44572]'
                            : 'bg-[#FAFAFA] text-[#6E5660] hover:bg-[#FFF6F9]'
                        } ${!shade.inStock ? 'opacity-60' : ''}`}
                      >
                        <span
                          className="w-4 h-4 rounded-full shrink-0 ring-1 ring-black/10"
                          style={{ backgroundColor: shade.hex }}
                          aria-hidden="true"
                        />
                        <span className="whitespace-nowrap">{shade.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add to Bag Button */}
            <button
              type="button"
              onClick={handleAdd}
              disabled={!activeShade || !activeShade.inStock}
              className={`w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm sm:text-base font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] focus-visible:ring-offset-2 ${
                !activeShade || !activeShade.inStock
                  ? 'bg-[#F5EDF0] text-[#9A838C] cursor-not-allowed'
                  : justAdded
                    ? 'bg-[#2C6E49] text-white cursor-pointer'
                    : 'bg-[#C44572] hover:bg-[#AE3762] text-white cursor-pointer'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : !activeShade || !activeShade.inStock ? (
                <span>Currently Out of Stock</span>
              ) : (
                <span>Add to Bag — {product.priceEgp} EGP</span>
              )}
            </button>

            {/* Editorial Specs (Scent/Flavor + Key Ingredients; No "How to use" section) */}
            <div className="space-y-3.5 pt-3 border-t border-[#F6E8EE] text-sm">
              <div>
                <h3 className="text-xs font-semibold text-[#C44572] mb-1">
                  Scent / Flavor
                </h3>
                <p className="text-[#24181D]">{product.scentOrFlavor}</p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#C44572] mb-1">
                  Key Ingredients
                </h3>
                <p className="text-[#24181D]">
                  {product.keyIngredients.join(' · ')}
                </p>
              </div>
            </div>

            {/* Hygiene Non-Returnable Note */}
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FFF6F9] text-xs text-[#6E5660] leading-relaxed">
              <Info
                className="w-4 h-4 text-[#C44572] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>{HYGIENE_RETURN_NOTE}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
