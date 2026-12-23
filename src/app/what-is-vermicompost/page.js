import Image from 'next/image';
import { Check, Minus } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

export const metadata = {
  title: 'What is Vermicompost? | Apni Bagiya',
  description: 'A clear guide comparing vermicompost, regular compost, and synthetic chemical fertilizers.',
};

const COMPARE = [
  { label: 'Texture & feel', vermi: 'Fine, crumbly, dark coffee-like humus', compost: 'Coarser, often lumpy or fibrous', chemical: 'Dry granules or powder' },
  { label: 'Odour', vermi: 'Calm, fresh rain-soaked earth', compost: 'Can smell sour if under-cured', chemical: 'Sharp or neutral synthetic scent' },
  { label: 'Root safety', vermi: '100% gentle — zero root burn', compost: 'Safe when fully cooled', chemical: 'High burn risk if overdosed' },
  { label: 'Microbial life', vermi: 'Rich in beneficial soil microbes', compost: 'Moderate biological activity', chemical: 'None — harms soil life over time' },
  { label: 'Moisture holding', vermi: 'Excellent natural sponge effect', compost: 'Good', chemical: 'Does not improve soil structure' },
];

export default function WhatIsVermicompostPage() {
  return (
    <main>
      <PageHero
        eyebrow="Soil Knowledge"
        title="What is"
        italic="vermicompost?"
        subtitle="Vermicompost is pure organic humus produced when composting earthworms gently digest cow dung and plant matter — turning everyday organic waste into living plant food."
        image="/image/kechua.jpg"
        imageAlt="Earthworms working in dark rich compost soil"
        breadcrumbs={[
          { label: 'Vermicompost', href: '/vermicompost' },
          { label: 'What is Vermicompost?' },
        ]}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1260px] items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Plainly Explained
            </p>
            <h2 className="mt-4 font-display text-[2.2rem] font-medium leading-[1.12] text-ink">
              Not just manure — <em className="font-normal italic text-forest">living soil biology.</em>
            </h2>
            <div className="mt-6 space-y-5 text-[0.96rem] leading-[1.85] text-mute">
              <p>
                Ordinary compost breaks down solely through heat and decomposition. Vermicompost
                takes nature&apos;s process one step further: red wigglers and composting
                earthworms pass organic matter through their gut, breaking nutrients down into
                fine, plant-ready forms wrapped in beneficial microbes.
              </p>
              <p>
                The result looks like soft, dark coffee grounds and carries zero foul odour.
                When mixed into pots or farm soil, it feeds roots gradually, opens up air
                pockets for better drainage, and helps soil stay moist through warm Indian
                afternoons.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-linen">
            <Image
              src="/image/Lombricoompost.webp"
              alt="Fresh earthworm castings held in hands"
              fill
              sizes="(min-width:1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Editorial comparison table */}
      <section className="border-y border-line bg-cream py-20 lg:py-24">
        <div className="mx-auto max-w-[1260px] px-5">
          <div className="mb-10 max-w-[560px]">
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Side by Side
            </p>
            <h2 className="mt-4 font-display text-[2.1rem] font-medium text-ink">
              How vermicompost <em className="font-normal italic text-forest">compares</em>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-linen/60 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-ink">
                  <th className="px-6 py-4">Feature</th>
                  <th className="px-6 py-4 text-forest-deep">Vermicompost</th>
                  <th className="px-6 py-4 text-mute">Regular Compost</th>
                  <th className="px-6 py-4 text-mute">Chemical NPK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[0.9rem]">
                {COMPARE.map((row) => (
                  <tr key={row.label}>
                    <td className="px-6 py-4 font-medium text-ink">{row.label}</td>
                    <td className="px-6 py-4 text-forest-deep">
                      <span className="inline-flex items-center gap-2 font-medium">
                        <Check className="h-4 w-4 shrink-0 text-forest" strokeWidth={2} />
                        {row.vermi}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-mute">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} />
                        {row.compost}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-mute">{row.chemical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
