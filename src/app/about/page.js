import AboutHero       from './sections/AboutHero';
import OurStory        from './sections/OurStory';
import OurValues       from './sections/OurValues';
import OurProcess      from './sections/OurProcess';
import OurPromise      from './sections/OurPromise';
import AboutCTA        from './sections/AboutCTA';

export const metadata = {
  title: 'About Us | Apni Bagiya',
  description: 'Learn about Apni Bagiya — our story, mission, and commitment to natural gardening.',
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <OurStory />
      <OurValues />
      <OurProcess />
      <OurPromise />
      <AboutCTA />
    </main>
  );
}
