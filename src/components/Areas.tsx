import { MapPin, ArrowUpRight } from 'lucide-react';

const areas = [
  'East Kilbride',
  'Hamilton',
  'Motherwell',
  'Paisley',
  'Cumbernauld',
  'Coatbridge',
  'Airdrie',
  'Clydebank',
  'Dumbarton',
  'West End',
];

export default function Areas() {
  return (
    <section id="areas" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Copy + area pills */}
          <div>
            <div className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-accent">
              Areas we cover
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl lg:text-[42px]">
              Proudly Serving Glasgow &amp; Surrounding Areas
            </h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-brand-ink/60">
              We provide boiler installation, repair and servicing across Glasgow, Lanarkshire and
              nearby areas, including:
            </p>

            <div className="mt-7 flex max-w-lg flex-wrap gap-2.5">
              {areas.map((area) => (
                <a
                  key={area}
                  href="#quote"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-brand-ink/10 bg-white px-4 py-2 text-[13.5px] font-bold text-brand-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-brand transition group-hover:text-white" />
                  {area}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-70" />
                </a>
              ))}
              <span className="inline-flex items-center rounded-full border border-dashed border-brand-ink/15 px-4 py-2 text-[13.5px] font-semibold text-brand-ink/45">
                …and more
              </span>
            </div>

            <div className="mt-8 rounded-2xl border-l-4 border-brand bg-white p-5 text-[14px] leading-relaxed text-brand-ink/70 shadow-sm">
              <strong className="font-bold text-brand-ink">Not sure if we cover you?</strong> Most of
              our installs happen within 20 miles of Glasgow city centre — send us your postcode with
              your online quote and we'll confirm in seconds.
            </div>
          </div>

          {/* Custom map panel */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[32px] bg-brand-ink p-6 shadow-[0_28px_56px_-28px_rgba(0,36,72,0.45)] sm:p-8">
              <svg viewBox="0 0 480 420" className="w-full" role="img" aria-label="Map of Glasgow and surrounding towns we cover">
                {/* Landmass — simplified Clyde/central Scotland silhouette */}
                <path
                  d="M36 118 C60 74 118 58 168 70 C206 79 224 62 258 58 C300 53 342 66 366 92 C394 122 420 130 442 158 C462 184 452 224 428 248 C400 276 402 316 372 340 C338 368 296 356 260 372 C222 388 176 382 142 362 C104 340 60 330 42 292 C24 254 14 160 36 118 Z"
                  fill="#0a3a66"
                />
                {/* River Clyde */}
                <path
                  d="M20 220 C90 208 140 232 196 240 C258 249 310 232 372 254 C410 267 442 260 470 246"
                  stroke="#155a94"
                  strokeWidth="14"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.85"
                />
                {/* City heart */}
                <circle cx="200" cy="240" r="34" fill="#fc6000" opacity="0.22" />
                <circle cx="200" cy="240" r="16" fill="#fc6000" />

                {/* Points */}
                {[
                  { x: 200, y: 240, label: 'Glasgow', big: true },
                  { x: 292, y: 300, label: 'East Kilbride' },
                  { x: 282, y: 352, label: 'Hamilton' },
                  { x: 286, y: 262, label: 'Motherwell' },
                  { x: 108, y: 258, label: 'Paisley' },
                  { x: 214, y: 118, label: 'Cumbernauld' },
                  { x: 292, y: 218, label: 'Coatbridge' },
                  { x: 322, y: 206, label: 'Airdrie' },
                  { x: 92, y: 214, label: 'Clydebank' },
                  { x: 52, y: 176, label: 'Dumbarton' },
                  { x: 172, y: 252, label: 'West End' },
                ].map((p) => (
                  <g key={p.label}>
                    <circle cx={p.x} cy={p.y} r={p.big ? 5 : 4} fill={p.big ? '#fff' : '#fc6000'} />
                    <circle cx={p.x} cy={p.y} r={p.big ? 9 : 7} fill="none" stroke="#fc6000" strokeOpacity={p.big ? 0.9 : 0.5} strokeWidth="2">
                      <animate attributeName="r" values={p.big ? '7;12;7' : '5;10;5'} dur="3s" repeatCount="indefinite" />
                      <animate attributeName="stroke-opacity" values="0.8;0.1;0.8" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <text
                      x={p.x + (p.x > 240 ? -10 : 10)}
                      y={p.y - 9}
                      textAnchor={p.x > 240 ? 'end' : 'start'}
                      fontSize={p.big ? '15' : '12'}
                      fontWeight="700"
                      fill={p.big ? '#ffffff' : 'rgba(255,255,255,0.82)'}
                    >
                      {p.label}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Floating legend card */}
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-mist">
                    <MapPin className="h-4.5 w-4.5 text-brand" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[13.5px] font-extrabold text-brand-ink">
                      G, G1–G75 + ML postcodes
                    </div>
                    <div className="text-[11.5px] font-semibold text-brand-ink/50">
                      Same-week installs available
                    </div>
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
