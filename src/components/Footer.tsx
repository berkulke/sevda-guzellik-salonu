import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SALON_INFO, SERVICES } from '../data/salonData';
import { trackConversionEvent } from '../utils/analytics';

export function Footer() {
  return (
    <footer className="bg-[#11100f] text-[#bdb6af] pb-14 md:pb-0">
      <div className="mx-auto max-w-[1280px] px-5 pt-20 pb-12 sm:px-8 lg:px-10">
        {/* Üst 4 Kolonlu Izgara */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Marka Bloğu */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <div className="font-serif text-[38px] leading-none tracking-[-1px] text-white">
                Sevda
              </div>
              <div className="mt-2 text-[10px] font-medium tracking-[4px] text-[#9b7c5d] uppercase">
                GÜZELLİK SALONU
              </div>
            </Link>
            <p className="mt-6 max-w-xs text-[14px] leading-[1.8] text-[#bdb6af]">
              Bilimsel estetik protokoller, tek kişilik steril süitler ve kişiye özel planlama ile
              zamansız bakım deneyimi.
            </p>
            <div className="mt-7">
              <Link
                to="/randevu"
                className="inline-flex items-center gap-3 border border-white/25 px-6 py-3.5 text-[12px] font-medium tracking-[0.14em] text-white uppercase transition hover:border-white hover:bg-white hover:text-[#11100f]"
              >
                Randevu Oluştur
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Keşfedin */}
          <div className="lg:col-span-2">
            <div className="text-[11px] font-semibold tracking-[0.22em] text-[#9b7c5d] uppercase">
              Keşfedin
            </div>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link to="/hakkimizda" className="transition hover:text-white">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link to="/hizmetler" className="transition hover:text-white">
                  Tüm Uygulamalar
                </Link>
              </li>
              <li>
                <Link to="/fiyat-listesi" className="transition hover:text-white">
                  Paket & Fiyatlar
                </Link>
              </li>
              <li>
                <Link to="/iletisim" className="transition hover:text-white">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Uygulamalar */}
          <div className="lg:col-span-3">
            <div className="text-[11px] font-semibold tracking-[0.22em] text-[#9b7c5d] uppercase">
              Uygulamalar
            </div>
            <ul className="mt-5 space-y-3 text-[14px]">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link to={svc.slug} className="transition hover:text-white">
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bize Ulaşın */}
          <div className="lg:col-span-3">
            <div className="text-[11px] font-semibold tracking-[0.22em] text-[#9b7c5d] uppercase">
              Bize Ulaşın
            </div>
            <ul className="mt-5 space-y-3.5 text-[14px]">
              <li className="leading-[1.7] text-[#e7dfd7]">{SALON_INFO.address}</li>
              <li>
                <a
                  href={SALON_INFO.phoneHref}
                  onClick={() => trackConversionEvent('contact_phone', { source: 'footer' })}
                  className="text-white transition hover:text-[#d2b497]"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SALON_INFO.email}`}
                  className="transition hover:text-white"
                >
                  {SALON_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('contact_whatsapp', { source: 'footer' })}
                  className="inline-flex items-center gap-1.5 border-b border-[#9b7c5d] pb-0.5 text-[#d2b497] transition hover:text-white"
                >
                  WhatsApp İletişim
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Orta İmza & Sosyal Medya Satırı */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-y border-white/12 py-8 sm:flex-row sm:items-center">
          <div>
            <div className="font-serif text-xl text-white">Güzelliğinize Özel Bir Dokunuş</div>
            <Link
              to="/iletisim"
              className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-[#d2b497] hover:text-white"
            >
              {SALON_INFO.district}’da Bizi Ziyaret Edin
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={SALON_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 text-[12px] tracking-[0.12em] text-white uppercase transition hover:border-white hover:bg-white hover:text-[#11100f]"
            >
              Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SALON_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('contact_whatsapp', { source: 'footer_social' })}
              className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 text-[12px] tracking-[0.12em] text-white uppercase transition hover:border-white hover:bg-white hover:text-[#11100f]"
            >
              WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Alt Yasal Satır */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[12px] text-[#777069] sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} {SALON_INFO.brandName}. Tüm hakları saklıdır.</div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/kvkk" className="hover:text-white">
              KVKK Aydınlatma Metni
            </Link>
            <Link to="/gizlilik-politikasi" className="hover:text-white">
              Gizlilik & Çerez Politikası
            </Link>
            <a
              href="https://berkulke.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#d2b497] hover:text-white transition"
            >
              Powered by berkulke.com ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
