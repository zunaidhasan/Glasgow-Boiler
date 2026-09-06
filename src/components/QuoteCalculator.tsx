import { ArrowRight, Check, Calculator, Ruler, CalendarCheck, FileCheck2 } from 'lucide-react';
import { useState } from 'react';

const calcSteps = [
  { icon: Calculator, label: 'Your boiler' },
  { icon: Ruler, label: 'Your home' },
  { icon: CalendarCheck, label: 'Your location' },
  { icon: FileCheck2, label: 'Your price' },
];

export default function QuoteCalculator() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section id="quote" className="relative overflow-hidden bg-white py-16 lg:py-24">
      {/* Soft cool wash bleeding from the left edge */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-brand-mist blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-accent">
            Instant quote calculator
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl lg:text-[42px]">
            Get Your Free Instant Boiler Quote
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-brand-ink/60">
            Answer a few simple questions and see your estimated price in seconds. No obligation and
            no pushy sales calls.
          </p>
        </div>

        {/* Calculator card: steps left + orange price panel right (desktop) */}
        <div className="relative mx-auto mt-12 max-w-4xl">
          <div className="overflow-hidden rounded-[28px] border border-brand-ink/8 bg-white shadow-[0_32px_64px_-24px_rgba(0,36,72,0.3)] lg:grid lg:grid-cols-[1.5fr_1fr]">
            {/* Left: the tool */}
            <div>
              {/* Card header */}
              <div className="flex items-center justify-between bg-brand-deep px-6 py-4 text-white sm:px-8">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                </div>
                <div className="text-[12.5px] font-bold tracking-wide text-white/80">
                  60-second quote tool
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {/* Step indicators */}
                <div className="flex items-center">
                  {calcSteps.map((step, i) => {
                    const Icon = step.icon;
                    const done = i < activeStep;
                    const current = i === activeStep;
                    return (
                      <div key={step.label} className="flex flex-1 items-center last:flex-none">
                        <button
                          onClick={() => setActiveStep(i)}
                          className="group flex min-h-[56px] min-w-[56px] flex-col items-center gap-2"
                          aria-label={step.label}
                        >
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all sm:h-14 sm:w-14 ${
                              done
                                ? 'border-brand bg-brand text-white'
                                : current
                                  ? 'border-brand bg-white text-brand shadow-[0_0_0_5px_rgba(14,77,132,0.15)]'
                                  : 'border-brand-ink/10 bg-white text-brand-ink/35'
                            }`}
                          >
                            {done ? <Check className="h-5 w-5" strokeWidth={3} /> : <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />}
                          </span>
                          <span
                            className={`hidden text-[12px] font-bold sm:block ${
                              done || current ? 'text-brand-ink' : 'text-brand-ink/40'
                            }`}
                          >
                            {step.label}
                          </span>
                        </button>
                        {i < calcSteps.length - 1 && (
                          <div className="mx-2 mb-6 h-0.5 flex-1 overflow-hidden rounded-full bg-brand-ink/8 sm:mb-0">
                            <div
                              className="h-full rounded-full bg-brand transition-all duration-500"
                              style={{ width: done ? '100%' : '0%' }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Demo question panel */}
                <div className="mt-8 rounded-2xl bg-brand-fog p-6">
                  <div className="text-[13px] font-bold uppercase tracking-wider text-brand">
                    Step {activeStep + 1} of 4
                  </div>
                  <div className="mt-2 text-[19px] font-bold text-brand-ink">
                    {[
                      'What type of boiler do you need?',
                      'How many bedrooms is your home?',
                      'Where is your property located?',
                      'Your estimated price is ready!',
                    ][activeStep]}
                  </div>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                    {[
                      [
                        ['Combi boiler', 'Most popular in Glasgow'],
                        ['System boiler', 'With a cylinder'],
                        ['Not sure', "We'll help you decide"],
                      ],
                      [
                        ['1–2 bedrooms', 'Flat or small home'],
                        ['3–4 bedrooms', 'Most common'],
                        ['5+ bedrooms', 'Larger home'],
                      ],
                      [
                        ['Glasgow city', 'G & G1–G75 postcodes'],
                        ['Lanarkshire', 'ML & nearby'],
                        ['Elsewhere', 'Paisley, Dumbarton…'],
                      ],
                      [['£2,250 – £2,950', 'Typical installed range']][0],
                    ][activeStep].map(([opt, sub]) => (
                      <button
                        key={opt}
                        onClick={() => activeStep < 3 && setActiveStep(activeStep + 1)}
                        className={`rounded-xl border-2 bg-white px-4 py-4 text-left transition-all hover:-translate-y-0.5 hover:border-brand ${
                          activeStep === 3
                            ? 'border-brand/40 cursor-default'
                            : 'border-brand-ink/8 hover:shadow-md'
                        }`}
                      >
                        <div className="text-[15px] font-bold text-brand-ink">
                          {activeStep === 3 ? (
                            <span className="text-accent">from {opt}</span>
                          ) : (
                            opt
                          )}
                        </div>
                        <div className="mt-0.5 text-[12px] font-medium text-brand-ink/50">{sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile CTA (orange panel handles it on desktop) */}
                <div className="mt-7 flex flex-col items-center gap-3 lg:hidden">
                  <a
                    href="#quote"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-accent px-8 py-5 text-[19px] font-extrabold tracking-tight text-white shadow-[0_20px_40px_-12px_rgba(252,96,0,0.65)] transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
                  >
                    See My Price
                    <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: orange gradient price panel (desktop) */}
            <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-accent via-[#fe8a45] to-[#fe9a62] p-8 text-white lg:flex">
              {/* Soft highlight */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/20 blur-2xl" />

              <div className="relative">
                <div className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-white/85">
                  Your estimated price
                </div>
                <div className="mt-4 font-display text-[44px] font-bold leading-none">
                  £2,250<span className="text-[22px] font-semibold text-white/80">–£2,950</span>
                </div>
                <div className="mt-2 text-[13.5px] font-semibold text-white/85">
                  Typical installed range · fixed after free survey
                </div>

                <ul className="mt-6 space-y-2.5">
                  {['Fixed price — no surprises', '10–12 year guarantees', '0% finance available', 'Free survey included'].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[14px] font-semibold">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <div className="relative mt-8">
                <a
                  href="#quote"
                  className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-white px-8 py-5 text-[19px] font-extrabold tracking-tight text-accent shadow-[0_20px_40px_-12px_rgba(0,36,72,0.45)] transition-all hover:-translate-y-0.5"
                >
                  See My Price
                  <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                </a>
                <p className="mt-3.5 flex items-center justify-center gap-2 text-[12.5px] font-bold text-white/90">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>
                  Average response time: under 2 hours
                </p>
              </div>
            </div>
          </div>

          {/* Desktop urgency + small print ribbon */}
          <div className="mt-6 hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-semibold text-brand-ink/55 lg:flex">
            <span>✓ Price match promise</span>
            <span>✓ 2 years 0% finance</span>
            <span>✓ Free survey included</span>
            <span>·</span>
            <span>Quotes provided in minutes, not days</span>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-semibold text-brand-ink/55 lg:hidden">
            <span>✓ Price match promise</span>
            <span>✓ 2 years 0% finance</span>
            <span>✓ Free survey included</span>
          </div>
        </div>
      </div>
    </section>
  );
}
