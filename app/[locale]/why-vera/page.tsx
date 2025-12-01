import Navbar from '@/components/Navbar';
import WhyHero from '@/components/WhyHero'; // <--- YENİ
import WhyVera from '@/components/WhyVera'; // Anasayfadan tekrar kullanım
import Outcomes from '@/components/Outcomes'; // Anasayfadan tekrar kullanım
import JoinVera from '@/components/JoinVera'; // Anasayfadan tekrar kullanım
import Footer from '@/components/Footer';

export default function WhyVeraPage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <WhyHero />
      <WhyVera /> {/* Detaylı kartlar zaten burada var */}
      <Outcomes /> {/* Başarı kanıtları buraya çok yakışır */}
      <JoinVera />
      <Footer />
    </main>
  );
}