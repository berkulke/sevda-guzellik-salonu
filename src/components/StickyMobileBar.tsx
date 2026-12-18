import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { trackConversionEvent } from '../utils/analytics';

/**
 * Masaüstünde sol altta dairesel WhatsApp & Telefon ikonları, sağ altta keskin yukarı çık butonu;
 * mobilde ise ekran altına sabitlenmiş 50/50 keskin dönüşüm barı.
 */
export function StickyMobileBar() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Masaüstü Sol Alt İletişim Balonları */}
      <div className="fixed bottom-6 left-6 z-40 hidden flex-col gap-3 md:flex">
        <a
          href={SALON_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile Yazın"
          onClick={() => trackConversionEvent('contact_whatsapp', { source: 'floating_fab' })}
          className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#187b43] text-white shadow-lg transition hover:bg-[#126536]"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={SALON_INFO.phoneHref}
          aria-label="Telefon ile Arayın"
          onClick={() => trackConversionEvent('contact_phone', { source: 'floating_fab' })}
          className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#1d1b19] text-white shadow-lg transition hover:bg-[#41372e]"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      {/* Masaüstü Sağ Alt Keskin Yukarı Çık Butonu */}
      {showTop && (
        <button
          type="button"
          aria-label="Sayfanın başına dön"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 hidden h-11 w-11 items-center justify-center border border-[#d2b497] bg-white/95 text-[#1d1b19] shadow-sm transition hover:bg-[#1d1b19] hover:text-white md:flex cursor-pointer"
        >
          <ArrowUp className="h-4 w-4 stroke-[1.5]" />
        </button>
      )}

      {/* Mobil Alt Sabit Çift Aksiyon Barı */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#e8e2da] md:hidden">
        <a
          href={SALON_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent('contact_whatsapp', { source: 'sticky_mobile' })}
          className="flex h-12 items-center justify-center gap-2 bg-[#187b43] text-xs font-medium tracking-[0.14em] text-white uppercase"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={SALON_INFO.phoneHref}
          onClick={() => trackConversionEvent('contact_phone', { source: 'sticky_mobile' })}
          className="flex h-12 items-center justify-center gap-2 bg-[#1d1b19] text-xs font-medium tracking-[0.14em] text-white uppercase"
        >
          <Phone className="h-4 w-4" />
          Hemen Ara
        </a>
      </div>
    </>
  );
}
