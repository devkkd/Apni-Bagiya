import PageHero from '../components/PageHero';
import ApplicationsSection from '../components/ApplicationsSection';
import UsageGuideSection from '../components/UsageGuideSection';
import CTASection from '../components/CTASection';

export const metadata = {
  title: 'Applications | Apni Bagiya',
  description: 'Use Apni Bagiya organic vermicompost across balconies, greenhouses, plant nurseries, landscaping, and farms.',
};

export default function ApplicationHubPage() {
  return (
    <main>
      <PageHero
        eyebrow="Applications"
        title="One honest compost,"
        italic="every growing space."
        subtitle="Whether you nurture ten clay pots on a city balcony or manage acres of orchard trees and nursery saplings, Apni Bagiya adapts naturally."
        image="/image/nursery-scene.jpg"
        imageAlt="Sunlit Indian nursery filled with saplings and flowering pots"
        breadcrumbs={[{ label: 'Applications' }]}
      />
      <ApplicationsSection />
      <UsageGuideSection />
      <CTASection />
    </main>
  );
}
