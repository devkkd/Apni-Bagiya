import PageHero from '../components/PageHero';
import OurProcess from '../about/sections/OurProcess';
import CTASection from '../components/CTASection';

export const metadata = {
  title: 'How Vermicompost Is Made | Apni Bagiya',
  description: 'From shaded earthworm beds to finely screened, clean bags — see how Apni Bagiya vermicompost is prepared.',
};

export default function ProcessPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Process"
        title="Slowly crafted"
        italic="by earthworms."
        subtitle="We never rush maturation or mix fillers. Every batch passes through natural composting, resting, fine sieving, and moisture-balanced packing."
        image="/image/Lombricoompost.webp"
        imageAlt="Matured vermicompost with active earthworms"
        breadcrumbs={[
          { label: 'Vermicompost', href: '/vermicompost' },
          { label: 'How It Is Made' },
        ]}
      />
      <OurProcess />
      <CTASection />
    </main>
  );
}
