import { ArrowRight, Phone, Star, ShieldCheck, BadgeCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-brand-ink text-white grain">
      {/* Glow accents */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:py-20">
          {/* ── Left: copy on navy ── */}
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[12.5px] font-bold text-white/85">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Glasgow's highest-rated boiler installer
            </div>

            <h1 className="font-display text-[42px] font-semibold leading-[1.02] tracking-tight text-white sm:text-[56px] lg:text-[62px]">
              New Boiler Installation in Glasgow
              <span className="mt-1 block text-[0.72em] leading-tight text-accent">
                from{' '}
                <span className="relative whitespace-nowrap">£2,250
                  <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 120 8" fill="none" preserveAspectRatio="none">
                    <path d="M2 6C30 2 60 1.5 118 4" stroke="#fc6000" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-[19px] font-semibold leading-snug text-white">
              Fixed price. Fitted in a day. Warm by tonight.
            </p>
            <p className="mt-2.5 max-w-lg text-[16px] leading-relaxed text-white/65">
              Get your price online in under 3 minutes —{' '}
              <strong className="font-bold text-white">no salesmen, no hidden costs,</strong>{' '}
              10–12 year guarantees available.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#quote"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-bold text-white shadow-[0_16px_32px_-10px_rgba(252,96,0,0.65)] transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                Get My Instant Quote
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:01412809606"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/20 bg-white/5 px-7 py-4 text-base font-bold text-white backdrop-blur transition-all hover:border-white/40 hover:bg-white/10"
              >
                <Phone className="h-4.5 w-4.5 text-accent" strokeWidth={2.2} />
                Call 0141 280 9606
              </a>
            </div>

            {/* Trust line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13.5px] font-medium text-white/65">
              <span className="flex items-center gap-1.5">
                <span className="flex text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <strong className="font-bold text-white">4.9/5</strong> from 2,200+ local customers
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4.5 w-4.5 text-accent" /> Gas Safe Registered
              </span>
              <span className="flex items-center gap-1.5">
                <BadgeCheck className="h-4.5 w-4.5 text-accent" /> Worcester &amp; Ideal Accredited
              </span>
            </div>
          </div>

          {/* ── Right: image collage ── */}
          <div className="relative pb-14 lg:pb-0 lg:py-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main image — engineer servicing a boiler */}
              <div className="relative overflow-hidden rounded-[28px] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.6)] ring-1 ring-white/15 animate-fade-up [animation-delay:120ms]">
                <img
                  src="/images/hero-home.png"
                  alt="Glasgow Boiler Company engineer servicing a new boiler installation"
                  className="aspect-[4/3] w-full object-cover lg:aspect-[4/3.1]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/60 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 rounded-full bg-white/92 px-4 py-2 text-[12.5px] font-bold text-brand-ink shadow-lg backdrop-blur">
                  ★ 4.9/5 · Trustpilot &amp; Google
                </div>
              </div>

              {/* Floating card: real engineer photo */}
              <div className="absolute -bottom-7 -left-3 w-[164px] animate-float rounded-2xl bg-white p-3 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.5)] ring-1 ring-black/5 sm:-left-6 lg:-left-8">
                <img
                  src="/images/engineer-real.jpg"
                  alt="One of our local Gas Safe engineers"
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <div className="px-1 pb-1 pt-2.5">
                  <div className="text-[13px] font-extrabold leading-tight text-brand-ink">
                    Local Gas Safe engineers
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-brand-ink/55">
                    Not salesmen — ever.
                  </div>
                </div>
              </div>

              {/* Floating card: guarantee — orange per reference */}
              <div className="absolute -right-1 top-6 animate-float rounded-2xl bg-accent px-4 py-3 text-white shadow-[0_20px_40px_-12px_rgba(252,96,0,0.7)] [animation-delay:1.2s] sm:right-2 lg:right-0">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-7 w-7 text-white/90" strokeWidth={2} />
                  <div className="leading-tight">
                    <div className="font-display text-xl font-bold">10–12 yr</div>
                    <div className="text-[11px] font-semibold text-white/80">guarantees available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
