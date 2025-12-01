'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Send, ArrowRight } from 'lucide-react';

export default function ContactForm() {
  const t = useTranslations('ContactPage');

  return (
    <section className="pb-24 bg-[#EFECE3]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* SOL: İLETİŞİM KARTLARI */}
            <div className="lg:col-span-1 space-y-6">
                
                {/* Adres Kartı */}
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 mb-1">{t('info.address')}</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">{t('info.address_desc')}</p>
                    </div>
                </div>

                {/* Telefon Kartı */}
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                        <Phone size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 mb-1">{t('info.phone')}</h4>
                        <p className="text-sm text-slate-600 font-medium">+90 (212) 555 0123</p>
                        <p className="text-xs text-slate-400 mt-1">7/24 Destek Hattı</p>
                    </div>
                </div>

                {/* E-posta Kartı */}
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-start gap-4 hover:-translate-y-1 transition-transform">
                    <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                        <Mail size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 mb-1">{t('info.email')}</h4>
                        <p className="text-sm text-slate-600">info@verapremiumcare.com</p>
                    </div>
                </div>

            </div>

            {/* SAĞ: FORM ALANI */}
            <div className="lg:col-span-2">
                <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-[#4A70A9]/5 border border-slate-100">
                    <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                        {t('form.title')} <ArrowRight className="text-[#4A70A9]" />
                    </h3>
                    
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">{t('form.name')}</label>
                                <input type="text" className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#4A70A9] transition-colors placeholder:text-slate-400" placeholder="Adınız Soyadınız" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">{t('form.phone')}</label>
                                <input type="text" className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#4A70A9] transition-colors placeholder:text-slate-400" placeholder="+90 555..." />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">{t('form.email')}</label>
                                <input type="email" className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#4A70A9] transition-colors placeholder:text-slate-400" placeholder="ornek@mail.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">{t('form.subject')}</label>
                                <select className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#4A70A9] transition-colors text-slate-600 cursor-pointer appearance-none">
                                    <option>{t('form.subjects.general')}</option>
                                    <option>{t('form.subjects.appointment')}</option>
                                    <option>{t('form.subjects.international')}</option>
                                    <option>{t('form.subjects.corporate')}</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">{t('form.message')}</label>
                            <textarea rows={5} className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#4A70A9] transition-colors placeholder:text-slate-400 resize-none" placeholder="Mesajınızı buraya yazabilirsiniz..."></textarea>
                        </div>

                        <button type="submit" className="w-full bg-[#4A70A9] hover:bg-[#3b5d91] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                            {t('form.btn')}
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>

        </div>

      </div>
    </section>
  );
}