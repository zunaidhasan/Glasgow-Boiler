import { Quote, CalendarCheck, Wrench, Headset } from 'lucide-react';

const steps = [
  {
    icon: Quote,
    title: 'Get Your Instant Quote',
    text: 'Complete our quick online form in minutes.',
  },
  {
    icon: CalendarCheck,
    title: 'Free Survey',
    text: 'We confirm the details (virtual or in-person).',
  },
  {
    icon: Wrench,
    title: 'We Install',
    text: 'Our Gas Safe engineers fit your new boiler.',
  },
  {
    icon: Headset,
    title: 'Aftercare Support',
    text: 'Ongoing help and optional service plans.',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-brand">
              How it works
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl lg:text-[42px]">
              Getting a New Boiler Is Simple
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-brand-ink/55">
            Four steps from quote to cosy — most installs are booked, fitted and tidied up within days.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative">
                {/* Connector (desktop) */}
                {i < steps.length - 1 && (
                  <div className="absolute left-[calc(50%+38px)] top-9 hidden h-px w-[calc(100%-76px)] border-t-2 border-dashed border-brand/25 lg:block" />
                )}
                <div className="group relative h-full rounded-2xl border border-brand-ink/8 bg-brand-fog p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-[0_24px_48px_-20px_rgba(0,36,72,0.25)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_12px_24px_-8px_rgba(14,77,132,0.5)] transition-transform group-hover:-translate-y-1">
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </span>
                    <span className="font-display text-4xl font-semibold text-brand-ink/10">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[17px] font-bold text-brand-ink">{step.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-brand-ink/55">{step.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
