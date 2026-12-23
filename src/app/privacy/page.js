import PageHero from '../components/PageHero';
import { SITE } from '../../data/siteData';

export const metadata = {
  title: 'Privacy Policy | Apni Bagiya',
  description: 'How Apni Bagiya handles your contact and order enquiry information.',
};

const SECTIONS = [
  {
    title: 'Information we receive',
    body: 'When you contact us by phone, email, WhatsApp, or an enquiry form, you may share your name, phone number, city, email address, and order details. Form submissions are sent directly to our team by email so we can respond to your request.',
  },
  {
    title: 'How we use your information',
    body: 'We use your details strictly to answer gardening questions, share product quotes, arrange dispatch of your order, and respond to dealership or export enquiries. We never sell or rent your contact details to third parties.',
  },
  {
    title: 'Third-party services',
    body: 'Links to WhatsApp, email clients, or social platforms operate under their respective privacy policies once you leave our website.',
  },
  {
    title: 'Contact regarding privacy',
    body: `If you would like us to update or remove details you shared during an enquiry, please write to ${SITE.email} or call ${SITE.phone}.`,
  },
];

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Privacy"
        italic="Policy."
        subtitle="Plain-language details on how Apni Bagiya respects and protects the information you share with us."
        image="/image/hero-garden.jpg"
        breadcrumbs={[{ label: 'Privacy Policy' }]}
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
