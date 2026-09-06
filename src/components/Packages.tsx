import { Check, ArrowRight, Flame } from 'lucide-react';

const packages = [
  {
    tag: 'Essential',
    name: 'Ideal Logic+ Combi 2',
    image: '/images/boiler-logic-plus.png',
    price: '£2,250',
    note: 'installed from',
    features: [
      'Ideal’s award-winning combi',
      '10 Year Manufacturer Warranty',
      'High Efficiency',
      'Free Removal of Old Boiler',
      'Good Housekeeping Recommended',
    ],
    featured: false,
  },
  {
    tag: 'Most Popular',
    name: 'Worcester Greenstar 4000',
    image: '/images/boiler-worcester-4000.png',
    price: '£2,550',
    note: 'installed from',
    features: [
      'WHICH? Best Buy Boiler',
      '10 Year Guarantee',
      'Worcester System Filter Included',
      'Free Removal of Old Boiler',
      '0% Finance Available Over 2 Years',
    ],
    featured: true,
  },
  {
    tag: 'Premium',
    name: 'Worcester Greenstar 8000',
    image: '/images/boiler-worcester-4000.png',
    price: '£2,950',
    note: 'installed from',
    features: [
      'Worcester’s flagship style model',
      'Up to 12 Year Warranty',
      'Premium Performance',
      'Advanced Features & Controls',
      '0% Finance Available Over 2 Years',
    ],
    featured: false,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="bg-brand-fog py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-accent">
            Boiler packages
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl lg:text-[42px]">
            Transparent Boiler Packages
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[16px] font-medium text-brand-ink/60">
            Clear pricing. No surprises.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
          {packages.map((pkg) => (
            <div
              key={pkg.tag}
              className={`relative flex flex-col rounded-[26px] p-7 transition-all duration-300 sm:p-8 ${
                pkg.featured
                  ? 'z-10 bg-brand-ink text-white shadow-[0_36px_72px_-28px_rgba(0,36,72,0.65)] lg:-my-4 lg:py-12'
                  : 'border border-brand-ink/8 bg-white text-brand-ink hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(0,36,72,0.3)]'
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-wider text-white shadow-lg">
                  <Flame className="h-3.5 w-3.5" /> Most Popular
                </div>
              )}

              <div
                className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.14em] ${
                  pkg.featured ? 'bg-white/10 text-accent' : 'bg-brand-mist text-brand'
                }`}
              >
                {pkg.tag}
              </div>

              {/* Real boiler product image */}
              <div className="relative mx-auto mt-5 flex h-40 w-full items-center justify-center">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className={`max-h-40 w-auto object-contain transition-transform duration-500 ${
                    pkg.featured ? 'drop-shadow-[0_18px_24px_rgba(255,255,255,0.15)]' : ''
                  }`}
                />
              </div>

              <h3
                className={`mt-3 text-center font-display text-[21px] font-semibold leading-snug ${
                  pkg.featured ? 'text-white' : 'text-brand-ink'
                }`}
              >
                {pkg.name}
              </h3>

              <div className="mt-4 text-center">
                <span
                  className={`text-[12px] font-bold uppercase tracking-wider ${
                    pkg.featured ? 'text-white/50' : 'text-brand-ink/45'
                  }`}
                >
                  {pkg.note}
                </span>
                <div
                  className={`font-display text-[40px] font-bold leading-none ${
                    pkg.featured ? 'text-accent' : 'text-brand-ink'
                  }`}
                >
                  {pkg.price}
                </div>
                <div
                  className={`mt-1 text-[12.5px] font-medium ${
                    pkg.featured ? 'text-white/50' : 'text-brand-ink/45'
                  }`}
                >
                  Fixed price, fully installed
                </div>
              </div>

              <div
                className={`my-6 h-px ${pkg.featured ? 'bg-white/12' : 'bg-brand-ink/8'}`}
              />

              <ul className="flex flex-1 flex-col gap-2.5">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14px] leading-snug">
                    <span
                      className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                        pkg.featured ? 'bg-accent text-white' : 'bg-brand-mist text-brand'
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className={pkg.featured ? 'text-white/80' : 'text-brand-ink/70'}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#quote"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-bold transition-all hover:-translate-y-0.5 ${
                  pkg.featured
                    ? 'bg-accent text-white shadow-[0_14px_28px_-8px_rgba(252,96,0,0.6)] hover:bg-accent-dark'
                    : 'bg-brand text-white shadow-[0_12px_24px_-10px_rgba(14,77,132,0.55)] hover:bg-brand-ink'
                }`}
              >
                Get This Quote
                <ArrowRight className="h-4.5 w-4.5" />
              </a>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-[13px] leading-relaxed text-brand-ink/45">
          Prices shown are typical “installed from” figures for a like-for-like combi swap. Your exact
          fixed price is confirmed by a Gas Safe engineer after your free survey. As Diamond
          installers we can also offer a price match promise.
        </p>
      </div>
    </section>
  );
}
