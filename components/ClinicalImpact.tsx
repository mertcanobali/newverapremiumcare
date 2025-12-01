'use client';

import { useTranslations } from 'next-intl';
import { TrendingDown, TrendingUp, Activity, Dna } from 'lucide-react';

export default function ClinicalImpact() {
  const t = useTranslations('OutcomesPage.impact');

  return (
    <section className="py-24 bg-white rounded-t-[3rem] -mt-10 relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('title')}</h2>
            <p className="text-slate-600">{t('desc')}</p>
        </div>

        {/* DÜZELTME: 3 yerine 2 kolonlu yapı (4 kart için) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* KART 1: DİYABET */}
            <div className="p-8 rounded-[2rem] bg-[#F8FAFF] border border-blue-50 hover:shadow-xl transition-all">
                <div className="flex justify-between items-center mb-6">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Activity /></div>
                    <span className="text-green-600 font-bold flex items-center text-sm"><TrendingDown className="mr-1" size={16}/> -1.5%</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{t('diabetes')}</h3>
                <p className="text-sm text-slate-500 mb-6">{t('diabetes_desc')}</p>
                <div className="space-y-3">
                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                        <span>Before</span><span>After</span>
                    </div>
                    <div className="h-4 w-full bg-slate-200 rounded-full overflow-hidden relative">
                        <div className="absolute left-0 top-0 h-full bg-slate-400 w-[80%]"></div>
                        <div className="absolute left-0 top-0 h-full bg-blue-500 w-[55%] shadow-lg"></div>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                        <span>8.2 (HbA1c)</span><span className="text-blue-600">6.7 (HbA1c)</span>
                    </div>
                </div>
            </div>

            {/* KART 2: HİPERTANSİYON */}
            <div className="p-8 rounded-[2rem] bg-[#FFFBF5] border border-orange-50 hover:shadow-xl transition-all">
                <div className="flex justify-between items-center mb-6">
                    <div className="p-3 bg-orange-100 text-orange-600 rounded-xl"><Activity /></div>
                    <span className="text-green-600 font-bold flex items-center text-sm"><TrendingUp className="mr-1" size={16}/> %94</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{t('hypertension')}</h3>
                <p className="text-sm text-slate-500 mb-6">{t('hypertension_desc')}</p>
                <div className="flex justify-center my-4">
                    <div className="w-28 h-28 rounded-full relative flex items-center justify-center" 
                         style={{ background: 'conic-gradient(#F97316 94%, #E2E8F0 0)' }}>
                        <div className="w-20 h-20 bg-[#FFFBF5] rounded-full flex flex-col items-center justify-center">
                            <span className="text-xl font-bold text-slate-900">94%</span>
                            <span className="text-[10px] text-slate-400 uppercase font-bold">Success</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* KART 3: METABOLİK */}
            <div className="p-8 rounded-[2rem] bg-[#F0FDFA] border border-teal-50 hover:shadow-xl transition-all">
                <div className="flex justify-between items-center mb-6">
                    <div className="p-3 bg-teal-100 text-teal-600 rounded-xl"><Activity /></div>
                    <span className="text-teal-600 font-bold flex items-center text-sm">Optimal</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{t('weight')}</h3>
                <p className="text-sm text-slate-500 mb-6">{t('weight_desc')}</p>
                <div className="flex items-end justify-between h-24 gap-2 mt-4">
                    <div className="w-1/4 bg-teal-200 rounded-t-lg h-[40%]"></div>
                    <div className="w-1/4 bg-teal-300 rounded-t-lg h-[60%]"></div>
                    <div className="w-1/4 bg-teal-400 rounded-t-lg h-[80%]"></div>
                    <div className="w-1/4 bg-teal-600 rounded-t-lg h-[100%] shadow-lg"></div>
                </div>
            </div>

            {/* YENİ KART 4: GENETİK TESTLER */}
            <div className="p-8 rounded-[2rem] bg-[#FAF5FF] border border-purple-50 hover:shadow-xl transition-all">
                <div className="flex justify-between items-center mb-6">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-xl"><Dna /></div>
                    <span className="text-purple-600 font-bold flex items-center text-sm">Targeted</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{t('genetics')}</h3>
                <p className="text-sm text-slate-500 mb-6">{t('genetics_desc')}</p>
                
                {/* DNA Risk Görselleştirmesi */}
                <div className="space-y-4 pt-2">
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-400 w-16">Risk</span>
                        <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                            {/* Eski Yüksek Risk */}
                            <div className="h-full bg-red-400 w-[85%]"></div>
                        </div>
                        <span className="text-xs font-bold text-red-400">%85</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-400 w-16">Prevention</span>
                        <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                            {/* VERA Sonrası Düşük Risk */}
                            <div className="h-full bg-purple-500 w-[20%]"></div>
                        </div>
                        <span className="text-xs font-bold text-purple-600">%20</span>
                    </div>
                    <p className="text-[10px] text-slate-400 text-center mt-2">
                        *Early intervention success rate based on genetic data.
                    </p>
                </div>
            </div>

        </div>

      </div>
    </section>
  );
}