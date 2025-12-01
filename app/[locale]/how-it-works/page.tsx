import Navbar from '@/components/Navbar';
import ProcessHero from '@/components/ProcessHero';
import DetailedTimeline from '@/components/DetailedTimeline';
import FAQ from '@/components/FAQ';
import JoinVera from '@/components/JoinVera'; // Yine en alta aksiyon çağrısı
import Footer from '@/components/Footer';

export default function ProcessPage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <ProcessHero />
      <DetailedTimeline />
      <FAQ />
      <JoinVera />
      <Footer />
    </main>
  );
}