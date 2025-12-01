import Navbar from '@/components/Navbar';
import OutcomesHero from '@/components/OutcomesHero';
import ClinicalImpact from '@/components/ClinicalImpact';
import DetailedStats from '@/components/DetailedStats';
import JoinVera from '@/components/JoinVera';
import Footer from '@/components/Footer';

export default function OutcomesPage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <OutcomesHero />
      <ClinicalImpact />
      <DetailedStats />
      <JoinVera />
      <Footer />
    </main>
  );
}