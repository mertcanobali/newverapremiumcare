import Navbar from '@/components/Navbar';
import UniverseHero from '@/components/UniverseHero';
import UniverseGrid from '@/components/UniverseGrid';
import JoinVera from '@/components/JoinVera';
import Footer from '@/components/Footer';

export default function UniversePage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <UniverseHero />
      <UniverseGrid />
      <JoinVera />
      <Footer />
    </main>
  );
}