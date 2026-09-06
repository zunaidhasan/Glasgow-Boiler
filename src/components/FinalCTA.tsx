import { ArrowRight, Phone } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-accent py-16 lg:py-20">
      {/* Subtle darker orange glow for depth */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brand-ink/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="animate-fade-up">
            <h2 className="font-display text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">
              Ready for a New Boiler?
            </h2>
            <p className="mt-4 max-w-md text-[17px] font-medium leading-relaxed text-white/85">
              Get your free, no-obligation quote online in minutes. Fixed price, no salesmen, no
              hidden costs.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#quote"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-extrabold text-accent shadow-[0_18px_36px_-12px_rgba(0,36,72,0.4)] transition-all hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-12px_rgba(0,36,72,0.5)]"
              >
                Get My Instant Quote
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:01412809606"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-ink px-7 py-4 text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-deep"
              >
                <Phone className="h-4.5 w-4.5" strokeWidth={2.2} />
                Call 0141 280 9606
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-bold text-white/80">
              <span>★★★★★ 4.9/5 · 2,200+ reviews</span>
              <span>Gas Safe Registered</span>
              <span>Worcester &amp; Ideal Diamond Installer</span>
            </div>
          </div>

          {/* Boiler image floating on orange */}
          <div className="relative hidden justify-self-center lg:block">
            <div className="absolute inset-0 -m-6 rounded-full bg-white/20 blur-3xl" />
            <img
              src="/images/boiler-worcester-4000.png"
              alt="Worcester Greenstar boiler installed by The Glasgow Boiler Company"
              className="relative w-64 animate-float drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
