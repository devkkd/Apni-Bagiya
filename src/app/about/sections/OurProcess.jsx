import Image from 'next/image';
import { PackageCheck, SearchCheck, Sprout, Sun } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: Sun,
    heading: 'Earthworms do the slow work',
    body: 'Inside shaded composting beds, earthworms and beneficial microbes transform pure cow dung and organic farm matter into nutrient-rich humus over several weeks — with zero chemicals.',
    img: '/image/Lombricoompost.webp',
    alt: 'Hands holding active earthworms and rich dark vermicompost',
  },
  {
    step: '02',
    icon: SearchCheck,
    heading: 'We inspect and mature every batch',
    body: 'Before anything gets packed, we verify texture, moisture, and maturity. Properly cured vermicompost feels soft like coffee grounds and carries a calm, rain-washed earthy scent.',
    img: '/image/img-2.png',
    alt: 'Rich matured organic compost in shaded vermicompost bed',
  },
  {
    step: '03',
    icon: PackageCheck,
    heading: 'Screened fine & packed clean',
    body: 'Every batch is sieved and sealed neatly into 2 kg, 5 kg, and 10 kg  pouches for homes.',
    img: '/image/2kg.png',
    alt: 'Clean kraft-paper vermicompost pouch beside dark soil bowl',
  },
  {
    step: '04',
    icon: Sprout,
    heading: 'Into your pots, beds & fields',
    body: 'Mix gently into potting media or spread as a light top-dressing once a month. Safe for indoor foliage, flowering balconies, herbs, vegetables, nurseries, and orchards.',
    img: '/image/nursery-scene.jpg',
    alt: 'Thriving sunlit Indian plant nursery saplings',
  },
];

export default function OurProcess() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className="mx-auto mb-20 max-w-[580px] text-center">
          <p className="inline-flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            Our Process
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
          </p>
          <h2
            className="mt-4 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)' }}
          >
            From shaded worm beds
            <br />
            <em className="font-normal italic text-forest">to your garden soil.</em>
          </h2>
        </div>

        <div className="space-y-20 lg:space-y-24">
          {STEPS.map(({ step, icon: Icon, heading, body, img, alt }, i) => {
            const reversed = i % 2 === 1;
            return (
              <div
                key={step}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div className={reversed ? 'lg:order-2' : ''}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-linen">
                    <Image
                      src={img}
                      alt={alt}
                      fill
                      sizes="(min-width:1024px) 580px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className={reversed ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-[2.2rem] italic leading-none text-gold">
                      {step}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-forest">
                      <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[1.75rem] font-medium leading-tight text-ink sm:text-[2rem]">
                    {heading}
                  </h3>
                  <p className="mt-4 max-w-[50ch] text-[0.96rem] leading-[1.82] text-mute">
                    {body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
