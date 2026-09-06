import { MapPin, Clock } from 'lucide-react';

const installs = [
  {
    image: '/images/installation-1.jpg',
    location: 'East Kilbride',
    boiler: 'Worcester Greenstar 4000',
    result: 'Completed in one day',
    quote: '“Booked Monday, warm by Tuesday.”',
  },
  {
    image: '/images/installation-2.jpg',
    location: 'Hamilton',
    boiler: 'Ideal Logic+ Combi 2',
    result: 'Completed in one day',
    quote: '“Spotless work, fair price.”',
  },
  {
    image: '/images/installation-3.jpg',
    location: 'Paisley',
    boiler: 'Worcester Greenstar 8000',
    result: 'Completed in two days',
    quote: '“Heats the house so much faster.”',
  },
];

export default function Installations() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <div className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-accent">
              Real installations
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl lg:text-[42px]">
              Recent Installations Across Glasgow &amp; Lanarkshire
            </h2>
          </div>
          <a
            href="#quote"
            className="hidden shrink-0 items-center gap-1.5 text-[14.5px] font-bold text-brand-deep underline decoration-brand/40 underline-offset-4 transition hover:text-brand md:inline-flex"
          >
            Get a quote like these →
          </a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {installs.map((job, i) => (
            <article
              key={job.location}
              className={`group relative overflow-hidden rounded-3xl bg-brand-fog shadow-[0_20px_44px_-20px_rgba(0,36,72,0.25)] ring-1 ring-brand-ink/8 ${
                i === 1 ? 'md:translate-y-6' : ''
              }`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={job.image}
                  alt={`New ${job.boiler} installed in ${job.location}`}
                  className="aspect-[4/3.4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Result chip on photo */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-1.5 text-[12px] font-bold text-brand-ink shadow-md backdrop-blur">
                  <Clock className="h-3.5 w-3.5 text-brand" />
                  {job.result}
                </div>
              </div>

              <div className="p-5">
                {/* Prominent location line */}
                <div className="flex items-center gap-1.5 text-[17px] font-extrabold text-brand-ink">
                  <MapPin className="h-4.5 w-4.5 shrink-0 text-accent" />
                  {job.location}
                </div>
                <div className="mt-1 text-[13px] font-bold uppercase tracking-wide text-brand">
                  {job.boiler}
                </div>
                <p className="mt-2.5 text-[14.5px] font-medium leading-snug text-brand-ink/65">
                  {job.quote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
