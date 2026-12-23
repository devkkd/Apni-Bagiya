import { MessageCircle } from 'lucide-react';

const NUMBER = '919426567778';

export default function FloatingWhatsApp() {
  const text = encodeURIComponent(
    'Namaste, mujhe Apni Bagiya vermicompost ke baare mein jaankari chahiye.'
  );
  return (
    <a
      href={`https://wa.me/${NUMBER}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 left-5 z-[60] flex h-[52px] items-center gap-2.5 rounded-full bg-[#1e8e4c] px-3.5 text-white shadow-[0_8px_24px_rgba(19,57,28,0.28)] transition hover:bg-[#17743d]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
      <span className="hidden pr-1 text-[0.84rem] font-medium tracking-wide sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
