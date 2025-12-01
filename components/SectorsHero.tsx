import { useTranslations } from 'next-intl';
import { Building } from 'lucide-react';

export default function SectorsHero() {
  const t = useTranslations('SectorsPage.hero');

  return (
    <section className="relative pt-48 pb-24 bg-[#EFECE3] overflow-hidden text-center">
      
      {/* Arka Plan: Dünya Haritası Silueti */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
         <div className="w-[800px] h-[800px] border-[40px] border-[#4A70A9] rounded-full opacity-20"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#4A70A9]/30 rounded-full text-[#4A70A9] text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
            <Building size={14} /> {t('label')}
        </span>
        
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
            {t('title')}
        </h1>
        
        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {t('desc')}
        </p>

      </div>
    </section>
  );
}