import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageHero from '../components/PageHero';
import InquiryForm from '../components/InquiryForm';
import { SITE } from '../../data/siteData';

export const metadata = {
  title: 'Contact Us | Apni Bagiya',
  description: 'Reach Apni Bagiya for home garden pack orders, bulk nursery pricing, dealership, or export enquiries.',
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get in Touch"
        title="Let’s help your garden"
        italic="grow better."
        subtitle="Whether you want a 1 kg pack for your balcony herbs or wholesale supply for your nursery or farm, our team responds quickly."
        image="/image/hero-garden.jpg"
        imageAlt="Gardener hands holding dark vermicompost"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1260px] gap-12 px-5 lg:grid-cols-[0.88fr_1.32fr] lg:gap-16">
          {/* Contact details */}
          <div className="space-y-6">
            <div>
              <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Direct Channels
              </p>
              <h2 className="mt-4 font-display text-[2rem] font-medium leading-tight text-ink">
                Talk directly with <em className="font-normal italic text-forest">our team</em>
              </h2>
              <p className="mt-3 text-[0.93rem] leading-7 text-mute">
                No call-centre menus. Reach out by phone, email, or WhatsApp for honest
                guidance and quick order dispatch.
              </p>
            </div>

            <div className="space-y-4 border-t border-line pt-6">
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
                className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-forest/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                  <Phone className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-gold">
                    Call Us
                  </p>
                  <p className="mt-1 font-medium text-ink">{SITE.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${SITE.email}`}
                className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-forest/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                  <Mail className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-gold">
                    Email
                  </p>
                  <p className="mt-1 truncate font-medium text-ink">{SITE.email}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${SITE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-forest/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-gold">
                    WhatsApp Support
                  </p>
                  <p className="mt-1 font-medium text-ink">Quick orders &amp; plant advice</p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest">
                  <MapPin className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-gold">
                    Dispatch
                  </p>
                  <p className="mt-1 font-medium text-ink">{SITE.address}</p>
                </div>
              </div>
            </div>
          </div>

          <InquiryForm
            contextLabel="Contact & Orders"
            fields={['name', 'phone', 'email', 'city', 'requirement', 'message']}
          />
        </div>
      </section>
    </main>
  );
}
