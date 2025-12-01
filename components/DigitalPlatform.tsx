'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { 
  Monitor, Smartphone, Dna, Globe, Syringe, CheckCircle2, ArrowRight, 
  Video, Mic, MapPin, BarChart3, ScanLine,
  User, Bell, Plane, ShieldAlert, Activity, Menu
} from 'lucide-react';

export default function DigitalPlatform() {
  const t = useTranslations('DigitalSection');
  const [activeTab, setActiveTab] = useState('doctors');

  const platforms = [
    { id: 'doctors', icon: <Monitor size={20} /> },
    { id: 'nurses', icon: <Smartphone size={20} /> },
    { id: 'intergen', icon: <Dna size={20} /> },
    { id: 'medical', icon: <Globe size={20} /> },
    { id: 'blood', icon: <Syringe size={20} /> },
  ];

  const features = [
    "Güvenli Giriş & 2FA", "KVKK + GDPR Uyumlu", "Canlı Destek / Mesajlaşma", "Tam Dijital Log Kayıtları",
    "Raporlama & Analiz", "Real-time İletişim", "Mobil & Desktop Uyumlu", "Cloud Tabanlı Güvenlik"
  ];

  // --- GELİŞMİŞ UI MOCKUP RENDERER ---
  const renderMockup = () => {
    switch (activeTab) {
      
      // 1. DOKTOR EKRANI (Video Görüşme & Hasta Geçmişi)
      case 'doctors':
        return (
          <div className="bg-slate-900 rounded-xl h-full flex overflow-hidden border border-slate-700 shadow-2xl relative">
            {/* Sidebar (Hasta Bilgisi) */}
            <div className="w-1/3 bg-white border-r border-slate-200 p-4 flex flex-col gap-4 hidden md:flex">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-500"><User size={20}/></div>
                    <div>
                        <div className="text-xs font-bold text-slate-900">Ahmet Yılmaz</div>
                        <div className="text-[10px] text-slate-500">ID: #849231</div>
                    </div>
                </div>
                <div className="space-y-2">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Son Bulgular</div>
                    <div className="p-2 bg-red-50 border border-red-100 rounded text-xs text-red-600 font-medium">Yüksek Tansiyon (150/95)</div>
                    <div className="p-2 bg-blue-50 border border-blue-100 rounded text-xs text-blue-600 font-medium">Düşük D Vitamini</div>
                </div>
                <div className="mt-auto">
                    <button className="w-full py-2 bg-[#4A70A9] text-white text-xs font-bold rounded">E-Reçete Yaz</button>
                </div>
            </div>
            
            {/* Ana Video Alanı */}
            <div className="flex-1 bg-slate-800 relative flex items-center justify-center">
                {/* Hasta Videosu (Temsili) */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-700 to-slate-900 opacity-50"></div>
                <User size={64} className="text-slate-500 opacity-20" />
                
                {/* Doktorun Kendi Videosu (PiP) */}
                <div className="absolute top-4 right-4 w-24 h-16 bg-black border border-slate-600 rounded-lg shadow-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full absolute top-1 right-1"></div>
                </div>

                {/* Alt Kontrol Barı */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 bg-slate-900/80 p-2 rounded-full backdrop-blur-md border border-slate-600">
                    <div className="p-2 bg-slate-700 rounded-full text-white hover:bg-slate-600 cursor-pointer"><Mic size={16} /></div>
                    <div className="p-2 bg-slate-700 rounded-full text-white hover:bg-slate-600 cursor-pointer"><Video size={16} /></div>
                    <div className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 cursor-pointer px-4 text-xs font-bold flex items-center">Bitir</div>
                </div>
            </div>
          </div>
        );

      // 2. HEMŞİRE EKRANI (Mobil App Görünümü)
      case 'nurses':
        return (
          <div className="bg-slate-100 rounded-[2rem] border-[8px] border-slate-800 h-full relative overflow-hidden flex flex-col shadow-2xl max-w-sm mx-auto">
            {/* Üst Bar */}
            <div className="bg-[#4A70A9] p-4 pb-8 text-white">
                <div className="flex justify-between items-center mb-4">
                    <Menu size={20} />
                    <div className="font-bold text-sm">VERA Nurse App</div>
                    <Bell size={20} />
                </div>
                <div className="text-xs opacity-80">Merhaba, Hemşire Elif</div>
                <div className="text-lg font-bold">Bugün 4 Ziyaretin Var</div>
            </div>

            {/* İçerik (Kartlar) */}
            <div className="flex-1 bg-slate-50 -mt-4 rounded-t-2xl p-4 space-y-3 overflow-hidden">
                {/* Aktif Görev */}
                <div className="bg-white p-3 rounded-xl shadow-sm border border-l-4 border-l-green-500 border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-xs font-bold text-slate-800">Ayşe Demir (Evde Bakım)</div>
                        <span className="text-[10px] bg-green-100 text-green-600 px-1.5 py-0.5 rounded">Aktif</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                        <MapPin size={12} /> Kadıköy, İstanbul
                    </div>
                    <div className="flex gap-2">
                        <button className="flex-1 py-1.5 bg-[#4A70A9] text-white text-xs rounded text-center">Navigasyon</button>
                        <button className="flex-1 py-1.5 bg-slate-100 text-slate-600 text-xs rounded text-center">Detay</button>
                    </div>
                </div>

                {/* Bekleyen Görev */}
                <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 opacity-60">
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-xs font-bold text-slate-800">Mehmet Kara (Kan Alma)</div>
                        <span className="text-[10px] bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded">14:30</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <MapPin size={12} /> Beşiktaş, İstanbul
                    </div>
                </div>
            </div>
          </div>
        );

      // 3. GENETİK EKRANI (Lab Raporu)
      case 'intergen':
        return (
           <div className="bg-white rounded-xl h-full flex flex-col border border-slate-200 shadow-xl relative overflow-hidden">
              {/* Header */}
              <div className="bg-slate-50 border-b border-slate-200 p-3 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-purple-100 rounded text-purple-600"><Dna size={16} /></div>
                      <span className="font-bold text-sm text-slate-700">Genetik Analiz Raporu</span>
                  </div>
                  <div className="text-[10px] text-slate-400">Ref: #GEN-2025-X</div>
              </div>

              <div className="flex-1 p-4 flex gap-6">
                  {/* Sol: DNA Görseli */}
                  <div className="w-1/3 bg-slate-50 rounded-lg border border-slate-100 flex flex-col items-center justify-center p-2">
                      <div className="space-y-1 w-full flex flex-col items-center">
                          {[1,2,3,4,5,6].map(i => (
                              <div key={i} className="w-12 h-2 rounded-full bg-purple-200" style={{ opacity: i % 2 === 0 ? 1 : 0.5, width: i % 2 === 0 ? '60%' : '80%' }}></div>
                          ))}
                      </div>
                      <div className="mt-4 text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">%98.4 Doğruluk</div>
                  </div>

                  {/* Sağ: Veriler */}
                  <div className="flex-1 space-y-3">
                      <div>
                          <div className="flex justify-between text-xs mb-1">
                              <span className="font-bold text-slate-700">Metabolik Risk</span>
                              <span className="text-red-500 font-bold">Yüksek</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-red-500 w-3/4"></div>
                          </div>
                      </div>
                      <div>
                          <div className="flex justify-between text-xs mb-1">
                              <span className="font-bold text-slate-700">Vitamin Emilimi</span>
                              <span className="text-green-500 font-bold">Normal</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-green-500 w-full"></div>
                          </div>
                      </div>
                      <div className="bg-blue-50 border border-blue-100 p-2 rounded text-[10px] text-blue-700 mt-2">
                          <span className="font-bold">Öneri:</span> B12 takviyesi ve düşük karbonhidratlı diyet önerilir.
                      </div>
                  </div>
              </div>
           </div>
        );

      // 4. MEDİKAL OPERASYON (Global Harita & Uçuş)
      case 'medical':
        return (
            <div className="bg-slate-900 rounded-xl h-full flex flex-col border border-slate-700 shadow-xl relative overflow-hidden">
                {/* Harita Arkaplanı */}
                <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-700 via-slate-900 to-slate-900"></div>
                    {/* Basit Noktalar */}
                    <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                    <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-green-500 rounded-full"></div>
                </div>

                {/* Üst Bar */}
                <div className="relative z-10 bg-slate-800/80 backdrop-blur p-3 border-b border-slate-700 flex justify-between items-center">
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                        <Globe size={14} className="text-blue-400"/> Global Operasyon Merkezi
                    </div>
                    <div className="flex gap-2">
                        <div className="px-2 py-0.5 bg-green-500/20 text-green-400 text-[10px] rounded border border-green-500/30">3 Aktif Uçuş</div>
                    </div>
                </div>

                {/* Liste */}
                <div className="relative z-10 p-4 space-y-3">
                    <div className="bg-slate-800/90 border border-slate-600 p-3 rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-500/20 text-blue-400 rounded"><Plane size={16} /></div>
                            <div>
                                <div className="text-xs font-bold text-white">Transfer: #FL-293</div>
                                <div className="text-[10px] text-slate-400">Londra &rarr; İstanbul</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs font-bold text-green-400">Havada</div>
                            <div className="text-[10px] text-slate-500">ETA: 2s 15dk</div>
                        </div>
                    </div>
                    <div className="bg-slate-800/50 border border-slate-700 p-3 rounded-lg flex items-center justify-between opacity-70">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-500/20 text-orange-400 rounded"><ShieldAlert size={16} /></div>
                            <div>
                                <div className="text-xs font-bold text-white">Acil Vaka: #ER-99</div>
                                <div className="text-[10px] text-slate-400">Bodrum &rarr; Merkez</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs font-bold text-orange-400">Hazırlanıyor</div>
                        </div>
                    </div>
                </div>
            </div>
        );

      // 5. KAN ALMA (Takip)
      case 'blood':
        return (
            <div className="bg-white rounded-xl h-full flex flex-col border border-slate-200 shadow-xl relative overflow-hidden">
                <div className="bg-red-50 p-3 border-b border-red-100 flex justify-between items-center">
                    <div className="text-xs font-bold text-red-700 flex items-center gap-2">
                        <Activity size={14} /> Numune Takibi
                    </div>
                    <div className="text-[10px] text-red-400">#SMP-8821</div>
                </div>
                
                <div className="flex-1 p-6 relative">
                    {/* Dikey Çizgi */}
                    <div className="absolute left-9 top-6 bottom-6 w-0.5 bg-slate-100"></div>

                    <div className="space-y-6 relative z-10">
                        {/* Adım 1 */}
                        <div className="flex items-start gap-4">
                            <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-[10px]"><CheckCircle2 size={12} /></div>
                            <div>
                                <div className="text-xs font-bold text-slate-800">Talep Alındı</div>
                                <div className="text-[10px] text-slate-400">09:30 - Sistem</div>
                            </div>
                        </div>
                        {/* Adım 2 */}
                        <div className="flex items-start gap-4">
                            <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-[10px]"><CheckCircle2 size={12} /></div>
                            <div>
                                <div className="text-xs font-bold text-slate-800">Hemşire Atandı</div>
                                <div className="text-[10px] text-slate-400">09:45 - Hemşire Zeynep K.</div>
                            </div>
                        </div>
                        {/* Adım 3 (Aktif) */}
                        <div className="flex items-start gap-4">
                            <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] animate-pulse"><ScanLine size={12} /></div>
                            <div>
                                <div className="text-xs font-bold text-blue-600">Numune Alınıyor</div>
                                <div className="text-[10px] text-blue-400">Şu an - Konumda</div>
                            </div>
                        </div>
                        {/* Adım 4 (Bekliyor) */}
                        <div className="flex items-start gap-4 opacity-40">
                            <div className="w-6 h-6 rounded-full bg-slate-200 border border-slate-300"></div>
                            <div>
                                <div className="text-xs font-bold text-slate-500">Laboratuvara Teslim</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="bg-[#EFECE3] py-24 border-t border-slate-200/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Başlık */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <span className="text-[#4A70A9] font-bold tracking-widest uppercase text-xs mb-3 block">
            Integrated Digital Ecosystem
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            {t('tagline')}
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            {t('intro')}
          </p>
        </div>

        {/* --- ANA İNTERAKTİF ALAN --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24">
            
            {/* SOL MENÜ (TABLAR) */}
            <div className="lg:col-span-4 space-y-3">
                {platforms.map((p) => (
                    <button
                        key={p.id}
                        onClick={() => setActiveTab(p.id)}
                        className={`
                            w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 border
                            ${activeTab === p.id 
                                ? 'bg-[#4A70A9] text-white border-[#4A70A9] shadow-lg scale-[1.02]' 
                                : 'bg-white text-slate-600 border-slate-100 hover:bg-white/60 hover:border-slate-300'
                            }
                        `}
                    >
                        <div className={`p-2 rounded-lg ${activeTab === p.id ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                            {p.icon}
                        </div>
                        <div>
                            <div className="font-bold text-sm md:text-base">{t(`platforms.${p.id}.title`)}</div>
                            <div className={`text-xs mt-1 line-clamp-1 ${activeTab === p.id ? 'text-blue-100' : 'text-slate-400'}`}>
                                {t(`platforms.${p.id}.desc`)}
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* SAĞ İÇERİK (MOCKUP + DETAY) */}
            <div className="lg:col-span-8 bg-white rounded-[2rem] p-8 md:p-12 shadow-xl shadow-[#4A70A9]/5 border border-slate-100 flex flex-col md:flex-row gap-10">
                
                {/* Mockup Alanı (Sol) */}
                <div className="w-full md:w-1/2 h-[350px]">
                    {renderMockup()}
                </div>

                {/* Detay Metni (Sağ) */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <div className="inline-block px-3 py-1 bg-blue-50 text-[#4A70A9] text-xs font-bold rounded-full mb-4 w-fit">
                        VERA OS v2.0
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                        {t(`platforms.${activeTab}.title`)}
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        {t(`platforms.${activeTab}.desc`)}
                    </p>
                    <ul className="space-y-3 mb-8">
                        <li className="flex items-center gap-2 text-sm text-slate-700">
                            <CheckCircle2 size={16} className="text-green-500" />
                            Premium Interface
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-700">
                            <CheckCircle2 size={16} className="text-green-500" />
                            Real-time Data Sync
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-700">
                            <CheckCircle2 size={16} className="text-green-500" />
                            Secure & Encrypted
                        </li>
                    </ul>
                    <button className="flex items-center gap-2 text-[#4A70A9] font-bold text-sm hover:gap-4 transition-all group">
                        View Platform Details <ArrowRight size={16} />
                    </button>
                </div>

            </div>
        </div>

        {/* ORTAK ÖZELLİKLER (GRID) */}
        <div className="mb-20">
            <h3 className="text-center font-bold text-slate-900 mb-8">Platform Security & Infrastructure</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {features.map((feature, i) => (
                    <div key={i} className="bg-white/50 border border-slate-200/60 p-3 rounded-lg text-center text-sm text-slate-600 font-medium hover:bg-white hover:shadow-sm transition-all cursor-default">
                        {feature}
                    </div>
                ))}
            </div>
        </div>

        {/* FLOW DIAGRAM (AKIŞ ŞEMASI) */}
        <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 hidden md:block"></div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                {['Doctor', 'Nurse', 'Lab', 'Genetics', 'Treatment', 'Dashboard'].map((step, i) => (
                    <div key={i} className="flex flex-col items-center bg-[#EFECE3] px-2">
                        <div className="w-12 h-12 bg-white rounded-full border-2 border-[#4A70A9] flex items-center justify-center text-[#4A70A9] font-bold shadow-sm mb-2 z-10">
                            {i + 1}
                        </div>
                        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{step}</span>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}