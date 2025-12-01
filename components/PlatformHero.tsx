import { useTranslations } from 'next-intl';
import { Cpu } from 'lucide-react';

export default function PlatformHero() {
  const t = useTranslations('PlatformPage.hero');

  return (
    <section className="relative pt-48 pb-24 bg-[#EFECE3] overflow-hidden text-center">
      
      {/* Arka Plan: Teknoloji Izgarası */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4A70A910_1px,transparent_1px),linear-gradient(to_bottom,#4A70A910_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none"></div>
      
      {/* Merkezdeki Glow Efekti */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/80 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#4A70A9]/30 rounded-full text-[#4A70A9] text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
            <Cpu size={14} /> {t('label')}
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