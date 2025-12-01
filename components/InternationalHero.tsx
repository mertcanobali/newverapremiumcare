import { useTranslations } from 'next-intl';
import { Plane } from 'lucide-react';

export default function InternationalHero() {
  const t = useTranslations('InternationalPage.hero');

  return (
    <section className="relative pt-48 pb-24 bg-[#EFECE3] overflow-hidden text-center">
      
      {/* Arka Plan: Dünya Haritası Noktaları (Soyut) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
         <div className="w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#4A70A9] via-transparent to-transparent blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#4A70A9]/30 rounded-full text-[#4A70A9] text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
            <Plane size={14} /> {t('label')}
        </span>
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
            {t('title')}
        </h1>
        
        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {t('desc')}
        </p>
      </div>
    </section>
  );
}