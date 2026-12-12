import { ShoppingBag } from 'lucide-react';
import { useState, type PointerEvent } from 'react';

interface StoreHeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

type SectionId = 'about' | 'our-products' | 'reviews' | 'contact';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'our-products', label: 'Our Products' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export function StoreHeader({ cartCount, onOpenCart }: StoreHeaderProps) {
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    setMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMobileWrapperPointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType === 'mouse' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover)').matches
    ) {
      setMenuOpen(true);
    }
  };

  const handleMobileWrapperPointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType === 'mouse' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover)').matches
    ) {
      setMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top-most Announcement Bar */}
      <div className="bg-[#FFF6F9] border-b border-[#F6E8EE] px-4 py-1.5 text-center">
        <p className="text-[11px] sm:text-xs font-medium text-[#AE3762] tracking-wide">
          Shipping all over Egypt
        </p>
      </div>

      {/* Sticky Main Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#F6E8EE]">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Editorial lowercase wordmark */}
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('about');
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg md:text-2xl font-bold tracking-tight lowercase text-[#24181D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] rounded"
          >
            the glossy girl
          </a>

          {/* Zone 2: Desktop Section Links (md+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] ${
                    isActive
                      ? 'border-[#C44572] text-[#C44572]'
                      : 'border-transparent text-[#6E5660] hover:text-[#24181D]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Bag Action + Mobile Hamburger Menu (< md) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FDF2F6] hover:bg-[#FCE7F0] text-[#24181D] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572]"
            >
              <ShoppingBag
                className="w-4 h-4 text-[#C44572]"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#C44572] text-white text-[11px] font-semibold tabular-nums">
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger Trigger (< md) */}
            <div
              className="relative md:hidden"
              onPointerEnter={handleMobileWrapperPointerEnter}
              onPointerLeave={handleMobileWrapperPointerLeave}
            >
              <button
                type="button"
                aria-expanded={menuOpen}
                aria-label="Toggle menu"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="w-10 h-10 rounded-full hover:bg-[#FFF6F9] flex flex-col items-center justify-center gap-[5px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572]"
              >
                <span
                  aria-hidden="true"
                  className={`block w-5 h-[1.75px] rounded-full bg-[#24181D] transition-all duration-200 origin-center ${
                    menuOpen ? 'translate-y-[6.75px] rotate-45 bg-[#C44572]' : ''
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`block w-5 h-[1.75px] rounded-full bg-[#24181D] transition-all duration-200 ${
                    menuOpen ? 'opacity-0 scale-x-0' : ''
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`block w-5 h-[1.75px] rounded-full bg-[#24181D] transition-all duration-200 origin-center ${
                    menuOpen
                      ? '-translate-y-[6.75px] -rotate-45 bg-[#C44572]'
                      : ''
                  }`}
                />
              </button>

              {/* Mobile Dropdown Panel */}
              {menuOpen && (
                <nav
                  aria-label="Mobile navigation"
                  className="absolute right-0 top-full mt-1.5 w-48 rounded-2xl bg-white shadow-lg border border-[#F6E8EE] py-2 px-1.5 z-40 flex flex-col"
                >
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`px-3.5 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#FFF6F9] text-[#C44572] font-semibold'
                            : 'text-[#24181D] hover:bg-[#FFF9FB] hover:text-[#C44572]'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
