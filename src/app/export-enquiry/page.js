import { Globe2, Package, ShieldCheck, Ship } from 'lucide-react';
import PageHero from '../components/PageHero';
import InquiryForm from '../components/InquiryForm';

export const metadata = {
  title: 'Export Enquiry | Apni Bagiya',
  description: 'Bulk organic vermicompost export enquiries with custom packaging and consistent batch quality.',
};

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: 'Matured & screened batches', desc: 'Uniform dark humus free from debris, stones, synthetic additives, or raw residue.' },
  { icon: Package, title: 'Custom export packing', desc: 'Available in 25 kg, 50 kg PP/HDPE bags, jumbo totes, or private-label retail packs.' },
  { icon: Ship, title: 'Container-ready dispatch', desc: 'Coordinated stuffing, moisture-safe bagging, and documentation support from Gujarat.' },
  { icon: Globe2, title: 'Consistent recurring supply', desc: 'Backed by dedicated production capacity for distributors, farms, and retail importers.' },
];

export default function ExportEnquiryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Global Supply"
        title="Bulk & export"
        italic="vermicompost."
        subtitle="Supplying matured, uniformly graded Indian vermicompost for international agricultural buyers, nurseries, and organic gardening brands."
        image="/image/k-1.jpg"
        imageAlt="Lush agricultural crop rows ready for harvest"
        breadcrumbs={[
          { label: 'Contact', href: '/contact' },
          { label: 'Export Enquiry' },
        ]}
      />

      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1260px] gap-12 px-5 lg:grid-cols-[0.95fr_1.25fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Export Readiness
            </p>
            <h2 className="mt-4 font-display text-[2.1rem] font-medium leading-tight text-ink">
              Quality graded for <em className="font-normal italic text-forest">global buyers.</em>
            </h2>

            <div className="mt-8 space-y-6 border-t border-line pt-8">
              {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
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
            heading="Request export quotation"
            subheading="Share your destination port, required packing size, and tonnage estimate for a tailored FOB/CIF quote."
            contextLabel="Export Enquiry"
            fields={['name', 'company', 'phone', 'email', 'city', 'quantity', 'message']}
            submitLabel="Send Export Enquiry"
          />
        </div>
      </section>
    </main>
  );
}
