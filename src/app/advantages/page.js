import { Droplets, Flower2, Leaf, Recycle, ShieldCheck, Sprout } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

export const metadata = {
  title: 'Advantages of Vermicompost | Apni Bagiya',
  description: 'Discover the key soil, plant, moisture, and environmental benefits of organic vermicompost.',
};

const ADVANTAGES = [
  {
    icon: Leaf,
    num: '01',
    title: 'Plant-ready natural nutrients',
    desc: 'Supplies balanced nitrogen, phosphorus, potassium, calcium, and trace minerals in gentle slow-release forms roots absorb easily.',
  },
  {
    icon: Droplets,
    num: '02',
    title: 'Holds moisture up to longer',
    desc: 'Organic humus acts like tiny sponges in potting mix and soil beds, reducing irrigation stress during peak summer heat.',
  },
  {
    icon: Sprout,
    num: '03',
    title: 'Stronger roots & faster germination',
    desc: 'Loosens compacted soil so oxygen moves freely around delicate seedling roots and young cuttings establish quickly.',
  },
  {
    icon: ShieldCheck,
    num: '04',
    title: 'Safe for edible gardens',
    desc: 'Zero synthetic chemical salts means safe harvests for tulsi, coriander, tomatoes, chillies, leafy greens, and fruit trees.',
  },
  {
    icon: Flower2,
    num: '05',
    title: 'Deeper foliage & steadier blooms',
    desc: 'Consistent microbial nutrition supports vibrant leaves, stronger stems, and longer flowering seasons across ornamentals.',
  },
  {
    icon: Recycle,
    num: '06',
    title: 'Gentle on the planet',
    desc: 'Turns agricultural waste and cow dung into valuable living soil without industrial energy or chemical runoff.',
  },
];

export default function AdvantagesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Key Benefits"
        title="Why living soil"
        italic="always wins."
        subtitle="Unlike harsh quick-fix fertilizers that feed only for a week, Apni Bagiya vermicompost builds healthier soil structure that keeps working season after season."
        image="/image/balcony-garden.jpg"
        imageAlt="Vibrant healthy vegetable balcony garden"
        breadcrumbs={[
          { label: 'Vermicompost', href: '/vermicompost' },
          { label: 'Key Benefits' },
        ]}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-[1260px] px-5">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map(({ icon: Icon, num, title, desc }) => (
              <div key={num} className="rounded-2xl border border-line bg-white p-8">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream text-forest">
                    <Icon className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <span className="font-display text-[1.45rem] italic text-gold/80">
                    {num}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-[1.4rem] font-medium leading-snug text-ink">
                  {title}
                </h2>
                <p className="mt-3 text-[0.9rem] leading-[1.78] text-mute">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
