import { useTranslations } from 'next-intl';
import { BarChart2 } from 'lucide-react';

export default function OutcomesHero() {
  const t = useTranslations('OutcomesPage.hero');

  return (
    <section className="relative pt-48 pb-24 bg-[#EFECE3] overflow-hidden text-center">
      
      {/* Arka Plan: Yükselen Grafik Çizgisi (Soyut) */}
      <div className="absolute top-1/2 left-0 w-full h-[300px] -translate-y-1/2 opacity-10 pointer-events-none">
         <svg viewBox="0 0 1440 320" className="w-full h-full">
            <path fill="#4A70A9" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z"></path>
         </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#4A70A9]/30 rounded-full text-[#4A70A9] text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
            <BarChart2 size={14} /> {t('label')}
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