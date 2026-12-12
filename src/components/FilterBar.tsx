import {
  ALL_FINISHES,
  LIP_GLOSS_FINISHES,
  LIPSTICK_FINISHES,
} from '../services/storeService';
import type { ProductCategory, ProductFinish } from '../types/store';

export type CategoryFilter = 'all' | ProductCategory;
export type FinishFilter = 'all' | ProductFinish;

interface FilterBarProps {
  activeCategory: CategoryFilter;
  activeFinish: FinishFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  onSelectFinish: (finish: FinishFilter) => void;
  resultCount: number;
}

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'lip_gloss', label: 'Lip Gloss' },
  { id: 'lipstick', label: 'Lipstick' },
];

export function FilterBar({
  activeCategory,
  activeFinish,
  onSelectCategory,
  onSelectFinish,
  resultCount,
}: FilterBarProps) {
  const availableFinishes: ProductFinish[] =
    activeCategory === 'lip_gloss'
      ? LIP_GLOSS_FINISHES
      : activeCategory === 'lipstick'
        ? LIPSTICK_FINISHES
        : ALL_FINISHES;

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* Level 1: Category Tabs + Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Product Category"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FDF2F6]"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] ${
                  isActive
                    ? 'bg-[#C44572] text-white shadow-sm'
                    : 'text-[#6E5660] hover:text-[#24181D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-[#6E5660] tabular-nums">
          {resultCount} {resultCount === 1 ? 'product' : 'products'}
        </p>
      </div>

      {/* Level 2: Dynamic Finish Filter */}
      <div
        aria-label="Filter by finish"
        className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        <span className="text-xs text-[#6E5660] whitespace-nowrap shrink-0 mr-1">
          Finish:
        </span>
        <button
          type="button"
          onClick={() => onSelectFinish('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] ${
            activeFinish === 'all'
              ? 'bg-[#FCE7F0] text-[#AE3762] font-semibold'
              : 'bg-white text-[#6E5660] hover:bg-[#FFF6F9] hover:text-[#24181D]'
          }`}
        >
          All
        </button>

        {availableFinishes.map((finish) => {
          const isActive = activeFinish === finish;
          return (
            <button
              key={finish}
              type="button"
              onClick={() => onSelectFinish(finish)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] ${
                isActive
                  ? 'bg-[#FCE7F0] text-[#AE3762] font-semibold'
                  : 'bg-white text-[#6E5660] hover:bg-[#FFF6F9] hover:text-[#24181D]'
              }`}
            >
              {finish}
            </button>
          );
        })}
      </div>
    </div>
  );
}
