import Navbar from '@/components/Navbar';
import AboutHero from '@/components/AboutHero';
import OurStory from '@/components/OurStory';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <AboutHero />
        <OurStory />
      <Footer />
    </main>
  );
}