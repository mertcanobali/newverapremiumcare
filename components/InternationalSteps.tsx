'use client';

import { useTranslations } from 'next-intl';
import { FileText, Map, Car, Stethoscope } from 'lucide-react';

export default function InternationalSteps() {
  const t = useTranslations('InternationalPage.steps');

  const steps = [
    { key: 's1', icon: <FileText size={32} />, num: '01' },
    { key: 's2', icon: <Map size={32} />, num: '02' },
    { key: 's3', icon: <Car size={32} />, num: '03' },
    { key: 's4', icon: <Stethoscope size={32} />, num: '04' },
  ];

  return (
    <section className="py-24 bg-white rounded-t-[3rem] -mt-10 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">{t('title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
                <div key={index} className="group relative p-8 rounded-[2rem] bg-[#F8FAFF] border border-slate-100 hover:-translate-y-2 transition-all duration-300">
                    <div className="absolute top-6 right-6 text-4xl font-bold text-slate-100 group-hover:text-blue-100 transition-colors">
                        {step.num}
                    </div>
                    
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#4A70A9] shadow-sm mb-6 relative z-10">
                        {step.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">
                        {t(`${step.key}_title`)}
                    </h3>
                    
                    <p className="text-slate-600 text-sm leading-relaxed relative z-10">
                        {t(`${step.key}_desc`)}
                    </p>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}