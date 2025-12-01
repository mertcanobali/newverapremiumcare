import Navbar from '@/components/Navbar';
import InternationalHero from '@/components/InternationalHero';
import InternationalSteps from '@/components/InternationalSteps';
import InternationalServices from '@/components/InternationalServices';
import JoinVera from '@/components/JoinVera'; // Altına form/iletişim çağrısı için
import Footer from '@/components/Footer';

export default function InternationalPage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <InternationalHero />
      <InternationalSteps />
      <InternationalServices />
      <JoinVera />
      <Footer />
    </main>
  );
}