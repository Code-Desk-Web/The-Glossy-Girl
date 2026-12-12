import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATEGORY_LABELS } from '../services/storeService';
import type { Product, ProductShade } from '../types/store';
import { ShadePreviewImage } from './ShadePreviewImage';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product, selectedShadeId: string) => void;
  onAddToCart: (product: Product, shade: ProductShade) => void;
}

export function ProductCard({
  product,
  onOpenDetail,
  onAddToCart,
}: ProductCardProps) {
  const defaultShade =
    product.shades.find((s) => s.inStock) ?? product.shades[0];
  const [selectedShadeId, setSelectedShadeId] = useState<string>(
    defaultShade?.id ?? ''
  );
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product.shades.some((s) => s.id === selectedShadeId)) {
      const next = product.shades.find((s) => s.inStock) ?? product.shades[0];
      setSelectedShadeId(next?.id ?? '');
    }
  }, [product.shades, selectedShadeId]);

  const activeShade =
    product.shades.find((s) => s.id === selectedShadeId) ?? product.shades[0];

  const handleAdd = () => {
    if (!activeShade || !activeShade.inStock) return;
    onAddToCart(product, activeShade);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group cursor-pointer flex flex-col bg-white rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFCFD]">
      {/* Studio Product Image with Live Shade Color-Shift Preview */}
      <button
        type="button"
        onClick={() => onOpenDetail(product, activeShade?.id ?? '')}
        aria-label={`View details for ${product.name}`}
        className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-2.5 sm:mb-3.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572]"
      >
        <ShadePreviewImage
          imageUrl={product.imageUrl}
          alt={product.name}
          category={product.category}
          finish={product.finish}
          activeShade={activeShade}
          className="w-full h-full"
          imageClassName="group-hover:scale-[1.03]"
        />
      </button>

      {/* Unboxed Quiet Category + Finish Metadata */}
      <div className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-[#6E5660] mb-1 truncate">
        <span className="font-medium text-[#C44572]">
          {CATEGORY_LABELS[product.category]}
        </span>
        <span aria-hidden="true">·</span>
        <span className="truncate">{product.finish}</span>
      </div>

      {/* Product Title & Price in EGP */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3 mb-2.5 sm:mb-3">
        <button
          type="button"
          onClick={() => onOpenDetail(product, activeShade?.id ?? '')}
          className="text-left text-[13px] sm:text-[17px] font-semibold text-[#24181D] group-hover:text-[#C44572] transition-colors leading-snug cursor-pointer focus-visible:outline-none focus-visible:underline line-clamp-2 sm:line-clamp-none"
        >
          {product.name}
        </button>
        <span className="text-[13px] sm:text-[15px] font-semibold text-[#24181D] whitespace-nowrap shrink-0 tabular-nums">
          {product.priceEgp} EGP
        </span>
      </div>

      {/* Clickable Shade Swatches + Active Shade Name & Stock Status */}
      {product.shades.length > 0 && (
        <div className="space-y-2 mb-3 sm:mb-4">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {product.shades.map((shade) => {
              const isSelected = shade.id === activeShade?.id;
              return (
                <button
                  key={shade.id}
                  type="button"
                  onClick={() => setSelectedShadeId(shade.id)}
                  aria-label={`Shade ${shade.name}${shade.inStock ? '' : ' — Out of stock'}`}
                  aria-pressed={isSelected}
                  title={shade.name}
                  className={`relative w-5 h-5 sm:w-6 sm:h-6 rounded-full cursor-pointer transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'ring-2 ring-[#C44572] ring-offset-2 scale-105'
                      : 'ring-1 ring-[#EAD8DF] hover:scale-105'
                  } ${!shade.inStock ? 'opacity-50' : ''}`}
                  style={{ backgroundColor: shade.hex }}
                >
                  {!shade.inStock && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="w-4 h-[1.5px] bg-[#24181D]/70 -rotate-45 rounded-full" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeShade && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 text-[11px] sm:text-xs">
              <span className="text-[#24181D] font-medium truncate">
                {activeShade.name}
              </span>
              <span
                className={`whitespace-nowrap shrink-0 font-medium ${
                  activeShade.inStock ? 'text-[#2C6E49]' : 'text-[#A23B58]'
                }`}
              >
                {activeShade.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Primary Action Button */}
      <div className="mt-auto pt-1 flex items-center gap-2">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!activeShade || !activeShade.inStock}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-3 sm:px-5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] focus-visible:ring-offset-2 ${
            !activeShade || !activeShade.inStock
              ? 'bg-[#F5EDF0] text-[#9A838C] cursor-not-allowed'
              : justAdded
                ? 'bg-[#2C6E49] text-white cursor-pointer'
                : 'bg-[#C44572] hover:bg-[#AE3762] active:scale-[0.99] text-white cursor-pointer'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : !activeShade || !activeShade.inStock ? (
            <span>Out of Stock</span>
          ) : (
            <span>Add to Bag</span>
          )}
        </button>

        <button
          type="button"
          onClick={() => onOpenDetail(product, activeShade?.id ?? '')}
          className="hidden sm:inline-flex py-2.5 px-4 rounded-full text-xs font-medium text-[#6E5660] hover:text-[#C44572] hover:bg-[#FFF6F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572]"
        >
          Details
        </button>
      </div>
    </article>
  );
}
