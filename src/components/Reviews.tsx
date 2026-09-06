import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    text: 'Had the guys at the Glasgow Boiler Company do a conversion from a water tank boiler to a new combi! The guys talked me through it every step so I knew exactly what was happening, job took 2 days to fully complete, they tidied up after themselves and left an excellent job! Delighted I picked them and will be recommending them to anyone needing a boiler in the future!',
    name: 'Stuart',
    location: 'Review via Trustpilot',
  },
  {
    text: 'I got a new boiler fitted by The Glasgow Boiler Company — engineer came out and quoted, and two days later I had my new boiler. Thanks again guys. Very professional from word go!',
    name: 'Ashley',
    location: 'Review via Trustpilot',
  },
  {
    text: 'Excellent service from start to finish. The engineers were clean, professional and finished everything in one day.',
    name: 'Sarah',
    location: 'Motherwell',
  },
  {
    text: 'Fixed price quoted online, no messing about, and the installation was spotless. Would recommend to anyone in Glasgow.',
    name: 'James',
    location: 'East Kilbride',
  },
  {
    text: 'From the quick quote to the final safety check, everything was easy. Warm house, tidy work, fair price.',
    name: 'Nadia',
    location: 'Clydebank',
  },
  {
    text: 'Brilliant from first phone call. The engineer walked me through everything and the price never changed.',
    name: 'Callum',
    location: 'Airdrie',
  },
];

function Stars({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <span className="flex text-accent">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`${className} fill-current`} />
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative bg-brand-ink py-16 text-white lg:py-24 grain">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-accent">
            Reviews
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-[42px]">
            What Local Customers Say
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <Stars className="h-5 w-5" />
            <span className="text-[15px] font-bold text-white/85">
              4.9/5 from 2,200+ verified reviews
            </span>
          </div>
        </div>

        {/* Review cards — light on navy */}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="break-inside-avoid rounded-2xl bg-white p-6 shadow-[0_18px_36px_-20px_rgba(0,0,0,0.5)]"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <Quote className="h-5 w-5 text-brand/25" />
              </div>
              <blockquote className="mt-3.5 text-[14.5px] leading-relaxed text-brand-ink/75">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-mist font-display text-[14px] font-bold text-brand">
                  {r.name[0]}
                </span>
                <span className="leading-tight">
                  <span className="block text-[14px] font-bold text-brand-ink">{r.name}</span>
                  <span className="block text-[12px] font-semibold text-brand-ink/45">
                    {r.location}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Score bars — light on navy */}
        <div className="mx-auto mt-10 max-w-xl rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
          <div className="flex items-center justify-between text-[13px] font-bold text-white/70">
            <span>Rating breakdown</span>
            <span>Trustpilot &amp; Google</span>
          </div>
          <div className="mt-4 space-y-2.5">
            {[
              ['5★', 94],
              ['4★', 4],
              ['3★', 1],
              ['2★', 0.5],
              ['1★', 0.5],
            ].map(([label, pct]) => (
              <div key={label as string} className="flex items-center gap-3 text-[12.5px] font-bold text-white/70">
                <span className="w-6">{label}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                </div>
                <span className="w-9 text-right">{pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
