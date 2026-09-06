import { useState } from 'react';
import { Plus, Phone } from 'lucide-react';

const faqs = [
  {
    q: 'How much does a new boiler cost in Glasgow?',
    a: 'Most like-for-like combi swaps we install in Glasgow fall between £2,250 and £2,950 fully installed, depending on the boiler and any extras like a system filter or smart controls. Your online quote gives you an instant estimate, and a Gas Safe engineer confirms your exact fixed price after a free survey.',
  },
  {
    q: 'How long does a boiler installation take?',
    a: 'Most combi swaps are completed in a single day. More involved jobs — converting from a system or tank setup — typically take two days. We protect your floors, lay dust sheets and tidy up before we leave.',
  },
  {
    q: 'Do you offer 0% finance?',
    a: 'Yes. Selected packages are available on 0% APR finance over 2 years, subject to status, with no deposit options. You can add finance to your quote online in a couple of clicks.',
  },
  {
    q: 'Are your engineers Gas Safe registered?',
    a: 'Every engineer who enters your home is Gas Safe registered, fully qualified and DBS-checked. You can ask to see our registration card — we are proud to show it.',
  },
  {
    q: 'Do you cover areas outside Glasgow?',
    a: 'We cover Glasgow, Lanarkshire and surrounding areas including East Kilbride, Hamilton, Motherwell, Paisley, Cumbernauld, Coatbridge, Airdrie, Clydebank, Dumbarton and the West End. Send us your postcode and we will confirm instantly.',
  },
  {
    q: 'What guarantees do I get with a new boiler?',
    a: 'As Diamond accredited installers for both Worcester Bosch and Ideal, we can offer 10 year guarantees as standard on most packages — and up to 12 years on premium models — covering parts and labour.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          {/* Left: heading + help card */}
          <div>
            <div className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-accent">
              FAQ
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl lg:text-[42px]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-brand-ink/60">
              Everything homeowners usually ask before booking a new boiler. Something else on your
              mind? We are a phone call away.
            </p>

            <div className="mt-8 rounded-2xl bg-brand-deep p-6 text-white shadow-[0_20px_40px_-20px_rgba(3,51,95,0.55)]">
              <div className="text-[13px] font-bold uppercase tracking-wider text-brand">
                Still have questions?
              </div>
              <div className="mt-2 font-display text-xl font-semibold">
                Talk to a real Glasgow engineer
              </div>
              <a
                href="tel:01412809606"
                className="mt-4 inline-flex items-center gap-2.5 text-[20px] font-extrabold tracking-tight"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand">
                  <Phone className="h-4.5 w-4.5" strokeWidth={2.2} />
                </span>
                0141 280 9606
              </a>
              <p className="mt-3 text-[12.5px] text-white/55">
                Mon–Sat · Local team in Woodside Place, Glasgow
              </p>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="flex flex-col gap-3">
            {faqs.map((item, i) => {
              const open = openIndex === i;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    open
                      ? 'border-brand/30 bg-brand-fog shadow-[0_20px_40px_-24px_rgba(0,36,72,0.3)]'
                      : 'border-brand-ink/8 bg-white hover:bg-brand-fog/50'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="text-[16px] font-bold text-brand-ink">{item.q}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
                        open ? 'rotate-45 bg-brand text-white' : 'bg-brand-mist text-brand'
                      }`}
                    >
                      <Plus className="h-4.5 w-4.5" strokeWidth={2.5} />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-[14.5px] leading-relaxed text-brand-ink/65">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
