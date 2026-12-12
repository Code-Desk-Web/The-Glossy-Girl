import { getWhatsAppUrl } from '../services/storeService';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-13 h-13 rounded-full bg-[#C44572] hover:bg-[#AE3762] active:scale-95 text-white shadow-[0_8px_24px_rgba(196,69,114,0.32)] flex items-center justify-center cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C44572] focus-visible:ring-offset-2"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969s-4.453-10-9.969-10zm5.797 14.141c-.25.703-1.422 1.344-1.969 1.422-.5.078-1.156.109-1.859-.109-.438-.141-.984-.328-1.688-.641-2.969-1.281-4.906-4.266-5.063-4.469-.141-.203-1.203-1.609-1.203-3.063 0-1.453.766-2.172 1.031-2.469.266-.297.594-.375.797-.375.203 0 .391.016.563.016.188 0 .422-.063.656.516.25.594.844 2.063.922 2.219.078.156.125.328.031.531-.109.203-.156.328-.313.5-.156.172-.313.391-.453.531-.156.141-.313.297-.141.594.188.297.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.516 1.563.297.141.469.125.641-.078.188-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.281.094 1.766.828 2.063.984.297.141.5.219.578.344.078.125.078.734-.172 1.438z" />
      </svg>
    </a>
  );
}
