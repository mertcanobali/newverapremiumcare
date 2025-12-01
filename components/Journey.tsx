'use client';

import { useTranslations } from 'next-intl';
import { 
  ClipboardList, Stethoscope, Syringe, Microscope, Sparkles, LineChart, ArrowDown 
} from 'lucide-react';

export default function Journey() {
  const t = useTranslations('JourneySection');

  const steps = [
    { key: 's1', icon: <ClipboardList size={24} />, num: '01' },
    { key: 's2', icon: <Stethoscope size={24} />, num: '02' },
    { key: 's3', icon: <Syringe size={24} />, num: '03' },
    { key: 's4', icon: <Microscope size={24} />, num: '04' },
    { key: 's5', icon: <Sparkles size={24} />, num: '05' },
    { key: 's6', icon: <LineChart size={24} />, num: '06' },
  ];

  return (
    <section className="bg-[#EFECE3] py-24 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* BAŞLIK */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="text-[#4A70A9] font-bold tracking-widest uppercase text-xs mb-3 block">
            The VERA Care Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            {t('tagline')}
          </h2>
          <p className="text-lg text-slate-700 font-medium mb-4">
            {t('subTagline')}
          </p>
          <p className="text-slate-600 leading-relaxed">
            {t('intro')}
          </p>
        </div>

        {/* TIMELINE ALANI */}
        <div className="relative">
          
          {/* ORTA ÇİZGİ (Sadece Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#4A70A9]/0 via-[#4A70A9]/30 to-[#4A70A9]/0 -translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center justify-between relative group ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                
                {/* 1. KART (İçerik) */}
                <div className="w-full md:w-[45%] mb-8 md:mb-0">
                  <div className={
                    `bg-white p-8 rounded-[2rem] shadow-sm border border-white/50
                    hover:shadow-xl hover:-translate-y-1 transition-all duration-300
                    relative overflow-hidden
                    text-center ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`
                  }>
                    {/* Numara Arkaplanı */}
                    <span className={
                      `absolute text-9xl font-bold text-slate-50 opacity-[0.04] -z-10
                      ${index % 2 === 0 ? '-left-4 -bottom-8' : '-right-4 -bottom-8'}`
                    }>
                      {step.num}
                    </span>

                    <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">
                      {t(`steps.${step.key}.title`)}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm relative z-10">
                      {t(`steps.${step.key}.desc`)}
                    </p>
                  </div>
                </div>

                {/* 2. ORTA İKON (Connector) */}
                <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-white border-4 border-[#EFECE3] shadow-lg text-[#4A70A9] group-hover:scale-110 group-hover:bg-[#4A70A9] group-hover:text-white transition-all duration-300">
                  {step.icon}
                </div>

                {/* 3. BOŞLUK (Dengelemek için) */}
                <div className="w-full md:w-[45%] hidden md:block"></div>

              </div>
            ))}
          </div>

        </div>

        {/* KAPANIŞ MANİFESTOSU */}
        <div className="mt-24 text-center">
            <div className="inline-block p-1 rounded-full border border-[#4A70A9]/20 bg-white/50">
                <ArrowDown className="animate-bounce text-[#4A70A9] mx-auto" />
            </div>
            
            <div className="mt-8 bg-[#4A70A9] text-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-[#4A70A9]/20 max-w-4xl mx-auto relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
                
                <h3 className="relative z-10 text-2xl md:text-3xl font-bold mb-4">
                    {t('closing.title')}
                </h3>
                <p className="relative z-10 text-lg md:text-xl font-medium opacity-90 leading-relaxed">
                    &ldquo;{t('closing.text')}&rdquo;
                </p>
            </div>
        </div>

      </div>
    </section>
  );
}