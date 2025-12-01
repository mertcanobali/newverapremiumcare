'use client';

import { useTranslations } from 'next-intl';
import { 
  Microscope, ShieldCheck, Laptop2, Dna, FlaskConical, Infinity, CheckCircle2 
} from 'lucide-react';

export default function WhyVera() {
  const t = useTranslations('WhyVeraSection');

  const features = [
    { key: 'leadership', icon: <Microscope size={32} />, color: 'text-blue-600 bg-blue-50' },
    { key: 'security', icon: <ShieldCheck size={32} />, color: 'text-emerald-600 bg-emerald-50' },
    { key: 'digital', icon: <Laptop2 size={32} />, color: 'text-indigo-600 bg-indigo-50' },
    { key: 'genetics', icon: <Dna size={32} />, color: 'text-rose-600 bg-rose-50' },
    { key: 'biotech', icon: <FlaskConical size={32} />, color: 'text-purple-600 bg-purple-50' },
    { key: 'longevity', icon: <Infinity size={32} />, color: 'text-amber-600 bg-amber-50' },
  ];

  return (
    <section className="bg-[#EFECE3] py-24 border-t border-slate-200/50">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* ÜST BAŞLIK ALANI */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[#4A70A9] font-bold tracking-widest uppercase text-xs mb-3 block">
            Why Choose VERA?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            {t('tagline')}
          </h2>
          <p className="text-lg font-medium text-slate-700 mb-6">
            {t('subTagline')}
          </p>
          <p className="text-slate-600 leading-relaxed">
            {t('description')}
          </p>
        </div>

        {/* 6 KARTLIK GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((item, index) => (
            <div 
              key={index}
              className="group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100"
            >
              {/* İkon */}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>

              {/* Başlık */}
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#4A70A9] transition-colors">
                {t(`cards.${item.key}.title`)}
              </h3>

              {/* Açıklama */}
              <p className="text-slate-600 leading-relaxed text-sm">
                {t(`cards.${item.key}.desc`)}
              </p>
            </div>
          ))}
        </div>

        {/* KAPANIŞ / MANİFESTO KUTUSU */}
        <div className="relative bg-[#4A70A9] rounded-[2.5rem] p-10 md:p-16 text-center overflow-hidden shadow-2xl shadow-[#4A70A9]/30">
            {/* Arka Plan Dekoru */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

            <div className="relative z-10 max-w-4xl mx-auto">
                <CheckCircle2 size={48} className="text-white mx-auto mb-6 opacity-80" />
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">
                   "{t('closing')}"
                </h3>
            </div>
        </div>

      </div>
    </section>
  );
}