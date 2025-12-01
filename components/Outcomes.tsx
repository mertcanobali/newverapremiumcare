'use client';

import { useTranslations } from 'next-intl';
import { 
  TrendingUp, Users, Activity, BarChart3, Globe, Zap, HeartPulse, CheckCircle2 
} from 'lucide-react';

export default function Outcomes() {
  const t = useTranslations('OutcomesSection');

  const stats = [
    { key: 'c1', icon: <Users />, color: 'text-blue-600' },
    { key: 'c2', icon: <Laptop />, color: 'text-indigo-600' }, // Laptop import edilmeli, aşağıda ekledim
    { key: 'c3', icon: <HeartPulse />, color: 'text-rose-600' },
    { key: 'c4', icon: <Globe />, color: 'text-emerald-600' },
    { key: 'c5', icon: <Dna />, color: 'text-purple-600' }, // Dna import edilmeli
    { key: 'c6', icon: <TrendingUp />, color: 'text-amber-600' },
    { key: 'c7', icon: <Activity />, color: 'text-cyan-600' },
    { key: 'c8', icon: <Zap />, color: 'text-red-600' },
  ];

  return (
    <section className="bg-[#EFECE3] py-24 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* BAŞLIK */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <span className="text-[#4A70A9] font-bold tracking-widest uppercase text-xs mb-3 block">
            Proven Clinical Results
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            {t('tagline')}
          </h2>
          <p className="text-lg text-slate-700 font-medium mb-4">
            {t('subTagline')}
          </p>
          <p className="text-slate-600 leading-relaxed">
            {t('intro')}
          </p>
        </div>

        {/* 8'Lİ KPI KARTLARI (GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
               <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color} group-hover:bg-opacity-20 transition-colors`}>
                    {stat.icon}
                  </div>
                  {/* Dekoratif Yükseliş İkonu */}
                  <TrendingUp size={16} className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
               </div>
               
               <div className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">
                 {t(`cards.${stat.key}.val`)}
               </div>
               <h4 className="text-lg font-bold text-[#4A70A9] mb-2">
                 {t(`cards.${stat.key}.title`)}
               </h4>
               <p className="text-sm text-slate-500 leading-relaxed">
                 {t(`cards.${stat.key}.desc`)}
               </p>
            </div>
          ))}
        </div>

        {/* DASHBOARD VISUALIZATION (Kod ile çizilmiş panel) */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-[#4A70A9]/10 border border-slate-200 relative overflow-hidden">
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                
                {/* SOL: Açıklama */}
                <div className="lg:col-span-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A70A9]/10 text-[#4A70A9] text-xs font-bold uppercase mb-6">
                        <BarChart3 size={14} />
                        Analytics & Insights
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                        {t('dashboard.title')}
                    </h3>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                        {t('dashboard.desc')}
                    </p>
                    
                    {/* Mini Metrikler (Liste) */}
                    <div className="space-y-4">
                        {['m1', 'm2', 'm3'].map((m, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-[#4A70A9]"></div>
                                <div>
                                    <div className="text-sm font-bold text-slate-900">{t(`dashboard.${m}.title`)}</div>
                                    <div className="text-xs text-slate-500">{t(`dashboard.${m}.sub`)}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* SAĞ: Grafik Görselleştirmesi (UI) */}
                <div className="lg:col-span-2 bg-slate-50 rounded-2xl p-6 border border-slate-100 relative">
                    {/* Üst Bar */}
                    <div className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                        <div className="text-xs text-slate-400 font-mono">vera-os-analytics v2.4</div>
                    </div>

                    {/* 3 Mini Grafik Yan Yana */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        
                        {/* Grafik 1: Dairesel (Clinical) */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center">
                            <div className="relative w-24 h-24 flex items-center justify-center mb-3">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="48" cy="48" r="40" stroke="#f1f5f9" strokeWidth="8" fill="none" />
                                    <circle cx="48" cy="48" r="40" stroke="#4A70A9" strokeWidth="8" fill="none" strokeDasharray="251" strokeDashoffset="25" strokeLinecap="round" />
                                </svg>
                                <span className="absolute text-xl font-bold text-slate-900">92%</span>
                            </div>
                            <span className="text-xs font-bold text-slate-600">Clinical Success</span>
                        </div>

                        {/* Grafik 2: Bar (Operational) */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-end">
                             <div className="flex justify-between items-end h-24 gap-2 px-2">
                                <div className="w-1/4 bg-blue-100 rounded-t-lg h-[40%]"></div>
                                <div className="w-1/4 bg-blue-200 rounded-t-lg h-[60%]"></div>
                                <div className="w-1/4 bg-blue-400 rounded-t-lg h-[80%]"></div>
                                <div className="w-1/4 bg-[#4A70A9] rounded-t-lg h-[95%]"></div>
                             </div>
                             <span className="text-xs font-bold text-slate-600 text-center mt-3">Efficiency Trend</span>
                        </div>

                        {/* Grafik 3: Çizgi (Patient) */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                             <div className="h-24 w-full flex items-end">
                                <svg className="w-full h-full" preserveAspectRatio="none">
                                    <path d="M0,80 Q20,70 40,40 T80,20 T120,50 T160,10" fill="none" stroke="#10b981" strokeWidth="3" />
                                    <path d="M0,80 Q20,70 40,40 T80,20 T120,50 T160,10 V100 H0 Z" fill="#10b981" fillOpacity="0.1" />
                                </svg>
                             </div>
                             <span className="text-xs font-bold text-slate-600 text-center mt-3 block">Satisfaction</span>
                        </div>
                    </div>

                </div>

            </div>
        </div>

        {/* KAPANIŞ METNİ */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
            <p className="text-lg md:text-xl font-medium text-slate-700 italic">
                "{t('closing')}"
            </p>
        </div>

      </div>
    </section>
  );
}

// İkonlar için ek importlar
import { Laptop, Dna } from 'lucide-react';