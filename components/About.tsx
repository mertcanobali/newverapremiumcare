import { useTranslations } from 'next-intl';
import { Network, Cpu, Fingerprint, Infinity, ArrowRight, Dna, LayoutGrid } from 'lucide-react';

export default function About() {
  const t = useTranslations('AboutSection');

  // Felsefe Maddeleri ve İkonları
  const pillars = [
    { key: 'p1', icon: <Dna size={24} />, color: "bg-blue-100 text-blue-600" },
    { key: 'p2', icon: <Network size={24} />, color: "bg-purple-100 text-purple-600" },
    { key: 'p3', icon: <Fingerprint size={24} />, color: "bg-amber-100 text-amber-600" },
    { key: 'p4', icon: <Infinity size={24} />, color: "bg-green-100 text-green-600" },
  ];

  return (
    <section className="bg-[#EFECE3] py-24 relative overflow-hidden border-t border-black/5">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* BÖLÜM 1: GİRİŞ HİKAYESİ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
                <span className="text-[#4A70A9] font-bold tracking-widest uppercase text-xs mb-4 block">Who We Are</span>
                <h2 className="text-4xl lg:text-5xl font-bold text-black mb-8 leading-[1.15]">
                    {t('tagline')}
                </h2>
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                    <p>{t('intro.p1')}</p>
                    <p className="font-medium text-black">{t('intro.p2')}</p>
                </div>
            </div>
            
            {/* Sağ taraf: Soyut bir ekosistem görseli temsili (Kod ile) */}
            <div className="relative h-[400px] w-full bg-white rounded-[2rem] p-8 shadow-xl shadow-[#4A70A9]/5 border border-white/50 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#8FABD4]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="relative z-10">
                    <div className="w-16 h-16 bg-[#4A70A9] rounded-2xl flex items-center justify-center text-white mb-6">
                        <LayoutGrid size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-2">The VERA Ecosystem</h3>
                    <p className="text-gray-500 text-sm">Integration of Clinical, Digital & Biological Data.</p>
                </div>

                {/* Alt Kayan Yazı Efekti */}
                <div className="relative z-10 mt-auto">
                    <div className="flex gap-3 flex-wrap">
                        {['Biotech', 'Genetics', 'AI Diagnosis', 'Home Care', 'Telemedicine'].map((tag, i) => (
                            <span key={i} className="px-3 py-1 bg-[#EFECE3] rounded-full text-xs font-semibold text-gray-600 border border-black/5">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* BÖLÜM 2: 4 TEMEL PRENSİP (Grid) */}
        <div className="mb-24">
            <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-black">{t('pillars.title')}</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pillars.map((item, index) => (
                    <div key={index} className="bg-white p-8 rounded-3xl border border-black/5 hover:border-[#4A70A9]/30 transition-all hover:shadow-lg group">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
                            {item.icon}
                        </div>
                        <h4 className="text-xl font-bold text-black mb-3">{t(`pillars.${item.key}_title`)}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            {t(`pillars.${item.key}_desc`)}
                        </p>
                    </div>
                ))}
            </div>
        </div>

        {/* BÖLÜM 3: EKOSİSTEM & VİZYON (Split Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Sol: Ekosistem Listesi */}
            <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-black/5 shadow-sm">
                <h3 className="text-2xl font-bold text-black mb-8 flex items-center gap-3">
                    <Cpu className="text-[#4A70A9]" />
                    {t('ecosystem.title')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                    {t.raw('ecosystem.items').map((item: string, i: number) => (
                        <div key={i} className="flex items-center gap-3 text-gray-700 p-3 rounded-xl hover:bg-[#EFECE3] transition-colors cursor-default">
                            <div className="w-2 h-2 rounded-full bg-[#4A70A9]"></div>
                            <span className="font-medium">{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Sağ: Misyon & Vizyon (Mavi Kutu) */}
            <div className="lg:col-span-1 bg-[#4A70A9] rounded-[2.5rem] p-10 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                
                <div className="relative z-10">
                    <div className="mb-10">
                        <span className="opacity-70 text-sm uppercase tracking-widest font-bold">Our Mission</span>
                        <p className="text-lg font-medium mt-2 leading-relaxed">
                            {t('missionVision.mission')}
                        </p>
                    </div>
                    <div>
                        <span className="opacity-70 text-sm uppercase tracking-widest font-bold">Our Vision</span>
                        <p className="text-lg font-medium mt-2 leading-relaxed">
                            {t('missionVision.vision')}
                        </p>
                    </div>
                </div>

                
            </div>

        </div>

      </div>
    </section>
  );
}