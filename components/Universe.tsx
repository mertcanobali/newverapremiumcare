'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';

export default function Universe() {
  const t = useTranslations('UniverseSection');
  const sliderRef = useRef<HTMLDivElement>(null);

  const cards = [
    { id: 'avicerna', img: '/logos/AviceRNA_Logo.png', border: 'border-teal-200' },
    { id: 'nurses', img: '/logos/VERANurses.png', border: 'border-rose-200' },
    { id: 'blood', img: '/logos/VERAKanAlma.png', border: 'border-amber-200' },
    { id: 'medical', img: '/logos/veramedicalservices.png', border: 'border-sky-200' },
    { id: 'doctors', img: '/logos/VERA DOCTORS.png', border: 'border-indigo-200' },
    { id: 'intergen', img: '/logos/VERAİNTERGEN.png', border: 'border-purple-200' }
  ];

  // 🔥 Infinite Auto-Scroll
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const speed = 0.7;
    let animationId: number;

    const smoothScroll = () => {
      slider.scrollLeft += speed;

      if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
        slider.scrollLeft = 0;
      }

      animationId = requestAnimationFrame(smoothScroll);
    };

    animationId = requestAnimationFrame(smoothScroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section className="bg-[#EFECE3] pt-8 pb-20 -mt-8">
      <div className="mx-auto max-w-7xl px-4">

        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            VERA Premium Care <span className="text-[#4A70A9]">Solutions</span>
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            {t('description')}
          </p>
        </div>

        {/* SLIDER */}
        <div
          ref={sliderRef}
          className={
            `
            flex overflow-x-scroll hide-scrollbar gap-6 py-4
            scroll-smooth cursor-grab active:cursor-grabbing
          `
          }
        >
          {[...cards, ...cards].map((card, index) => (
            <div
              key={index}
              className="
                min-w-[190px] max-w-[190px]     /* KÜÇÜK KART BOYUTU */
                md:min-w-[220px] md:max-w-[220px]
                lg:min-w-[260px] lg:max-w-[260px] /* Desktop'ta daha geniş kartlar */

                bg-white rounded-2xl border
                shadow-[0_6px_20px_rgba(0,0,0,0.05)]
                p-8 flex flex-col items-center text-center
                hover:shadow-xl hover:-translate-y-1
                transition-all duration-300
              "
              style={{ borderColor: card.border }}
            >
              <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#F0F4FF] mb-4">
                <Image src={card.img} alt={card.id} width={48} height={48} className="object-contain" />
              </div>

              <h3 className="text-sm font-semibold text-slate-900 mb-2">
                {t(`cards.${card.id}.title`)}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">
                {t(`cards.${card.id}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
