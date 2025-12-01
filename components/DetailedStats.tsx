import { useTranslations } from 'next-intl';

export default function DetailedStats() {
  const t = useTranslations('OutcomesPage.metrics');

  const metrics = [
    { key: 'm1', color: 'text-blue-600' },
    { key: 'm2', color: 'text-purple-600' },
    { key: 'm3', color: 'text-emerald-600' },
    { key: 'm4', color: 'text-orange-600' },
  ];

  return (
    <section className="py-24 bg-[#EFECE3]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">{t('title')}</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m, index) => (
                <div key={index} className="bg-white p-8 rounded-[2rem] text-center shadow-sm hover:-translate-y-2 transition-transform duration-300">
                    <div className={`text-5xl font-bold mb-2 ${m.color}`}>
                        {t(`${m.key}_val`)}
                    </div>
                    <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                        {t(`${m.key}_label`)}
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}