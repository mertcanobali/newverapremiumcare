'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const t = useTranslations('ProcessPage.faq');
  
  // Hangi sorunun açık olduğunu tutan state
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const questions = ['q1', 'q2', 'q3', 'q4'];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white rounded-t-[3rem] -mt-10 relative z-20">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('title')}</h2>
            <p className="text-slate-600">{t('subtitle')}</p>
        </div>

        <div className="space-y-4">
            {questions.map((q, index) => (
                <div 
                    key={index} 
                    className={`border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-[#F8FAFF] border-[#4A70A9]/30 shadow-md' : 'bg-white hover:border-slate-300'}`}
                >
                    <button 
                        onClick={() => toggle(index)}
                        className="w-full flex items-center justify-between p-6 text-left"
                    >
                        <span className={`font-bold text-lg ${openIndex === index ? 'text-[#4A70A9]' : 'text-slate-700'}`}>
                            {t(`${q}`)}
                        </span>
                        <div className={`p-2 rounded-full ${openIndex === index ? 'bg-[#4A70A9] text-white' : 'bg-slate-100 text-slate-500'}`}>
                            {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                        </div>
                    </button>
                    
                    {/* Cevap Alanı (Animasyonlu açılma efekti için max-height kullanıyoruz) */}
                    <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                            {t(`a${index + 1}`)}
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}