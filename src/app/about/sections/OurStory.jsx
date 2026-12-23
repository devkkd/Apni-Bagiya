import Image from 'next/image';

const STATS = [
  { number: '500+', label: 'Gardeners Served' },
  { number: '5', label: 'Pack Sizes' },
  { number: '100%', label: 'Natural & Pure' },
  { number: '0%', label: 'Synthetic Input' },
];

const TIMELINE = [
  {
    step: '01',
    phase: 'The Idea',
    title: 'A simple question',
    body: 'Why is it so hard to find clean, honest, properly matured vermicompost for everyday home gardens? That question started Apni Bagiya.',
  },
  {
    step: '02',
    phase: 'The Sourcing',
    title: 'Finding production units that care',
    body: 'We spent time partnering with dedicated vermicompost units focused on real maturation timelines and organic waste — not rushed bulk fillers.',
  },
  {
    step: '03',
    phase: 'The First Batch',
    title: 'Clean packs for real homes',
    body: 'We sieved and packed our first batches into neat 2 kg, 5 kg, and 10 kg pouches so balcony growers never had to haul messy loose sacks.',
  },
  {
    step: '04',
    phase: 'Today',
    title: 'Serving homes & farms across India',
    body: 'From city balconies to commercial nurseries and orchards, we keep the same promise — dark, crumbly, living vermicompost in every bag.',
  },
];

export default function OurStory() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-[1260px] px-5">
        {/* Top split */}
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
          <div>
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              How We Started
            </p>

            <h2
              className="mt-5 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
            >
              A brand rooted in
              <br />
              <em className="font-normal italic text-forest">one honest belief.</em>
            </h2>

            <p className="mt-6 max-w-[54ch] text-[0.98rem] leading-[1.82] text-mute">
              Apni Bagiya began with a clear goal: make dependable, natural gardening
              products genuinely accessible — not just to agricultural stores or large
              growers, but to every home with two terracotta pots on a window ledge.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-[2rem] font-medium leading-none text-forest-deep">
                    {s.number}
                  </p>
                  <p className="mt-2 text-[0.75rem] font-medium uppercase tracking-[0.12em] text-mute">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-linen">
            <Image
              src="/image/balcony-garden.jpg"
              alt="Sunlit Indian balcony filled with clay pots of tomatoes and fresh herbs"
              fill
              sizes="(min-width:1024px) 540px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Hairline 4-step journey timeline */}
        <div className="mt-24 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {TIMELINE.map((item) => (
            <div key={item.step}>
              <div className="flex items-center justify-between">
                <span className="font-display text-[2.2rem] font-normal italic leading-none text-gold">
                  {item.step}
                </span>
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-leaf">
                  {item.phase}
                </span>
              </div>
              <h3 className="mt-5 font-display text-[1.35rem] font-medium leading-snug text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[0.9rem] leading-[1.72] text-mute">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
