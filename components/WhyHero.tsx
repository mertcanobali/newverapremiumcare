import { useTranslations } from 'next-intl';
import { Dna, Activity, Smartphone, Globe2 } from 'lucide-react';

export default function WhyHero() {
  const t = useTranslations('WhyVeraPage.hero');

  return (
    <section className="relative pt-40 pb-20 bg-[#EFECE3] overflow-hidden min-h-screen flex items-center">
      
      {/* Arka Plan Süslemeleri (Sabitlendi) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#8FABD4]/20 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#4A70A9]/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* 1. SOL: METİN ALANI (Yazılar Sola Yaslı) */}
            <div className="order-2 lg:order-1 relative z-20">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#4A70A9]/20 text-[#4A70A9] text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
                    <Globe2 size={14} /> {t('label')}
                </span>
                
                <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-[1.15] tracking-tight">
                    {t('title')}
                </h1>
                
                <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                    {t('subtitle')}
                </p>

                {/* Vurgulu Kutu */}
                <div className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl border-l-8 border-[#4A70A9] shadow-lg shadow-[#4A70A9]/5">
                    <p className="text-lg text-slate-800 font-serif italic leading-relaxed">
                        "{t('desc')}"
                    </p>
                </div>
            </div>

            {/* 2. SAĞ: GRAFİK ALANI (Tamamen sağda izole edildi) */}
            <div className="order-1 lg:order-2 relative h-[400px] lg:h-[600px] w-full flex items-center justify-center">
                
                {/* Merkez Çember (VERA CORE) */}
                <div className="relative z-10 w-48 h-48 bg-white rounded-full shadow-2xl shadow-[#4A70A9]/20 flex items-center justify-center border-4 border-white">
                    <div className="text-center">
                        <span className="text-3xl font-bold text-[#4A70A9] tracking-tighter">VERA</span>
                        <span className="block text-[10px] font-bold text-slate-400 tracking-[0.3em] mt-1">CORE</span>
                    </div>
                </div>

                {/* Yörünge Çizgileri (Merkeze göre hizalı) */}
                <div className="absolute border border-[#4A70A9]/20 rounded-full w-[350px] h-[350px] lg:w-[450px] lg:h-[450px] animate-spin-slow"></div>
                <div className="absolute border border-dashed border-[#4A70A9]/30 rounded-full w-[280px] h-[280px] lg:w-[350px] lg:h-[350px]"></div>

                {/* Yüzen Kart 1: Sol Üst */}
                <div className="absolute top-10 left-0 lg:left-10 bg-white p-3 rounded-xl shadow-lg border border-slate-50 flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
                    <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Dna size={20} /></div>
                    <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Science</div>
                        <div className="text-sm font-bold text-slate-800">Genetics</div>
                    </div>
                </div>

                {/* Yüzen Kart 2: Sağ Alt */}
                <div className="absolute bottom-10 right-0 lg:right-10 bg-white p-3 rounded-xl shadow-lg border border-slate-50 flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Smartphone size={20} /></div>
                    <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Tech</div>
                        <div className="text-sm font-bold text-slate-800">Digital</div>
                    </div>
                </div>

                {/* Yüzen Kart 3: Sağ Üst */}
                <div className="absolute top-1/3 right-[-10px] lg:right-0 bg-white p-3 rounded-xl shadow-lg border border-slate-50 flex items-center gap-3 animate-bounce" style={{ animationDuration: '5s' }}>
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><Activity size={20} /></div>
                    <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Care</div>
                        <div className="text-sm font-bold text-slate-800">Medical</div>
                    </div>
                </div>

            </div>

        </div>
      </div>
    </section>
  );
}