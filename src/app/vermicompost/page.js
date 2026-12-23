import Link from 'next/link';
import { ArrowRight, BookOpen, Leaf, Workflow } from 'lucide-react';
import PageHero from '../components/PageHero';
import VermicompostSection from '../components/VermicompostSection';
import CTASection from '../components/CTASection';

export const metadata = {
  title: 'Vermicompost Guide | Apni Bagiya',
  description: 'Learn what vermicompost is, its benefits for soil and plants, and how Apni Bagiya prepares it naturally.',
};

const TOPICS = [
  {
    icon: BookOpen,
    href: '/what-is-vermicompost',
    title: 'What is vermicompost?',
    desc: 'How earthworms turn organic waste into living humus — and why it outperforms regular compost.',
  },
  {
    icon: Leaf,
    href: '/advantages',
    title: 'Key benefits',
    desc: 'Better root structure, water retention, steady micronutrients, and zero synthetic burn.',
  },
  {
    icon: Workflow,
    href: '/process',
    title: 'How it is made',
    desc: 'Step-by-step look from shaded earthworm beds to clean, sieved, moisture-balanced bags.',
  },
];

export default function VermicompostPage() {
  return (
    <main>
      <PageHero
        eyebrow="Soil Science"
        title="Nature’s quietest"
        italic="soil builder."
        subtitle="Everything you need to know about vermicompost — what makes it different, why gardeners trust it, and how every Apni Bagiya batch is prepared."
        image="/image/Lombricoompost.webp"
        imageAlt="Hands holding rich dark vermicompost with earthworms"
        breadcrumbs={[{ label: 'Vermicompost' }]}
      />

      <VermicompostSection />

      <section className="border-t border-line bg-cream py-20 lg:py-24">
        <div className="mx-auto max-w-[1260px] px-5">
          <div className="grid gap-6 md:grid-cols-3">
            {TOPICS.map(({ icon: Icon, href, title, desc }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col rounded-2xl border border-line bg-white p-8 transition hover:border-forest/40"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream text-forest">
                  <Icon className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <h2 className="mt-6 font-display text-[1.5rem] font-medium text-ink">
                  {title}
                </h2>
                <p className="mt-2.5 flex-1 text-[0.9rem] leading-7 text-mute">{desc}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-forest">
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
