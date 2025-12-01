import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Trust from '@/components/Trust';
import About from '@/components/About';
import Universe from '@/components/Universe';
import WhyVera from '@/components/WhyVera';
import Journey from '@/components/Journey';
import Outcomes from '@/components/Outcomes';
import DigitalPlatform from '@/components/DigitalPlatform';
import JoinVera from '@/components/JoinVera';
import Footer from '@/components/Footer';



export default function Home() {
  return (
    <main className="bg-slate-900 min-h-screen">
      <Navbar />
      <Hero />
      <Trust />
      <About />
      <Universe />
      <WhyVera />
      <Journey />
      <Outcomes />
      <DigitalPlatform />
      <JoinVera />
      <Footer /> 
    </main>
  );
}