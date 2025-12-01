'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { useState, useEffect } from 'react';
import { Globe, Menu, X, ChevronDown, CalendarCheck } from 'lucide-react';

export default function Navbar() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false); // Mobil menü durumu
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Mobil dropdown durumu

  // Sayfa değişince mobil menüyü kapat
  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  }, [pathname]);

  // Çözümler Alt Menüsü
  const solutionsMenu = [
    { label: t('dropdown.why'), href: '/why-vera' },
    { label: t('dropdown.how'), href: '/how-it-works' },
    { label: t('dropdown.platform'), href: '/platform' },
    { label: t('dropdown.sectors'), href: '/sector' },
    { label: t('dropdown.outcomes'), href: '/sonuclar' },
    { label: t('dropdown.international'), href: '/international-patients' },
    { label: t('dropdown.corporate'), href: '/corporate' },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 start-0 bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* 1. SOL: LOGO */}
        <Link href="/" className="flex items-center gap-2 group z-50">
            <div className="w-9 h-9 bg-[#4A70A9] rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:bg-[#3b5d91] transition-colors">
                V
            </div>
            <div className="flex flex-col leading-none">
                <span className="text-xl font-bold text-slate-900 tracking-tight">VERA</span>
                <span className="text-xs font-serif italic text-[#4A70A9]">Premium Care</span>
            </div>
        </Link>

        {/* 2. ORTA: ANA MENÜ (Desktop) */}
        <div className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-[#4A70A9] transition-colors">
                {t('home')}
            </Link>
            <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-[#4A70A9] transition-colors">
                {t('about')}
            </Link>
            <Link href="/vera-evreni" className="text-sm font-medium text-slate-600 hover:text-[#4A70A9] transition-colors">
                {t('universe')}
            </Link>

            {/* DROPDOWN MENÜ */}
            <div className="relative group">
                <button className="flex items-center gap-1 text-sm font-medium text-slate-600 group-hover:text-[#4A70A9] transition-colors py-4">
                    {t('solutions')}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
                
                {/* Dropdown İçeriği */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="flex flex-col">
                        {solutionsMenu.map((item, index) => (
                            <Link 
                                key={index} 
                                href={item.href}
                                className="px-4 py-3 text-sm text-slate-600 hover:bg-[#F8FAFF] hover:text-[#4A70A9] rounded-lg transition-colors text-left"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <Link href="/contact" className="text-sm font-medium text-slate-600 hover:text-[#4A70A9] transition-colors">
                {t('contact')}
            </Link>
        </div>

        {/* 3. SAĞ: BUTONLAR & DİL (Desktop) */}
        <div className="hidden lg:flex items-center gap-6">
            
            {/* Dil Seçici */}
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                <Globe size={14} />
                <Link href="/" locale="en" className="hover:text-[#4A70A9] transition-colors">EN</Link>
                <span className="text-slate-300">|</span>
                <Link href="/" locale="tr" className="hover:text-[#4A70A9] transition-colors">TR</Link>
            </div>

            {/* Randevu Butonu */}
            <button className="bg-[#4A70A9] hover:bg-[#3b5d91] text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-lg shadow-[#4A70A9]/20 transition-all flex items-center gap-2">
                <CalendarCheck size={16} />
                {t('appointment')}
            </button>
        </div>

        {/* MOBİL MENÜ BUTONU */}
        <button 
            className="lg:hidden text-slate-900 z-50"
            onClick={() => setIsOpen(!isOpen)}
        >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* MOBİL MENÜ (Fullscreen Overlay) */}
      <div className={`
        fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 transition-transform duration-300 lg:hidden overflow-y-auto
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
          <div className="flex flex-col space-y-6 text-lg font-medium text-slate-800">
            <Link href="/" className="border-b border-gray-100 pb-2">{t('home')}</Link>
            <Link href="/about" className="border-b border-gray-100 pb-2">{t('about')}</Link>
            <Link href="/vera-evreni" className="border-b border-gray-100 pb-2">{t('universe')}</Link>
            
            {/* Mobil Dropdown */}
            <div>
                <button 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center justify-between w-full border-b border-gray-100 pb-2"
                >
                    {t('solutions')}
                    <ChevronDown size={18} className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`flex flex-col mt-2 pl-4 space-y-3 text-base text-slate-600 overflow-hidden transition-all duration-300 ${isDropdownOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                     {solutionsMenu.map((item, index) => (
                        <Link key={index} href={item.href} className="block py-1">
                            • {item.label}
                        </Link>
                    ))}
                </div>
            </div>

            <Link href="/contact" className="border-b border-gray-100 pb-2">{t('contact')}</Link>
          </div>

          <div className="mt-8 space-y-4">
             {/* Mobil Randevu */}
             <button className="w-full bg-[#4A70A9] text-white py-3 rounded-xl font-bold text-center">
                {t('appointment')}
             </button>

             {/* Mobil Dil */}
             <div className="flex justify-center gap-4 text-slate-500 font-bold py-4">
                <Link href="/" locale="en">English</Link>
                <span>|</span>
                <Link href="/" locale="tr">Türkçe</Link>
             </div>
          </div>
      </div>
    </nav>
  );
}