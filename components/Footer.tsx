'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { 
  MapPin, Phone, Mail, Clock, 
  Instagram, Linkedin, Youtube, Twitter 
} from 'lucide-react';

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="bg-[#8FABD4] pt-20 pb-8 text-white border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6">
            
            {/* ÜST KISIM (4 KOLON) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                
                {/* KOLON 1: LOGO & AÇIKLAMA */}
                <div className="space-y-6">
                    <Link href="/" className="inline-block group">
                        <div className="flex flex-col leading-none">
                            <span className="text-3xl font-bold tracking-tight text-white drop-shadow-sm">VERA</span>
                            <span className="text-sm font-serif italic text-white/80">Premium Care</span>
                        </div>
                    </Link>
                    <p className="text-white/90 text-sm leading-relaxed max-w-xs">
                        {t('brandDesc')}
                    </p>
                </div>

                {/* KOLON 2: ANA SAYFALAR */}
                <div>
                    <h4 className="font-bold text-lg mb-6 text-white border-b border-white/20 pb-2 inline-block">
                        {t('titles.pages')}
                    </h4>
                    <ul className="space-y-3 text-sm text-white/90 font-medium">
                        <li><Link href="/" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('pages.home')}</Link></li>
                        <li><Link href="/about" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('pages.about')}</Link></li>
                        <li><Link href="/vera-evreni" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('pages.universe')}</Link></li>
                        <li><Link href="/contact" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('pages.contact')}</Link></li>
                        <li><Link href="/international-patients" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('pages.international')}</Link></li>
                    </ul>
                </div>

                 {/* KOLON 3: ÇÖZÜMLER (Nav ile Aynı) */}
                 <div>
                    <h4 className="font-bold text-lg mb-6 text-white border-b border-white/20 pb-2 inline-block">
                        {t('titles.solutions')}
                    </h4>
                    <ul className="space-y-3 text-sm text-white/90 font-medium">
                        <li><Link href="/neden-vera" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('solutions.why')}</Link></li>
                        <li><Link href="/nasil-calisir" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('solutions.how')}</Link></li>
                        <li><Link href="/platform" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('solutions.platform')}</Link></li>
                        <li><Link href="/hizmet-verdigimiz-sektorler" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('solutions.sectors')}</Link></li>
                        <li><Link href="/sonuclar" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('solutions.outcomes')}</Link></li>
                        <li><Link href="/kurumsal" className="hover:text-white hover:underline decoration-white/50 underline-offset-4 transition-all">{t('solutions.corporate')}</Link></li>
                    </ul>
                </div>

                 {/* KOLON 4: İLETİŞİM + SOSYAL MEDYA */}
                 <div>
                    <h4 className="font-bold text-lg mb-6 text-white border-b border-white/20 pb-2 inline-block">
                        {t('titles.contact')}
                    </h4>
                    <ul className="space-y-4 text-sm text-white/90">
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="mt-0.5 shrink-0" />
                            <span>{t('contact.address')}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={18} className="shrink-0" />
                            <span>{t('contact.phone')}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={18} className="shrink-0" />
                            <span>{t('contact.email')}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Clock size={18} className="shrink-0" />
                            <span className="font-bold bg-white/20 px-2 py-0.5 rounded text-xs">{t('contact.hours')}</span>
                        </li>
                    </ul>

                    {/* Sosyal Medya İkonları */}
                    <div className="flex gap-4 mt-8">
                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-[#8FABD4] transition-all"><Instagram size={20} /></a>
                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-[#8FABD4] transition-all"><Linkedin size={20} /></a>
                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-[#8FABD4] transition-all"><Youtube size={20} /></a>
                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-[#8FABD4] transition-all"><Twitter size={20} /></a>
                    </div>
                </div>
            </div>
            
            {/* ALT BAR (LEGAL) */}
            <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/70 gap-4">
                <p>{t('legal.copyright')}</p>
                <div className="flex flex-wrap justify-center gap-6 font-medium">
                    <Link href="/kvkk" className="hover:text-white transition-colors">{t('legal.kvkk')}</Link>
                    <Link href="/privacy" className="hover:text-white transition-colors">{t('legal.privacy')}</Link>
                    <Link href="/terms" className="hover:text-white transition-colors">{t('legal.terms')}</Link>
                    <Link href="/cookies" className="hover:text-white transition-colors">{t('legal.cookies')}</Link>
                </div>
            </div>
        </div>
    </footer>
  );
}