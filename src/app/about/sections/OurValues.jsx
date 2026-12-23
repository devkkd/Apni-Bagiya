import { CheckCircle2, HeartHandshake, Leaf, Package } from 'lucide-react';

const VALUES = [
  {
    icon: CheckCircle2,
    num: '01',
    title: 'Honesty in every pack',
    body: 'What you see is exactly what you get — no fillers, no synthetic additives, no dust disguised as compost. Just matured, living vermicompost.',
  },
  {
    icon: HeartHandshake,
    num: '02',
    title: 'Accessibility first',
    body: 'Good soil nutrition should never feel like a luxury. We keep pricing fair and pack sizes sensible for one pot or a full terrace garden.',
  },
  {
    icon: Leaf,
    num: '03',
    title: 'Nature before chemicals',
    body: 'We feed soil biology instead of forcing roots with harsh salts. Healthy earth builds stronger plants, deeper colour, and steadier yields.',
  },
  {
    icon: Package,
    num: '04',
    title: 'Simple and reliable',
    body: 'No intimidating formulas or complicated routines. Sprinkle, water, and enjoy calm, dependable growth across every season.',
  },
];

export default function OurValues() {
  return (
    <section className="border-y border-line bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[540px]">
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              What We Stand For
            </p>
            <h2
              className="mt-4 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)' }}
            >
              Values we don&apos;t
              <br />
              <em className="font-normal italic text-forest">compromise on.</em>
            </h2>
          </div>

          <p className="max-w-[40ch] text-[0.94rem] leading-7 text-mute">
            These aren&apos;t marketing lines. They guide every decision we make when
            sourcing, screening, packing, and pricing our compost.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {VALUES.map(({ icon: Icon, num, title, body }) => (
            <div
              key={num}
              className="rounded-2xl border border-line bg-white p-8 lg:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream text-forest">
                  <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="font-display text-[1.45rem] italic text-gold/80">
                  {num}
                </span>
              </div>

              <h3 className="mt-6 font-display text-[1.45rem] font-medium leading-snug text-ink">
                {title}
              </h3>
              <p className="mt-3 text-[0.92rem] leading-[1.78] text-mute">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
