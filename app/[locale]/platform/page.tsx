import Navbar from '@/components/Navbar';
import PlatformHero from '@/components/PlatformHero';
import DigitalPlatform from '@/components/DigitalPlatform'; // Anasayfadaki interaktif bileşen

import JoinVera from '@/components/JoinVera';
import Footer from '@/components/Footer';

export default function PlatformPage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <PlatformHero />
      <div className="-mt-20 relative z-30">
         <DigitalPlatform />
      </div>
      <JoinVera />
      <Footer />
    </main>
  );
}