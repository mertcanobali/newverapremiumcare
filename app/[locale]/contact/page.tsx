import Navbar from '@/components/Navbar';
import ContactHero from '@/components/ContactHero';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function ContactPage() {
  return (
    <main className="bg-[#EFECE3] min-h-screen">
      <Navbar />
      <ContactHero />
      <ContactForm />
      <Footer />
    </main>
  );
}