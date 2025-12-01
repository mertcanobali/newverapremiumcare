'use client';

import { useTranslations } from 'next-intl';
import { 
  Building2, Stethoscope, Microscope, Pill, Plane, Briefcase, Landmark, HeartHandshake, Globe 
} from 'lucide-react';

export default function AllSectors() {
  const t = useTranslations('SectorsPage.list');

  const sectors = [
    { key: 'hospitals', icon: <Building2 size={32} />, color: 'text-blue-600 bg-blue-50' },
    { key: 'clinics', icon: <Stethoscope size={32} />, color: 'text-emerald-600 bg-emerald-50' },
    { key: 'labs', icon: <Microscope size={32} />, color: 'text-purple-600 bg-purple-50' },
    { key: 'pharmacies', icon: <Pill size={32} />, color: 'text-red-600 bg-red-50' },
    { key: 'tourism', icon: <Globe size={32} />, color: 'text-sky-600 bg-sky-50' },
    { key: 'airlines', icon: <Plane size={32} />, color: 'text-indigo-600 bg-indigo-50' },
    { key: 'companies', icon: <Briefcase size={32} />, color: 'text-amber-600 bg-amber-50' },
    { key: 'public', icon: <Landmark size={32} />, color: 'text-slate-600 bg-slate-100' },
    { key: 'ngos', icon: <HeartHandshake size={32} />, color: 'text-rose-600 bg-rose-50' },
  ];

  return (
    <section className="py-24 bg-white rounded-t-[3rem] -mt-10 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((item, index) => (
                <div 
                    key={index} 
                    className="group p-8 rounded-[2rem] border border-slate-100 bg-white hover:shadow-xl hover:border-blue-100 hover:-translate-y-2 transition-all duration-300"
                >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
                        {item.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#4A70A9] transition-colors">
                        {t(`${item.key}.title`)}
                    </h3>
                    
                    <p className="text-slate-600 text-sm leading-relaxed">
                        {t(`${item.key}.desc`)}
                    </p>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}