import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/61488841883"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-xl text-white font-body font-semibold text-sm transition-transform hover:scale-105 active:scale-95"
      style={{ backgroundColor: "#25D366" }}
      aria-label="Chat with us on WhatsApp"
      data-ocid="whatsapp.primary_button"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
