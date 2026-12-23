import Image from 'next/image';

const FRAMES = [
  {
    src: '/image/2kg.png',
    alt: 'Minimal kraft pouch alongside a ceramic bowl of organic vermicompost',
    caption: 'Screened & packed clean',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/image/balcony-garden.jpg',
    alt: 'Thriving balcony vegetable garden in terracotta pots',
    caption: 'Morning balconies',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/image/img-1.webp',
    alt: 'Active earthworms enriching organic dark compost soil',
    caption: 'Crafted by earthworms',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/image/nursery-scene.jpg',
    alt: 'Sunlit plant nursery under green shade net',
    caption: 'Trusted by nurseries',
    aspect: 'aspect-[4/3]',
  },
];

export default function GardenGallerySection() {
  return (
    <section className="border-t border-line bg-linen/55 py-20 lg:py-28">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              From the Field
            </p>
            <h2
              className="mt-3 font-display font-medium leading-[1.12] tracking-[-0.015em] text-ink"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)' }}
            >
              A glimpse into{' '}
              <em className="font-normal italic text-forest">Apni Bagiya.</em>
            </h2>
          </div>

          <p className="text-[0.86rem] text-mute">
            Real soil, slow composting, sunlit Indian gardens.
          </p>
        </div>

        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FRAMES.map((frame, i) => (
            <figure
              key={frame.src}
              className={`group ${i % 2 === 1 ? 'lg:mt-10' : ''}`}
            >
              <div className={`relative w-full overflow-hidden rounded-xl bg-linen ${frame.aspect}`}>
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 font-display text-[0.98rem] italic text-ink/75">
                {frame.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
