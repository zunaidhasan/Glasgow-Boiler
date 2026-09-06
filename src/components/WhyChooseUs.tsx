import { HeartHandshake, PiggyBank, Wrench, ShieldCheck, MonitorSmartphone, Timer } from 'lucide-react';

const benefits = [
  {
    icon: HeartHandshake,
    title: 'Fixed Price Guarantee',
    text: "Know exactly what you'll pay. No hidden extras.",
  },
  {
    icon: ShieldCheck,
    title: '10–12 Year Guarantees',
    text: 'Long manufacturer warranties for complete peace of mind.',
  },
  {
    icon: PiggyBank,
    title: '0% Finance Options',
    text: 'Spread the cost with flexible payment plans.',
  },
  {
    icon: Wrench,
    title: 'Local Gas Safe Engineers',
    text: 'Fully qualified, DBS-checked engineers you can trust.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Online Quote — No Salesmen',
    text: 'Get your price instantly without pressure or home visits.',
  },
  {
    icon: Timer,
    title: 'Fast Installation',
    text: 'Quick turnaround once you accept your quote.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial header row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-accent">
              Why choose us
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl lg:text-[42px]">
              Why Homeowners Across Glasgow Choose Us
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-brand-ink/60 lg:pb-2 lg:text-right">
            The leading installer of gas combi boilers in Glasgow — and Scotland. Recommended by the
            people who matter most: our customers.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="group relative overflow-hidden rounded-2xl border border-brand-ink/8 bg-brand-fog p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-[0_24px_48px_-20px_rgba(0,36,72,0.28)]"
              >
                {/* Corner tick accent */}
                <span className="absolute -right-5 -top-5 h-16 w-16 rotate-45 bg-brand/8 transition-colors group-hover:bg-brand/15" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white shadow-[0_10px_20px_-8px_rgba(14,77,132,0.6)]">
                  <Icon className="h-5.5 w-5.5" strokeWidth={2} />
                </span>
                <h3 className="relative mt-5 text-[17.5px] font-bold text-brand-ink">{b.title}</h3>
                <p className="relative mt-2 text-[14.5px] leading-relaxed text-brand-ink/60">
                  {b.text}
                </p>
                {/* Ghost numeral for editorial rhythm */}
                <span className="pointer-events-none absolute -bottom-3 right-4 font-display text-[64px] font-semibold leading-none text-brand-ink/5">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
