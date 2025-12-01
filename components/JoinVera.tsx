'use client';

import { useTranslations } from 'next-intl';
import { CalendarCheck, Building2, Stethoscope, ArrowRight, MessageCircle, Dna } from 'lucide-react';

export default function JoinVera() {
  const t = useTranslations('JoinSection');

  const cards = [
    { 
      key: 'individual', 
      icon: <CalendarCheck size={32} />, 
      color: 'text-blue-600', 
      bg: 'bg-blue-50',
      btnColor: 'bg-blue-600 hover:bg-blue-700'
    },
    { 
      key: 'corporate', 
      icon: <Building2 size={32} />, 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50',
      btnColor: 'bg-slate-800 hover:bg-slate-900'
    },
    { 
      key: 'professional', 
      icon: <Stethoscope size={32} />, 
      color: 'text-purple-600', 
      bg: 'bg-purple-50',
      btnColor: 'bg-purple-600 hover:bg-purple-700'
    },
  ];

  return (
    // DÜZELTME: Gradient kaldırıldı, bg-[#EFECE3] yapıldı.
    <section className="bg-[#EFECE3] py-24 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* BAŞLIK ALANI */}
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#4A70A9] font-bold tracking-widest uppercase text-xs mb-3 block">
                Join the Ecosystem
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                {t('tagline')}
            </h2>
            <p className="text-xl text-slate-700 font-medium mb-4">
                {t('subTagline')}
            </p>
            <p className="text-slate-600 leading-relaxed">
                {t('description')}
            </p>
        </div>

        {/* 3'LÜ KART YAPISI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {cards.map((card, index) => (
                <div 
                    key={index}
                    // Kartlar BEYAZ, zemin KREM. Bu kontrast çok temiz durur.
                    className="group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden border border-slate-100"
                >
                    {/* Üst Renkli Çizgi */}
                    <div className={`absolute top-0 left-0 w-full h-1 ${card.btnColor}`}></div>

                    <div className={`w-20 h-20 rounded-2xl ${card.bg} ${card.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        {card.icon}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                        {t(`cards.${card.key}.title`)}
                    </h3>
                    
                    <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-1">
                        {t(`cards.${card.key}.desc`)}
                    </p>

                    <button className={`w-full py-4 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md ${card.btnColor}`}>
                        {t(`cards.${card.key}.btn`)}
                        <ArrowRight size={18} />
                    </button>
                </div>
            ))}
        </div>

        {/* WHATSAPP DESTEK HATTI */}
        <div className="text-center">
            <a 
                href="#" 
                className="inline-flex items-center gap-3 bg-white px-8 py-4 rounded-full shadow-lg border border-green-100 hover:border-green-300 hover:shadow-green-100/50 transition-all group"
            >
                <div className="bg-green-500 text-white p-2 rounded-full animate-pulse">
                    <MessageCircle size={20} fill="white" />
                </div>
                <span className="text-slate-700 font-medium text-sm md:text-base group-hover:text-green-600 transition-colors">
                    {t('whatsapp')}
                </span>
            </a>
        </div>

      </div>

      {/* SAĞ ALT DEKORATİF İKON (DNA/Pulse) */}
      <div className="absolute bottom-0 right-0 p-10 opacity-5 pointer-events-none">
          <Dna size={300} className="text-[#4A70A9] animate-spin-slow" style={{ animationDuration: '20s' }} />
      </div>
      
    </section>
  );
}