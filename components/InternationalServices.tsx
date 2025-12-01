import { useTranslations } from 'next-intl';
import { Hotel, Plane, Languages, FileCheck } from 'lucide-react';

export default function InternationalServices() {
  const t = useTranslations('InternationalPage.services');

  const services = [
    { key: 'hotel', icon: <Hotel size={28} />, color: 'text-orange-600 bg-orange-50' },
    { key: 'transfer', icon: <Plane size={28} />, color: 'text-blue-600 bg-blue-50' },
    { key: 'lang', icon: <Languages size={28} />, color: 'text-purple-600 bg-purple-50' },
    { key: 'legal', icon: <FileCheck size={28} />, color: 'text-emerald-600 bg-emerald-50' },
  ];

  return (
    <section className="py-24 bg-[#EFECE3]">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">{t('title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((item, index) => (
                <div key={index} className="flex items-center gap-6 p-6 bg-white rounded-[2rem] shadow-sm hover:shadow-lg transition-all">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${item.color}`}>
                        {item.icon}
                    </div>
                    <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">{t(`${item.key}_title`)}</h4>
                        <p className="text-slate-600 text-sm">{t(`${item.key}_desc`)}</p>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}