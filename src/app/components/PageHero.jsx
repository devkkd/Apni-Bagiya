import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function PageHero({
  eyebrow,
  title,
  italic,
  subtitle,
  image = '/image/hero-garden.jpg',
  imageAlt = 'Apni Bagiya organic gardening',
  breadcrumbs = [],
  actions,
}) {
  return (
    <section className="relative overflow-hidden bg-forest-deep text-[#fcfaf4]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(16,42,22,0.94) 0%, rgba(16,42,22,0.78) 54%, rgba(16,42,22,0.52) 100%)',
        }}
      />

      <div className="relative mx-auto max-w-[1260px] px-5 pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[0.78rem] text-[#c9d6c7]">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-gold-soft/70" strokeWidth={1.6} aria-hidden="true" />
                {crumb.href && i < breadcrumbs.length - 1 ? (
                  <Link href={crumb.href} className="transition hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold-soft">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-[700px]">
          {eyebrow && (
            <p className="mb-5 flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-gold-soft">
              <span className="h-px w-8 bg-gold-soft/80" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          )}

          <h1
            className="font-display font-medium leading-[1.07] tracking-[-0.015em] text-[#fcfaf4]"
            style={{ fontSize: 'clamp(2.35rem, 5vw, 4.1rem)' }}
          >
            {title}{' '}
            {italic && (
              <em className="font-normal italic text-gold-soft">{italic}</em>
            )}
          </h1>

          {subtitle && (
            <p className="mt-6 max-w-[54ch] text-[1rem] leading-[1.8] text-[#dce6da]">
              {subtitle}
            </p>
          )}

          {actions && <div className="mt-9 flex flex-wrap items-center gap-4">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
