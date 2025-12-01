import { useTranslations } from 'next-intl';
import { ShieldCheck, Database, FileText, Globe, Lock, Dna, Activity, CheckCircle2 } from 'lucide-react';

export default function Trust() {
  const t = useTranslations('TrustSection');

  const partners = [
    "Kızılay", "Medipol", "Okan Üniversitesi", "Intergen", "AviceRNA", "TheLifeCo"
  ];

  const features = [
    { key: 'f1', icon: <ShieldCheck /> },
    { key: 'f2', icon: <Globe /> },
    { key: 'f3', icon: <Database /> },
    { key: 'f4', icon: <Activity /> },
    { key: 'f5', icon: <Dna /> },
    { key: 'f6', icon: <Lock /> },
    { key: 'f7', icon: <FileText /> },
  ];

  return (
    // DÜZELTME 1: Arka planı kesin olarak #EFECE3 (Krem) yaptık.
    <section className="bg-[#EFECE3] py-24 relative overflow-hidden">
      
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* KATMAN 1: LOGO BAR (Partnerler) */}
        <div className="mb-16 text-center">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">
                {t('labels.trustedBy')}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 hover:opacity-100 transition-opacity duration-500">
                {partners.map((partner, i) => (
                    <span key={i} className="text-xl md:text-2xl font-bold text-gray-800 font-serif italic cursor-default">
                        {partner}
                    </span>
                ))}
            </div>
        </div>

        {/* KATMAN 2: ORTA BLOK (Glassmorphism - Aydınlık) */}
        {/* DÜZELTME 2: Kartı bg-white/60 yaptık. Koyu değil, beyazın şeffaf hali. */}
        <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2.5rem] p-8 md:p-14 shadow-2xl shadow-[#4A70A9]/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                
                {/* SOL: Başlık ve Açıklama */}
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A70A9]/10 text-[#4A70A9] text-xs font-bold uppercase mb-6">
                        <ShieldCheck size={14} />
                        Official Compliance
                    </div>
                    {/* Başlık Rengi Siyah */}
                    <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 leading-tight">
                        {t('tagline')}
                    </h2>
                    <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                        {t('description')}
                    </p>
                    <p className="text-gray-600 text-sm border-l-4 border-[#4A70A9] pl-4 italic">
                        {t('subDescription')}
                    </p>
                </div>

                {/* SAĞ: Bullet Points */}
                <div className="grid grid-cols-1 gap-4">
                    {features.map((item, index) => (
                        <div key={index} className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/50 transition-colors group">
                            <div className="mt-1 min-w-[24px] text-[#4A70A9] group-hover:scale-110 transition-transform">
                                <CheckCircle2 size={22} className="fill-[#4A70A9]/10" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-black text-sm md:text-base">
                                    {t(`features.${item.key}`)}
                                </h4>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>

        {/* KATMAN 3: SERTİFİKASYON İKONLARI (Alt Şerit - Aydınlık) */}
        {/* DÜZELTME 3: Kutular koyu değil, açık renk yapıldı. */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 md:gap-8 opacity-90">
            {/* Sertifika 1 */}
            <div className="flex items-center gap-3 bg-white/40 px-5 py-3 rounded-xl border border-white/50 shadow-sm">
                <Lock className="text-[#4A70A9]" size={20} />
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-gray-500 font-bold">Data Security</span>
                    <span className="text-xs font-bold text-black">ISO 27001</span>
                </div>
            </div>
            {/* Sertifika 2 */}
            <div className="flex items-center gap-3 bg-white/40 px-5 py-3 rounded-xl border border-white/50 shadow-sm">
                <ShieldCheck className="text-[#4A70A9]" size={20} />
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-gray-500 font-bold">Privacy</span>
                    <span className="text-xs font-bold text-black">GDPR / KVKK</span>
                </div>
            </div>
            {/* Sertifika 3 */}
            <div className="flex items-center gap-3 bg-white/40 px-5 py-3 rounded-xl border border-white/50 shadow-sm">
                <Activity className="text-[#4A70A9]" size={20} />
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-gray-500 font-bold">Integration</span>
                    <span className="text-xs font-bold text-black">E-Nabız / Medula</span>
                </div>
            </div>
             {/* Sertifika 4 */}
             <div className="flex items-center gap-3 bg-white/40 px-5 py-3 rounded-xl border border-white/50 shadow-sm">
                <Globe className="text-[#4A70A9]" size={20} />
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-gray-500 font-bold">Approved By</span>
                    <span className="text-xs font-bold text-black">Ministry of Health</span>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
}