import Navbar from '@/components/Navbar';
import SectorsHero from '@/components/SectorsHero';
import AllSectors from '@/components/AllSectors';
import JoinVera from '@/components/JoinVera'; // İş ortaklığı çağrısı için mükemmel
import Footer from '@/components/Footer';

export default function SectorsPage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <SectorsHero />
      <AllSectors />
      <JoinVera />
      <Footer />
    </main>
  );
}