'use client';

import { useTranslations } from 'next-intl';

export default function CorporateSectors() {
  const t = useTranslations('UniversePage.cards'); // Metinleri buradan çekmeye devam edebiliriz

  // 14 ADET LOGO (Dosya isimleri birebir)
  const services = [
    { id: 'avicerna', img: '/logos/AviceRNA_Logo.png', border: 'border-purple-200' },
    { id: 'doctors', img: '/logos/VERA DOCTORS.png', border: 'border-blue-200' },
    { id: 'air', img: '/logos/VERAAirclinic.png', border: 'border-sky-200' },
    { id: 'cellular', img: '/logos/VERACellularTreatments.png', border: 'border-rose-200' },
    { id: 'genetics', img: '/logos/VERAGenetics.png', border: 'border-lime-200' },
    { id: 'group', img: '/logos/VERAHealthGroup.png', border: 'border-gray-200' },
    { id: 'intergen', img: '/logos/VERAİNTERGEN.png', border: 'border-green-200' },
    { id: 'blood', img: '/logos/VERAKanAlma.png', border: 'border-yellow-200' },
    { id: 'labs', img: '/logos/VERAlabs.png', border: 'border-indigo-200' },
    { id: 'masterclass', img: '/logos/VERAMasterclass.png', border: 'border-slate-200' },
    { id: 'medical', img: '/logos/veramedicalservices.png', border: 'border-teal-200' },
    { id: 'nurses', img: '/logos/VERANurses.png', border: 'border-red-200' },
    { id: 'obesity', img: '/logos/VERAObesity.png', border: 'border-orange-200' },
    { id: 'wellbeing', img: '/logos/VERAWellbeing.png', border: 'border-amber-200' },
  ];

  return (
    <section className="py-24 bg-white rounded-t-[3rem] -mt-10 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                VERA Premium Care Çözümleri
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
                Kurumsal ihtiyaçlarınız için sunduğumuz entegre sağlık hizmetleri.
            </p>
        </div>

        {/* 14'lü Grid Yapısı */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((item, index) => (
                <div 
                    key={index} 
                    className={`
                        group bg-white rounded-[2rem] p-6 
                        border-[2px] ${item.border}
                        hover:shadow-xl hover:-translate-y-1 
                        transition-all duration-300 flex flex-col items-center text-center
                        h-full min-h-[280px] justify-between
                    `}
                >
                    {/* LOGO ALANI - Yükseklik sabitlendi, object-contain ile sığdırıldı */}
                    <div className="h-28 w-full flex items-center justify-center p-2 mb-4">
                        <img 
                            src={item.img} 
                            alt={item.id} 
                            className="max-h-full max-w-[180px] object-contain transition-transform group-hover:scale-105"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                    </div>

                    {/* AÇIKLAMA (Başlık zaten logoda var, sadece açıklama koyuyoruz) */}
                    <div className="flex-1 flex flex-col justify-center">
                        <p className="text-sm text-slate-500 leading-relaxed font-medium">
                            {t(`${item.id}.desc`)}
                        </p>
                    </div>
                    
                    {/* Dekoratif Alt Çizgi */}
                    <div className={`w-12 h-1 rounded-full mt-4 bg-current opacity-20 ${item.border.replace('border-', 'text-')}`}></div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}