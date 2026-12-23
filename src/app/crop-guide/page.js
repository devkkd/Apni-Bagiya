import PageHero from '../components/PageHero';
import CropGuideClient from './CropGuideClient';
import CTASection from '../components/CTASection';

export const metadata = {
  title: 'Crop & Plant Dosage Guide | Apni Bagiya',
  description: 'Simple vermicompost application rates for indoor plants, herbs, vegetables, flowers, fruit trees, and field crops.',
};

export default function CropGuidePage() {
  return (
    <main>
      <PageHero
        eyebrow="Practical Guide"
        title="Crop & plant"
        italic="dosage guide."
        subtitle="Filter by what you grow to find simple, safe application quantities and feeding schedules for Indian homes, nurseries, and farms."
        image="/image/balcony-garden.jpg"
        imageAlt="Sunlit Indian balcony vegetable and herb garden"
        breadcrumbs={[{ label: 'Crop Guide' }]}
      />
      <CropGuideClient />
      <CTASection />
    </main>
  );
}
