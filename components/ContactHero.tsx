import { useTranslations } from 'next-intl';
import { PhoneCall } from 'lucide-react';

export default function ContactHero() {
  const t = useTranslations('ContactPage.hero');

  return (
    <section className="relative pt-48 pb-20 bg-[#EFECE3] text-center">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#4A70A9]/30 rounded-full text-[#4A70A9] text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
            <PhoneCall size={14} /> {t('label')}
        </span>
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            {t('title')}
        </h1>
        
        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {t('desc')}
        </p>

      </div>
    </section>
  );
}