import { CreditCard, BadgePercent, Check } from 'lucide-react';

export default function Finance() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-brand-ink/8 bg-brand-fog">
          {/* Glow accents */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-brand/15 blur-3xl" />

          <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:p-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-accent ring-1 ring-accent/20">
                <BadgePercent className="h-4 w-4" /> Subject to status
              </div>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl">
                Flexible Finance Options Available
              </h2>
              <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-brand-ink/60">
                Spread the cost of your new boiler with 0% finance over 2 years — arranged directly
                with your quote. No deposit required on selected packages.
              </p>

              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[14px] font-semibold text-brand-ink/75">
                <span className="flex items-center gap-2">
                  <Check className="h-4.5 w-4.5 text-accent" /> 0% APR over 2 years
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4.5 w-4.5 text-accent" /> Price match promise
                </span>
                <span className="flex items-center gap-2">
                  <Check className="h-4.5 w-4.5 text-accent" /> No deposit options
                </span>
              </div>
            </div>

            {/* Example payment card */}
            <div className="relative">
              <div className="rounded-3xl bg-white p-7 text-brand-ink shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mist text-brand">
                    <CreditCard className="h-5.5 w-5.5" />
                  </span>
                  <span className="rounded-full bg-brand-mist px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-brand-deep">
                    Example
                  </span>
                </div>
                <div className="mt-5 text-[13px] font-bold uppercase tracking-wider text-brand-ink/45">
                  Worcester 4000 package
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-[46px] font-bold leading-none">£106</span>
                  <span className="text-[14px] font-bold text-brand-ink/50">per month</span>
                </div>
                <div className="mt-1.5 text-[13px] font-medium text-brand-ink/55">
                  £2,550 over 24 months · 0% APR · £0 deposit
                </div>
                <a
                  href="#quote"
                  className="mt-6 flex items-center justify-center rounded-full bg-accent py-3.5 text-[15px] font-bold text-white shadow-[0_14px_28px_-8px_rgba(252,96,0,0.5)] transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
                >
                  Check Finance Options
                </a>
                <p className="mt-3.5 text-center text-[11.5px] leading-relaxed text-brand-ink/40">
                  Credit provided by our finance partner. Subject to status. Terms apply. Written
                  details on request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
