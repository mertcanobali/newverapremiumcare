'use client';

import { useTranslations } from 'next-intl';
import { Quote, Activity, Dna, Smartphone, Globe, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

export default function OurStory() {
  const t = useTranslations('AboutPage.story');

  const icons = [
    <Activity key="c1" />, <Dna key="c2" />, <Smartphone key="c3" />, 
    <Globe key="c4" />, <Zap key="c5" />, <ShieldCheck key="c6" />
  ];

  const components = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];

  return (
    <section className="py-20 bg-[#EFECE3] rounded-t-[3rem] -mt-10 relative z-20 overflow-hidden">
      
      {/* Arka Plan Yazısı */}
      <div className="absolute top-0 right-0 text-[8rem] lg:text-[12rem] font-bold text-slate-50 opacity-60 pointer-events-none select-none -z-10 leading-none">
        VERA
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* SOL: GÖRSEL ALANI (Kısaltıldı) */}
            <div className="relative w-full">
                {/* DÜZELTME: aspect-ratio değiştirildi ve max-height eklendi */}
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-white aspect-square lg:h-[550px] w-full">
                    <img 
                        src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop" 
                        alt="VERA Vision" 
                        className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700 object-top"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>

                    {/* Manifesto Yazısı */}
                    <div className="absolute bottom-0 left-0 w-full p-6 lg:p-8 text-white">
                        <Quote className="text-[#8FABD4] mb-2 fill-current opacity-90" size={24} />
                        <p className="text-base font-medium leading-relaxed italic opacity-95">
                            "{t('closing')}"
                        </p>
                    </div>
                </div>

                {/* Dekoratif Baloncuklar */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#EFECE3] rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-pulse -z-10"></div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#8FABD4] rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-pulse -z-10"></div>
            </div>

            {/* SAĞ: İÇERİK ALANI */}
            <div className="w-full">
                
                {/* Başlık */}
                <div className="mb-6">
                    <span className="inline-block py-1 px-3 rounded-full bg-[#4A70A9]/10 text-[#4A70A9] text-xs font-bold tracking-widest uppercase mb-3">
                        {t('label')}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-4">
                        {t('title')}
                    </h2>
                    <div className="h-1 w-16 bg-[#4A70A9] rounded-full"></div>
                </div>
                
                {/* Metin */}
                <div className="space-y-4 text-slate-600 text-base leading-relaxed mb-8">
                    <p className="font-medium text-slate-800">{t('p1')}</p>
                    <p>{t('p2')}</p>
                </div>

                {/* Grid Kartları */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {components.map((key, index) => (
                        <div 
                            key={index} 
                            className="group flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-white hover:shadow-md hover:border-[#8FABD4]/30 transition-all duration-300 cursor-default"
                        >
                            <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#4A70A9] group-hover:bg-[#4A70A9] group-hover:text-white transition-colors shadow-sm shrink-0">
                                <div className="w-4 h-4">
                                    {icons[index]}
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-bold text-slate-800 group-hover:text-[#4A70A9] transition-colors truncate">
                                    {t(`components.${key}`)}
                                </h4>
                            </div>
                            <ArrowRight size={14} className="text-slate-300 group-hover:text-[#4A70A9] opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                        </div>
                    ))}
                </div>

            </div>

        </div>

      </div>
    </section>
  );
}