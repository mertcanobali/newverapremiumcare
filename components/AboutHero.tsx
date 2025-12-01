import { useTranslations } from 'next-intl';
import { Clock, ShieldCheck, Heart, BarChart3, Users } from 'lucide-react';

export default function AboutHero() {
  const t = useTranslations('AboutPage.hero');

  const features = [
    { key: 'f1', icon: <Clock size={24} />, color: 'text-blue-600 bg-blue-50' },
    { key: 'f2', icon: <ShieldCheck size={24} />, color: 'text-emerald-600 bg-emerald-50' },
    { key: 'f3', icon: <Heart size={24} />, color: 'text-rose-600 bg-rose-50' },
    { key: 'f4', icon: <BarChart3 size={24} />, color: 'text-purple-600 bg-purple-50' },
  ];

  return (
    <section className="relative pt-40 pb-20 bg-[#EFECE3] overflow-hidden">
      
      {/* Arka Plan Süslemeleri */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#8FABD4]/20 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            
            {/* SOL: METİN */}
            <div>
                <span className="inline-block py-1 px-3 rounded-full bg-white border border-[#4A70A9]/20 text-[#4A70A9] text-xs font-bold tracking-widest uppercase mb-6">
                    {t('label')}
                </span>
                
                <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-[1.1]">
                    {t('title_line1')} <br />
                    <span className="text-[#4A70A9]">{t('title_line2')}</span>
                </h1>
                
                <p className="text-lg text-slate-600 leading-relaxed border-l-4 border-[#4A70A9] pl-6">
                    {t('desc')}
                </p>
            </div>

            {/* SAĞ: İSTATİSTİKLER (KARTLAR) */}
            <div className="relative">
                {/* Dekoratif Arka Plan */}
                <div className="absolute inset-0 bg-[#4A70A9] rounded-[2rem] transform rotate-3 opacity-10"></div>
                
                <div className="relative bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-[#4A70A9]/10 border border-white">
                    <div className="grid grid-cols-3 gap-4 divide-x divide-slate-100">
                        {/* İstatistik 1 */}
                        <div className="text-center px-2">
                            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-1">{t('stats.s1_val')}</div>
                            <div className="text-xs md:text-sm font-medium text-slate-500 uppercase tracking-wide">{t('stats.s1_label')}</div>
                        </div>
                        {/* İstatistik 2 */}
                        <div className="text-center px-2">
                            <div className="text-3xl md:text-4xl font-bold text-[#4A70A9] mb-1">{t('stats.s2_val')}</div>
                            <div className="text-xs md:text-sm font-medium text-slate-500 uppercase tracking-wide">{t('stats.s2_label')}</div>
                        </div>
                        {/* İstatistik 3 */}
                        <div className="text-center px-2">
                            <div className="text-3xl md:text-4xl font-bold text-green-600 mb-1">{t('stats.s3_val')}</div>
                            <div className="text-xs md:text-sm font-medium text-slate-500 uppercase tracking-wide">{t('stats.s3_label')}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* ALT: 4 ÖZELLİK KUTUSU (GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${feature.color}`}>
                        {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {t(`features.${feature.key}_title`)}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                        {t(`features.${feature.key}_desc`)}
                    </p>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}