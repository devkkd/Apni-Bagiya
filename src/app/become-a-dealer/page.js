import { Handshake, PackageCheck, TrendingUp, Truck } from 'lucide-react';
import PageHero from '../components/PageHero';
import InquiryForm from '../components/InquiryForm';

export const metadata = {
  title: 'Become a Dealer | Apni Bagiya',
  description: 'Partner with Apni Bagiya to stock clean, natural vermicompost at your garden store, nursery, or agri shop.',
};

const PERKS = [
  { icon: PackageCheck, title: 'Retail-ready clean packs', desc: 'Neat 2 kg, 5 kg, and 10 kg  pouches for homes.' },
  { icon: TrendingUp, title: 'Honest dealer margins', desc: 'Structured wholesale pricing built for garden centres, nurseries, and regional agri distributors.' },
  { icon: Truck, title: 'Reliable pan-India dispatch', desc: 'Scheduled replenishment with consistent moisture-balanced screening on every batch.' },
  { icon: Handshake, title: 'Direct partner support', desc: 'Simple ordering, low starting quantities, and responsive WhatsApp coordination.' },
];

export default function BecomeDealerPage() {
  return (
    <main>
      <PageHero
        eyebrow="Trade Partnerships"
        title="Become an Apni Bagiya"
        italic="dealer."
        subtitle="Bring clean, honest organic vermicompost to your local garden store, plant nursery, florist, or agricultural supply centre."
        image="/image/nursery-scene.jpg"
        imageAlt="Plant nursery stocked with healthy green saplings"
        breadcrumbs={[
          { label: 'Contact', href: '/contact' },
          { label: 'Become a Dealer' },
        ]}
      />

      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1260px] gap-12 px-5 lg:grid-cols-[0.95fr_1.25fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Why Partner With Us
            </p>
            <h2 className="mt-4 font-display text-[2.1rem] font-medium leading-tight text-ink">
              A product customers <em className="font-normal italic text-forest">reorder naturally.</em>
            </h2>

            <div className="mt-8 space-y-6 border-t border-line pt-8">
              {PERKS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-forest">
                    <Icon className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.2rem] font-medium text-ink">{title}</h3>
                    <p className="mt-1 text-[0.88rem] leading-6 text-mute">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <InquiryForm
            heading="Apply for dealership"
            subheading="Share your city, store type, and approximate monthly volume — our team will reply with dealer rates."
            contextLabel="Dealership Enquiry"
            fields={['name', 'company', 'phone', 'email', 'city', 'quantity', 'message']}
            submitLabel="Send Dealer Enquiry"
          />
        </div>
      </section>
    </main>
  );
}
