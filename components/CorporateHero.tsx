import { useTranslations } from 'next-intl';
import { Building2, ArrowRight } from 'lucide-react';

export default function CorporateHero() {
  const t = useTranslations('CorporatePage.hero');

  return (
    <section className="relative pt-48 pb-24 bg-[#EFECE3] overflow-hidden">
      {/* Arka Plan: Ofis Binası Silueti (Soyut) */}
      <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
         <Building2 size={600} className="text-[#4A70A9]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded bg-white border border-[#4A70A9]/30 text-[#4A70A9] text-xs font-bold tracking-widest uppercase mb-6">
                {t('label')}
            </span>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-tight">
                {t('title')}
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 leading-relaxed border-l-4 border-[#4A70A9] pl-6">
                {t('subtitle')}
            </p>

            <button className="bg-[#4A70A9] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#355280] transition-all shadow-lg flex items-center gap-2">
                {t('btn')} <ArrowRight size={20} />
            </button>
        </div>
      </div>
    </section>
  );
}