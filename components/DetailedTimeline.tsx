'use client';

import { useTranslations } from 'next-intl';
import { FileText, Users, Plane, Stethoscope, Dna, Activity } from 'lucide-react';

export default function DetailedTimeline() {
  const t = useTranslations('ProcessPage.timeline');

  const steps = [
    { key: 'step1', icon: <FileText size={24} />, num: '01' },
    { key: 'step2', icon: <Users size={24} />, num: '02' },
    { key: 'step3', icon: <Plane size={24} />, num: '03' },
    { key: 'step4', icon: <Stethoscope size={24} />, num: '04' },
    { key: 'step5', icon: <Dna size={24} />, num: '05' },
    { key: 'step6', icon: <Activity size={24} />, num: '06' },
  ];

  return (
    <section className="bg-[#EFECE3] pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative">
        
        {/* ORTA ÇİZGİ (Zaman Tüneli) */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#4A70A9]/0 via-[#4A70A9]/20 to-[#4A70A9]/0 md:-translate-x-1/2"></div>

        <div className="space-y-12">
            {steps.map((step, index) => (
                <div key={index} className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    
                    {/* BOŞLUK (Dengelemek için) */}
                    <div className="hidden md:block w-1/2" />

                    {/* ORTA NOKTA (İkon) */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 bg-white border-4 border-[#EFECE3] rounded-full flex items-center justify-center text-[#4A70A9] shadow-lg z-10">
                        {step.icon}
                    </div>

                    {/* KART (İçerik) */}
                    <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12">
                        <div className={`
                            bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative
                            ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}
                        `}>
                            {/* Numara Arkaplanı */}
                            <span className={`
                                absolute text-8xl font-bold text-slate-100 opacity-50 -z-0 top-0
                                ${index % 2 === 0 ? 'right-4' : 'left-4'}
                            `}>
                                {step.num}
                            </span>

                            <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">
                                {t(`${step.key}_title`)}
                            </h3>
                            <p className="text-slate-600 leading-relaxed text-sm relative z-10">
                                {t(`${step.key}_desc`)}
                            </p>
                        </div>
                    </div>

                </div>
            ))}
        </div>

      </div>
    </section>
  );
}