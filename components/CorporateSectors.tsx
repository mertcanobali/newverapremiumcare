'use client';

import { useTranslations } from 'next-intl';

export default function CorporateSectors() {
  const t = useTranslations('CorporatePage.sectors');

  // Görseldeki sıralama
  const sectors = [
    'hospitals', 'clinics', 'labs', 'pharmacies', 'tourism', 
    'airlines', 'companies', 'public', 'ngos'
  ];

  return (
    <section className="py-20 bg-[#EFECE3]]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t('title')}
        </h2>
        <p className="text-slate-600 mb-12 max-w-2xl mx-auto">
            {t('subtitle')}
        </p>

        {/* Görseldeki gibi Pill/Buton Yapısı */}
        <div className="flex flex-wrap justify-center gap-4">
            {sectors.map((key) => (
                <div 
                    key={key} 
                    className="flex items-center gap-3 bg-white border border-blue-100 rounded-full px-8 py-4 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-default"
                >
                    {/* Mavi Nokta */}
                    <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                    <span className="text-slate-700 font-medium text-lg">
                        {t(`list.${key}`)}
                    </span>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}