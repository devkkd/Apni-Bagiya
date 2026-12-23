import PageHero from '../components/PageHero';
import { SITE } from '../../data/siteData';

export const metadata = {
  title: 'Terms of Use | Apni Bagiya',
  description: 'Simple terms governing enquiries, product pricing, and use of the Apni Bagiya website.',
};

const SECTIONS = [
  {
    title: 'Product descriptions & natural variation',
    body: 'Apni Bagiya vermicompost is a 100% natural, earthworm-processed organic product. Slight variations in moisture feel or shade between fresh batches are normal and reflect natural maturation.',
  },
  {
    title: 'Pricing & orders',
    body: 'Listed home-pack prices are indicative and subject to applicable shipping or seasonal updates. Final quotes for retail, wholesale, dealer, and export orders are confirmed directly over WhatsApp, email, or phone prior to dispatch.',
  },
  {
    title: 'Use of guidance',
    body: 'Dosage recommendations on our Crop Guide and product pages are practical starting points for typical Indian soil and climate conditions. Adjust slightly based on pot size, season, and plant variety.',
  },
  {
    title: 'Questions',
    body: `For any clarification on orders, shipping, or these terms, reach us at ${SITE.email} or ${SITE.phone}.`,
  },
];

export default function TermsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Terms of"
        italic="Use."
        subtitle="Clear, straightforward terms for browsing Apni Bagiya and placing home or bulk orders."
        image="/image/hero-garden.jpg"
        breadcrumbs={[{ label: 'Terms of Use' }]}
      />

      <section className="bg-paper py-20 lg:py-24">
        <div className="mx-auto max-w-[780px] px-5">
          <p className="text-[0.82rem] text-mute">Last updated: December 2026</p>
          <div className="mt-10 divide-y divide-line border-t border-line">
            {SECTIONS.map((s) => (
              <div key={s.title} className="py-8">
                <h2 className="font-display text-[1.55rem] font-medium text-ink">
                  {s.title}
                </h2>
                <p className="mt-3 text-[0.95rem] leading-[1.85] text-mute">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
