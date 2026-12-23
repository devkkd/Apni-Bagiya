import Link from 'next/link';
import { ArrowRight, Check, MessageCircle, Sprout } from 'lucide-react';
import PageHero from './PageHero';
import CTASection from './CTASection';
import { APPLICATIONS, SITE } from '../../data/siteData';

export default function ApplicationPageView({ appKey }) {
  const data = APPLICATIONS[appKey];
  const others = Object.values(APPLICATIONS).filter((a) => a.slug !== appKey);

  return (
    <main>
      <PageHero
        eyebrow={data.eyebrow}
        title={data.title}
        italic={data.italic}
        subtitle={data.subtitle}
        image={data.heroImage}
        imageAlt={`${data.title} ${data.italic}`}
        breadcrumbs={[
          { label: 'Applications', href: '/application' },
          { label: `${data.title} ${data.italic}` },
        ]}
        actions={
          <>
            <a
              href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                `Namaste, mujhe ${data.title} ${data.italic} ke liye vermicompost chahiye.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#fcfaf4] px-6 py-3 text-[0.88rem] font-semibold text-forest-deep transition hover:bg-gold-soft"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              Ask for Quote
            </a>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 text-[0.88rem] font-medium text-white transition hover:border-white hover:bg-white/10"
            >
              View Pack Sizes
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          </>
        }
      />

      {/* Editorial overview + benefits */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1260px] gap-14 px-5 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Why It Fits
            </p>
            <h2
              className="mt-4 font-display font-medium leading-[1.12] text-ink"
              style={{ fontSize: 'clamp(1.95rem, 3.6vw, 2.9rem)' }}
            >
              {data.introTitle}
            </h2>
            <p className="mt-6 max-w-[58ch] text-[0.98rem] leading-[1.85] text-mute">
              {data.introBody}
            </p>

            <div className="mt-9 flex flex-wrap gap-2.5">
              {data.crops.map((crop) => (
                <span
                  key={crop}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-4 py-1.5 text-[0.82rem] font-medium text-ink"
                >
                  <Sprout className="h-3.5 w-3.5 text-forest" strokeWidth={1.7} aria-hidden="true" />
                  {crop}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-7 sm:p-9">
            <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-gold">
              Key Advantages
            </p>
            <ul className="mt-5 space-y-4">
              {data.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[0.93rem] leading-7 text-ink/85">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-forest">
                    <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-line pt-5 text-[0.84rem] font-medium text-forest-deep">
              {data.packTip}
            </p>
          </div>
        </div>
      </section>

      {/* Recommended application rate */}
      <section className="border-y border-line bg-cream py-20 lg:py-24">
        <div className="mx-auto max-w-[1260px] px-5">
          <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="h-px w-7 bg-gold" aria-hidden="true" />
            Application Guide
          </p>
          <h2 className="mt-4 font-display text-[2.1rem] font-medium text-ink">
            Recommended <em className="font-normal italic text-forest">usage rates</em>
          </h2>

          <div className="mt-10 grid border-t border-line md:grid-cols-3">
            {data.dosage.map((d, i) => (
              <div
                key={d.label}
                className={`border-b border-line py-8 md:border-b-0 md:px-7 ${
                  i === 0 ? 'md:pl-0' : 'md:border-l'
                } ${i === data.dosage.length - 1 ? 'md:pr-0' : ''}`}
              >
                <p className="text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-gold">
                  {d.label}
                </p>
                <p className="mt-3 font-display text-[1.85rem] font-medium text-forest-deep">
                  {d.value}
                </p>
                <p className="mt-2 text-[0.88rem] leading-6 text-mute">{d.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related applications */}
      <section className="bg-paper py-20 lg:py-24">
        <div className="mx-auto max-w-[1260px] px-5">
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
            More Applications
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="group rounded-2xl border border-line bg-white p-7 transition hover:border-forest/40"
              >
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-[1.45rem] font-medium text-ink">
                  {item.title} <em className="font-normal italic text-forest">{item.italic}</em>
                </h3>
                <p className="mt-2 text-[0.88rem] leading-6 text-mute line-clamp-2">
                  {item.subtitle}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-forest">
                  Explore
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
