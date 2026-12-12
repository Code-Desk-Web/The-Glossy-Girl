import {
  HYGIENE_RETURN_NOTE,
  STORE_CONTACT,
} from '../services/storeService';

export function StoreFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-[#FFF9FB] border-t border-[#F6E8EE]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="space-y-2.5">
            <span className="font-wordmark text-2xl font-semibold lowercase text-[#24181D] inline-block">
              the glossy girl
            </span>
            <p className="text-xs sm:text-sm text-[#6E5660] max-w-md">
              A boutique lip house crafting cushiony lip glosses and everyday wearable lipsticks.
            </p>
            <div className="flex items-center gap-5 pt-1 text-xs sm:text-sm font-medium">
              <a
                href={STORE_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C44572] hover:text-[#AE3762] hover:underline cursor-pointer transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook</span>
              </a>

              <a
                href={STORE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C44572] hover:text-[#AE3762] hover:underline cursor-pointer transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 shrink-0"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-[#6E5660] space-y-1 sm:text-right max-w-md">
            <p className="font-medium text-[#24181D]">
              Cash on Delivery across all Egyptian governorates
            </p>
            <p>{HYGIENE_RETURN_NOTE}</p>
          </div>
        </div>

        <div className="pt-5 border-t border-[#F3DCE4] flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A707A]">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-wordmark text-sm lowercase">
              the glossy girl
            </span>
            . All rights reserved.
          </p>
          <p>Prices in Egyptian Pounds (EGP)</p>
        </div>
      </div>
    </footer>
  );
}
