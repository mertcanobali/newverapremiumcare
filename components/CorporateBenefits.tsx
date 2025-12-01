import { useTranslations } from 'next-intl';
import { ShieldCheck, CreditCard, Zap, Scale, Lock, Phone } from 'lucide-react';

export default function CorporateBenefits() {
  const t = useTranslations('CorporatePage.values');

  const values = [
    { key: 'v1', icon: <ShieldCheck size={28} />, bg: 'bg-purple-100 text-purple-600' }, // Hizmet Kalitesi
    { key: 'v2', icon: <CreditCard size={28} />, bg: 'bg-blue-100 text-blue-600' },     // Finansal
    { key: 'v3', icon: <Zap size={28} />, bg: 'bg-orange-100 text-orange-600' },        // Verimlilik
    { key: 'v4', icon: <Scale size={28} />, bg: 'bg-yellow-100 text-yellow-600' },      // Etik
    { key: 'v5', icon: <Lock size={28} />, bg: 'bg-indigo-100 text-indigo-600' },       // Gizlilik
    { key: 'v6', icon: <Phone size={28} />, bg: 'bg-rose-100 text-rose-600' },          // İletişim
  ];

  return (
    <section className="py-24 bg-[#EFECE3]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Başlık Alanı */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                {t('title')}
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg">
                {t('subtitle')}
            </p>
        </div>

        {/* 6'lı Grid Yapısı */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((val, index) => (
                <div key={index} className="bg-white p-8 rounded-[2rem] shadow-lg shadow-slate-100 border border-slate-50 hover:-translate-y-1 transition-transform duration-300">
                    
                    {/* İkon */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${val.bg}`}>
                        {val.icon}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-4">
                        {t(`cards.${val.key}_title`)}
                    </h3>
                    
                    <p className="text-slate-600 text-sm leading-relaxed">
                        {t(`cards.${val.key}_desc`)}
                    </p>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}