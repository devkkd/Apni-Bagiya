import { Check } from 'lucide-react';

const PROMISES = [
  'No synthetic fertilizers or urea mixed in',
  'Properly matured and odour-free before packing',
  'No artificial dark dye, sand, or fillers',
  'Safe for edible herbs, vegetables, and indoor plants',
  'Priced honestly for regular seasonal gardening',
  'Consistent grading for both homes and bulk nurseries',
];

export default function OurPromise() {
  return (
    <section className="bg-forest-deep py-24 text-[#f2f6f1] lg:py-32">
      <div className="mx-auto grid max-w-[1260px] items-center gap-14 px-5 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-gold-soft">
            <span className="h-px w-7 bg-gold-soft/80" aria-hidden="true" />
            Our Promise
          </p>

          <h2
            className="mt-5 font-display font-medium leading-[1.1] tracking-[-0.015em] text-[#fcfaf4]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
          >
            We keep it honest.
            <br />
            <em className="font-normal italic text-gold-soft">Always.</em>
          </h2>

          <blockquote className="mt-9 border-l-2 border-gold-soft pl-6">
            <p className="font-display text-[1.4rem] italic leading-relaxed text-[#f2f6f1] sm:text-[1.6rem]">
              &ldquo;Apni Bagiya — nurturing gardens, one honest plant at a time.&rdquo;
            </p>
            <footer className="mt-3 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
              Our founding principle
            </footer>
          </blockquote>
        </div>

        <div className="border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
          <p className="mb-6 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
            Every pack, every batch:
          </p>
          <ul className="space-y-4">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-start gap-3.5 text-[0.95rem] leading-7 text-[#dce6da]">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold-soft/50 bg-white/5 text-gold-soft">
                  <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
