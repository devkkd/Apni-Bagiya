import { Flower2, Salad, Sprout, Trees } from 'lucide-react';

const DOSAGE = [
  {
    icon: Sprout,
    plant: 'Indoor & Balcony Pots',
    amount: '2–3 handfuls',
    freq: 'Every 4–6 weeks',
    tip: 'Gently loosen the top inch of soil, spread evenly around the rim, and water lightly.',
  },
  {
    icon: Flower2,
    plant: 'Roses & Flowering Plants',
    amount: '150–200 g / pot',
    freq: 'Monthly in season',
    tip: 'Gives steadier buds, deeper foliage colour, and longer-lasting blooms without salt build-up.',
  },
  {
    icon: Salad,
    plant: 'Vegetable & Herb Beds',
    amount: '250–400 g / sq. ft.',
    freq: 'Start of each season',
    tip: 'Mix thoroughly into topsoil before sowing tomatoes, chillies, coriander, palak, or brinjal.',
  },
  {
    icon: Trees,
    plant: 'Lawns & Fruit Trees',
    amount: '2–5 kg / tree',
    freq: 'Twice a year',
    tip: 'Apply in a wide ring under the drip line before monsoon and early spring for deep root health.',
  },
];

export default function UsageGuideSection() {
  return (
    <section className="border-b border-line bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-[1260px] px-5">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[540px]">
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Practical Guide
            </p>
            <h2
              className="mt-4 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
              style={{ fontSize: 'clamp(2.1rem, 3.9vw, 3.1rem)' }}
            >
              Simple to apply,
              <br />
              <em className="font-normal italic text-forest">impossible to overdo.</em>
            </h2>
          </div>

          <p className="max-w-[38ch] text-[0.93rem] leading-7 text-mute">
            Unlike synthetic fertilizers, matured vermicompost never burns tender roots.
            Here is a quick starting guide for common Indian gardens.
          </p>
        </div>

        {/* Clean 4-column table-like editorial layout */}
        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {DOSAGE.map(({ icon: Icon, plant, amount, freq, tip }, i) => (
            <div
              key={plant}
              className={`border-b border-line py-8 sm:px-6 lg:border-b-0 ${
                i !== 0 ? 'lg:border-l' : 'lg:pl-0'
              } ${i === DOSAGE.length - 1 ? 'lg:pr-0' : ''}`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-forest">
                <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-[1.28rem] font-medium leading-snug text-ink">
                {plant}
              </h3>

              <div className="mt-4 flex items-baseline justify-between gap-2 border-y border-line/80 py-3">
                <span className="text-[0.92rem] font-semibold text-forest-deep">
                  {amount}
                </span>
                <span className="text-[0.76rem] text-mute">{freq}</span>
              </div>

              <p className="mt-4 text-[0.86rem] leading-[1.68] text-mute">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
