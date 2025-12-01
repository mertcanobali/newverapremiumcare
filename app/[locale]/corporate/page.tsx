import Navbar from '@/components/Navbar';
import CorporateHero from '@/components/CorporateHero';
import CorporateSectors from '@/components/CorporateSectors';
import CorporateBenefits from '@/components/CorporateBenefits';
import JoinVera from '@/components/JoinVera'; // Altına iletişim koymak mantıklı
import Footer from '@/components/Footer';

export default function CorporatePage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <CorporateHero />
      <CorporateSectors />
      <CorporateBenefits />
      <JoinVera /> {/* Kurumsal iletişimi de kapsadığı için buraya koyduk */}
      <Footer />
    </main>
  );
}