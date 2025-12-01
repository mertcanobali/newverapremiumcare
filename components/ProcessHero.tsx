import { useTranslations } from 'next-intl';
import { Route } from 'lucide-react';

export default function ProcessHero() {
  const t = useTranslations('ProcessPage.hero');

  return (
    <section className="relative pt-48 pb-24 bg-[#EFECE3] overflow-hidden text-center">
      
      {/* Arka Plan Efekti */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#4A70A9]/20 rounded-full text-[#4A70A9] text-xs font-bold uppercase tracking-widest mb-8">
            <Route size={14} /> {t('label')}
        </span>
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-tight">
            {t('title')}
        </h1>
        
        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {t('desc')}
        </p>
      </div>
    </section>
  );
}