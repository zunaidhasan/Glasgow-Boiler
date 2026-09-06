import { ShieldCheck, BadgePercent, HeartHandshake } from 'lucide-react';

export default function TrustBar() {
  return (
    <section className="relative z-10 border-y border-brand-ink/8 bg-brand-fog py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[13px] font-bold uppercase tracking-[0.18em] text-brand-ink/55">
          Trusted by hundreds of homeowners across Glasgow &amp; Lanarkshire
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {/* Consistent white chips: fixed height, object-contain, padded — logos stay sharp and unstretched */}
          <span className="flex h-14 items-center rounded-xl border border-brand-ink/8 bg-white px-3.5 shadow-sm">
            <img
              src="/images/trustpilot-stars.png"
              alt="Trustpilot 4.9 out of 5"
              className="h-8 w-auto object-contain"
            />
          </span>

          <span className="flex h-14 items-center rounded-xl border border-brand-ink/8 bg-white px-3.5 shadow-sm">
            <img
              src="/images/trusted-trader.png"
              alt="Which? Trusted Trader"
              className="h-10 w-auto object-contain"
            />
          </span>

          <span className="flex h-14 items-center rounded-xl border border-brand-ink/8 bg-white px-3.5 shadow-sm">
            <img
              src="/images/worcester-badge.png"
              alt="Worcester Bosch accredited installer"
              className="h-11 w-auto object-contain"
            />
          </span>

          <span className="flex h-14 items-center rounded-xl border border-brand-ink/8 bg-white px-3.5 shadow-sm">
            <img
              src="/images/ideal-badge.png"
              alt="Ideal Heating accredited installer"
              className="h-10 w-auto object-contain"
            />
          </span>

          <span className="flex h-14 items-center gap-2 rounded-xl border border-brand-ink/8 bg-white px-4 text-[13.5px] font-bold text-brand-ink shadow-sm">
            <ShieldCheck className="h-5 w-5 text-brand" />
            Gas Safe Registered
          </span>
          <span className="flex h-14 items-center gap-2 rounded-xl border border-brand-ink/8 bg-white px-4 text-[13.5px] font-bold text-brand-ink shadow-sm">
            <BadgePercent className="h-5 w-5 text-brand" />
            0% Finance Available
          </span>
          <span className="hidden h-14 items-center gap-2 rounded-xl border border-brand-ink/8 bg-white px-4 text-[13.5px] font-bold text-brand-ink shadow-sm xl:flex">
            <HeartHandshake className="h-5 w-5 text-brand" />
            Price Match Promise
          </span>
        </div>
      </div>
    </section>
  );
}
