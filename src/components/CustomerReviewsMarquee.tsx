import { Star } from 'lucide-react';
import { useState, type PointerEvent } from 'react';
import { CATEGORY_LABELS } from '../services/storeService';
import type { CustomerReview } from '../types/store';

interface CustomerReviewsMarqueeProps {
  reviews: CustomerReview[];
}

export function CustomerReviewsMarquee({
  reviews,
}: CustomerReviewsMarqueeProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapPaused, setIsTapPaused] = useState(false);

  if (reviews.length === 0) return null;

  const isPaused = isHovered || isTapPaused;

  const handleCardPointerEnter = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse') {
      setIsHovered(true);
    }
  };

  const handleCardPointerLeave = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse') {
      setIsHovered(false);
    }
  };

  const handleCardTap = () => {
    setIsTapPaused((prev) => !prev);
  };

  const renderGroup = (groupKey: string, ariaHidden?: boolean) => (
    <div
      key={groupKey}
      aria-hidden={ariaHidden}
      className="flex items-stretch gap-3 md:gap-5 pr-3 md:pr-5 shrink-0"
    >
      {reviews.map((review) => (
        <article
          key={`${groupKey}-${review.id}`}
          onPointerEnter={handleCardPointerEnter}
          onPointerLeave={handleCardPointerLeave}
          onClick={handleCardTap}
          className="review-card w-56 md:w-[325px] shrink-0 rounded-2xl bg-[#FFF9FB] p-3 md:p-6 flex flex-col justify-between gap-2.5 md:gap-4 cursor-pointer select-none transition-colors duration-150 hover:bg-[#FFF3F7]"
        >
          <div className="space-y-2 md:space-y-3">
            {/* Star Rating */}
            <div
              className="flex items-center gap-0.5 md:gap-1"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-3 h-3 md:w-3.5 md:h-3.5 ${
                    idx < review.rating
                      ? 'fill-[#C44572] text-[#C44572]'
                      : 'text-[#EAD8DF]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            {/* Review Quote */}
            <p className="text-xs md:text-sm text-[#24181D] leading-snug md:leading-relaxed">
              &ldquo;{review.comment}&rdquo;
            </p>
          </div>

          {/* Reviewer Name & Purchased Product + Shade */}
          <div className="pt-2 md:pt-3 border-t border-[#F4E3EA] space-y-0.5 md:space-y-1">
            <p className="text-[11px] md:text-xs font-semibold text-[#24181D]">
              {review.reviewerName}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] md:text-xs text-[#6E5660]">
              <span
                className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full shrink-0 ring-1 ring-black/10"
                style={{ backgroundColor: review.shadeHex }}
                aria-hidden="true"
              />
              <span className="truncate">
                {CATEGORY_LABELS[review.category]} · {review.productName} —{' '}
                {review.shadeName}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <section
      id="reviews"
      aria-label="Customer Reviews"
      className="scroll-mt-20 border-t border-[#F6E8EE] bg-white py-9 md:py-16"
    >
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 mb-5 md:mb-9 flex items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#C44572]">
            Loved Across Egypt
          </p>
          <h2 className="text-lg md:text-2xl font-bold text-[#24181D]">
            Customer Reviews
          </h2>
        </div>

        <p className="text-[11px] md:text-xs text-[#8A707A] whitespace-nowrap">
          {isPaused ? 'Paused · Tap or move away to resume' : 'Hover or tap to pause'}
        </p>
      </div>

      {/* Seamless Overflow-Hidden Marquee */}
      <div className="relative overflow-hidden no-scrollbar">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 z-10 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 z-10 bg-gradient-to-l from-white to-transparent"
        />

        <div
          className="reviews-marquee-track flex w-max"
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          {renderGroup('primary')}
          {renderGroup('duplicate', true)}
        </div>
      </div>
    </section>
  );
}
