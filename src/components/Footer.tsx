import { Star, MapPin, Phone, Mail } from 'lucide-react';

const columns = [
  {
    title: 'New Boiler',
    links: ['Free Quote', 'Boiler Packages', 'Finance Options', 'Aftercare'],
  },
  {
    title: 'Services',
    links: ['Boiler Repairs', 'Boiler Service', 'Worcester Boilers', 'Ideal Boilers'],
  },
  {
    title: 'About',
    links: ['About Our Company', 'Meet The Team', 'Contact Us', 'Site Map'],
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-brand-dark pt-14 text-white">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr]">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3">
              <img src="/images/favicon-green.png" alt="" className="h-11 w-auto" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[17px] font-semibold tracking-tight">
                  The Glasgow Boiler
                </span>
                <span className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.32em] text-brand">
                  Company
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-white/55">
              Glasgow's highest-rated boiler installation company. Diamond accredited installers for
              Worcester Bosch and Ideal, serving Glasgow &amp; Lanarkshire.
            </p>
            <div className="mt-5 flex items-center gap-1.5">
              <span className="flex text-amber-star">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span className="text-[13px] font-bold">4.9/5 · 2,200+ reviews</span>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
                {col.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#quote"
                      className="text-[14px] font-medium text-white/60 transition hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column — standout phone + CTA */}
          <div>
            <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
              Get in touch
            </div>
            <a
              href="tel:01412809606"
              className="mt-4 flex items-center gap-3 rounded-2xl bg-accent p-4 shadow-[0_14px_28px_-10px_rgba(252,96,0,0.6)] transition hover:-translate-y-0.5 hover:bg-accent-dark"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20">
                <Phone className="h-5 w-5 text-white" strokeWidth={2.2} />
              </span>
              <span className="leading-tight">
                <span className="block text-[10.5px] font-bold uppercase tracking-wider text-white/80">
                  Call us free
                </span>
                <span className="block text-[19px] font-extrabold tracking-tight text-white">
                  0141 280 9606
                </span>
              </span>
            </a>
            <ul className="mt-4 space-y-3 text-[13.5px] font-medium text-white/55">
              <li>
                <a
                  href="mailto:enquiries@theglasgowboilercompany.com"
                  className="flex items-start gap-2.5 transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  enquiries@theglasgowboilercompany.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                20–23 Woodside Place, Glasgow G3 7QL
              </li>
            </ul>
            <a
              href="#quote"
              className="mt-5 flex w-full items-center justify-center rounded-2xl bg-accent px-6 py-4 text-[16px] font-extrabold text-white shadow-[0_14px_28px_-10px_rgba(252,96,0,0.7)] transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
            >
              Get Instant Quote
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6">
          <p className="text-[12px] leading-relaxed text-white/35">
            All rights reserved. The Edinburgh Boiler Company Ltd T/A The Glasgow Boiler Company ©
            2026 ·{' '}
            <a href="#" className="underline decoration-white/20 hover:text-white/60">
              Terms &amp; conditions
            </a>{' '}
            ·{' '}
            <a href="#" className="underline decoration-white/20 hover:text-white/60">
              Privacy policy
            </a>{' '}
            ·{' '}
            <a href="#" className="underline decoration-white/20 hover:text-white/60">
              Complaints policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
