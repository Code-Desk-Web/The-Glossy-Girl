import { ArrowDownRight } from 'lucide-react';

interface HeroSectionProps {
  onBrowseShades: () => void;
}

export function HeroSection({ onBrowseShades }: HeroSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden scroll-mt-20 border-b border-[#F9EEF2] min-h-[340px] sm:min-h-[420px] flex items-center justify-center"
    >
      {/* Single full-bleed background photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="/src/assets/images/hero_applying_gloss_1797114734712.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center blur-[2px] scale-105"
        />

        {/* Light white veil */}
        <div className="absolute inset-0 bg-white/40" />
      </div>

      {/* Centered Hero Copy & CTA */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col items-center justify-center text-center space-y-4 sm:space-y-5">
        <p className="text-xs sm:text-sm font-semibold text-[#B33864]">
          Boutique Lip Gloss &amp; Lipstick
        </p>
        <h1 className="hero-headline-enter text-[28px] sm:text-4xl lg:text-[44px] font-bold leading-[1.2] text-[#24181D] [text-wrap:balance]">
          Soft glossy shine and plush creamy color for every day.
        </h1>
        <p className="text-sm sm:text-base font-medium text-[#3A2830] leading-relaxed max-w-lg">
          Weightless lip glosses and conditioning lipsticks crafted in soft, wearable pink and rose tones.
        </p>
        <div className="pt-1 hero-cta-enter">
          <button
            type="button"
            onClick={onBrowseShades}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#C44572] hover:bg-[#AE3762] active:scale-[0.99] text-white text-sm sm:text-[15px] font-semibold cursor-pointer shadow-sm transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] focus-visible:ring-offset-2"
          >
            <span>Browse Shades</span>
            <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
