import { useTranslations } from 'next-intl';
import { ArrowRight, CalendarCheck, Activity, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const t = useTranslations('HomePage');

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      
      <div className="absolute inset-0 z-0">
        
        <img 
          src="/g1.png" 
          alt="Futuristic Health Clinic" 
          className="w-full h-full object-cover"
        />
        
      
        <div className="absolute inset-0 bg-gradient-to-r from-[#EFECE3] via-[#EFECE3]/90 to-[#EFECE3]/40 z-10"></div>
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            
            <div className="max-w-2xl">
                
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/50 border border-vera-darkBlue/20 backdrop-blur-sm shadow-sm">
                    <ShieldCheck size={14} className="text-vera-darkBlue" />
                    <span className="text-xs font-bold text-vera-darkBlue uppercase tracking-widest">R&D & Innovation Initiative</span>
                </div>
                
               
                <h1 className="text-4xl lg:text-6xl font-bold text-black leading-[1.15] mb-6 tracking-tight">
                  {t('title')}
                </h1>
                
                
                <p className="text-gray-700 text-lg leading-relaxed mb-10 border-l-4 border-vera-blue pl-6">
                  {t('description')}
                </p>
                
                
                <div className="flex flex-col sm:flex-row gap-4">
                    
                    <button className="bg-vera-darkBlue text-black px-8 py-4 rounded-full font-semibold hover:bg-[#355280] transition-all shadow-xl shadow-vera-darkBlue/20 flex items-center justify-center gap-2 group">
                        <CalendarCheck size={20} />
                        {t('buttons.primary')}
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <button className="bg-white/40 border border-black/10 text-black px-8 py-4 rounded-full font-semibold hover:bg-white/80 transition-all backdrop-blur-md flex items-center justify-center">
                        {t('buttons.secondary')}
                    </button>
                </div>
            </div>

            
            <div className="relative hidden lg:block">
                
                
                <div className="relative bg-white/60 backdrop-blur-xl border border-white/50 p-6 rounded-[2rem] shadow-2xl shadow-vera-darkBlue/10 transform rotate-[-2deg] hover:rotate-0 transition-all duration-500">
                    
                    
                    <div className="flex justify-between items-center mb-6 border-b border-black/5 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-vera-blue flex items-center justify-center text-white font-bold">V</div>
                            <div>
                                <h4 className="font-bold text-black text-sm">VERA Health OS</h4>
                                <p className="text-xs text-gray-500">System Status: Optimal</p>
                            </div>
                        </div>
                        <div className="flex gap-1">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                    </div>

                    
                    <div className="bg-white rounded-xl p-4 shadow-inner">
                        <div className="flex justify-between items-end mb-2">
                             <span className="text-xs font-semibold text-gray-400 uppercase">Patient Recovery Rate</span>
                             <span className="text-2xl font-bold text-vera-darkBlue">+98.4%</span>
                        </div>
                        
                        <div className="h-32 w-full bg-gray-50 rounded-lg relative overflow-hidden">
                             <svg className="w-full h-full absolute bottom-0" preserveAspectRatio="none">
                                <path d="M0,120 C40,100 80,110 120,60 C160,20 200,80 240,40 C280,10 320,50 360,20 V150 H0 Z" fill="rgba(74, 112, 169, 0.1)" />
                                <path d="M0,120 C40,100 80,110 120,60 C160,20 200,80 240,40 C280,10 320,50 360,20" fill="none" stroke="#4A70A9" strokeWidth="3" />
                             </svg>
                        </div>
                    </div>

                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="bg-white/50 p-3 rounded-xl flex items-center gap-3">
                            <div className="p-2 bg-green-100 text-green-600 rounded-lg"><Activity size={18}/></div>
                            <div>
                                <div className="text-xs text-gray-500">Heart Rate</div>
                                <div className="font-bold text-black">72 bpm</div>
                            </div>
                        </div>
                        <div className="bg-white/50 p-3 rounded-xl flex items-center gap-3">
                            <div className="p-2 bg-blue-100 text-vera-darkBlue rounded-lg"><ShieldCheck size={18}/></div>
                            <div>
                                <div className="text-xs text-gray-500">Immunity</div>
                                <div className="font-bold text-black">Strong</div>
                            </div>
                        </div>
                    </div>

                </div>

                
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-vera-blue rounded-full blur-2xl opacity-40 animate-pulse"></div>
                <div className="absolute bottom-10 -left-10 w-32 h-32 bg-purple-400 rounded-full blur-3xl opacity-30"></div>

            </div>
        </div>
      </div>
    </section>
  );
}