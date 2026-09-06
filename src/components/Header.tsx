import { useEffect, useState } from 'react';
import { Menu, X, Phone, Star, Mail } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#packages' },
  { label: 'Areas', href: '#areas' },
  { label: 'About', href: '#why' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar — real accreditations + real email */}
      <div className="hidden bg-brand-deep text-white/90 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-[12.5px] font-medium lg:px-8">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-current" />
              ))}
            </span>
            <span>
              <strong className="font-bold text-white">4.9/5</strong> from 2,200+ verified local reviews
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span>Gas Safe Registered · Worcester &amp; Ideal Diamond Installer</span>
            <a
              href="mailto:enquiries@theglasgowboilercompany.com"
              className="flex items-center gap-1.5 underline decoration-white/30 underline-offset-2 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              enquiries@theglasgowboilercompany.com
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 shadow-[0_1px_0_rgba(0,36,72,0.08),0_12px_32px_-16px_rgba(0,36,72,0.25)] backdrop-blur-md'
            : 'bg-white'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled ? 'h-16' : 'h-[76px]'
          }`}
        >
          {/* Logo lockup — real favicon mark + wordmark */}
          <a href="#home" className="group flex items-center gap-3">
            <img
              src="/images/favicon-green.png"
              alt="The Glasgow Boiler Company"
              className={`w-auto transition-all duration-300 ${scrolled ? 'h-9' : 'h-11'}`}
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[19px] font-semibold tracking-tight text-brand-ink">
                The Glasgow Boiler
              </span>
              <span className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.32em] text-brand">
                Company
              </span>
            </span>
          </a>

          {/* Nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-3.5 py-2 text-[14.5px] font-semibold text-brand-ink/75 transition-colors hover:text-brand after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTAs */}
          <div className="hidden items-center gap-5 lg:flex">
            <a href="tel:01412809606" className="group flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-mist text-brand transition group-hover:bg-brand group-hover:text-white">
                <Phone className="h-4.5 w-4.5" strokeWidth={2.2} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-brand-ink/50">
                  Call us free
                </span>
                <span className="text-[15px] font-extrabold text-brand-ink">0141 280 9606</span>
              </span>
            </a>
          <a
            href="#quote"
            className="rounded-full bg-accent px-6 py-3 text-[14.5px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(252,96,0,0.55)] transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
          >
            Get Instant Quote
          </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-brand-ink transition hover:bg-brand-mist lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="animate-fade-in border-t border-brand-ink/5 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-brand-ink/5 px-2 py-4 text-[16px] font-semibold text-brand-ink"
              >
                {link.label}
                <span className="text-brand">→</span>
              </a>
            ))}
            <a
              href="tel:01412809606"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl border-2 border-brand-ink/10 py-4 text-[16px] font-bold text-brand-ink"
            >
              <Phone className="h-5 w-5" /> Call 0141 280 9606
            </a>
            <a
              href="#quote"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center rounded-xl bg-accent py-4 text-[16px] font-extrabold text-white"
            >
              Get Instant Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
