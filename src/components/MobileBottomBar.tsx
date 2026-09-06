import { Phone, MessageSquareText } from 'lucide-react';

export default function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-brand-ink/10 bg-white/95 backdrop-blur-md lg:hidden">
      <a
        href="tel:01412809606"
        className="flex items-center justify-center gap-2 py-4 text-[16px] font-bold text-brand-ink active:bg-brand-mist"
      >
        <Phone className="h-5 w-5 text-brand" strokeWidth={2.2} />
        Call Now
      </a>
      <a
        href="#quote"
        className="flex items-center justify-center gap-2 bg-accent py-4 text-[16px] font-extrabold text-white active:bg-accent-dark"
      >
        <MessageSquareText className="h-5 w-5" strokeWidth={2.2} />
        Get Quote
      </a>
    </div>
  );
}
