import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SERVICES } from '../data/salonData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
      isActive
        ? 'text-[#1d1b19] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#1d1b19]'
        : 'text-[#1d1b19]/80 hover:text-[#9b7c5d]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#eee8e1] bg-white">
      <div className="mx-auto flex h-[84px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          aria-label="Sevda Güzellik Salonu Ana Sayfa"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Masaüstü Menü */}
        <div className="hidden items-center gap-8 lg:flex">
          <nav className="flex items-center gap-7">
            <NavLink to="/" className={navLinkClass} end>
              Ana Sayfa
            </NavLink>
            <NavLink to="/hakkimizda" className={navLinkClass}>
              Hakkımızda
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <NavLink
                to="/hizmetler"
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-1 py-2 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#1d1b19] after:absolute after:inset-x-0 after:bottom-1 after:h-[1px] after:bg-[#1d1b19]'
                      : 'text-[#1d1b19]/80 hover:text-[#9b7c5d]'
                  }`
                }
              >
                Hizmetlerimiz
                <ChevronDown className="h-3.5 w-3.5 stroke-[1.6]" />
              </NavLink>

              {servicesDropdown && (
                <div className="absolute left-0 top-full w-72 border border-[#e8e2da] bg-white p-2 shadow-[0_18px_40px_-20px_rgba(29,27,25,0.2)]">
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.id}
                      to={svc.slug}
                      onClick={() => setServicesDropdown(false)}
                      className="block border-b border-[#eee8e1] px-4 py-3 last:border-b-0 transition hover:bg-[#f7f4ef]"
                    >
                      <div className="font-serif text-[15px] text-[#1d1b19]">{svc.shortTitle}</div>
                      <div className="mt-0.5 text-[11px] tracking-wide text-[#9b7c5d]">
                        {svc.badge}
                      </div>
                    </Link>
                  ))}
                  <Link
                    to="/hizmetler"
                    onClick={() => setServicesDropdown(false)}
                    className="mt-1 block bg-[#f8f5f0] px-4 py-2.5 text-[11px] font-semibold tracking-[0.15em] text-[#1d1b19] uppercase transition hover:bg-[#f6e7e9]"
                  >
                    Tüm Uygulamalar →
                  </Link>
                </div>
              )}
            </div>

            <NavLink to="/fiyat-listesi" className={navLinkClass}>
              Paketler
            </NavLink>
            <NavLink to="/iletisim" className={navLinkClass}>
              İletişim
            </NavLink>
          </nav>

          {/* Keskin Köşeli Pudra Pembe Header CTA */}
          <Link
            to="/randevu"
            className="bg-[#f6e7e9] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-[#432e32] uppercase transition-colors hover:bg-[#1b1918] hover:text-white"
          >
            Randevu Al
          </Link>
        </div>

        {/* Minimal Mobil Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          className="inline-flex h-10 w-10 items-center justify-center text-[#1d1b19] lg:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-6 w-6 stroke-[1.5]" />
          ) : (
            <Menu className="h-6 w-6 stroke-[1.5]" />
          )}
        </button>
      </div>

      {/* Mobil Çekmece Menü */}
      {mobileOpen && (
        <div className="border-t border-[#eee8e1] bg-white px-5 py-6 lg:hidden">
          <div className="space-y-4">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium tracking-[0.14em] text-[#1d1b19] uppercase"
            >
              Ana Sayfa
            </Link>
            <Link
              to="/hakkimizda"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium tracking-[0.14em] text-[#1d1b19] uppercase"
            >
              Hakkımızda
            </Link>

            <div className="space-y-2 border-y border-[#eee8e1] py-4">
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#9b7c5d] uppercase">
                Hizmet Sayfaları
              </div>
              {SERVICES.map((svc) => (
                <Link
                  key={svc.id}
                  to={svc.slug}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 font-serif text-lg text-[#1d1b19]"
                >
                  {svc.shortTitle}
                </Link>
              ))}
              <Link
                to="/hizmetler"
                onClick={() => setMobileOpen(false)}
                className="block pt-1 text-xs font-semibold tracking-[0.14em] text-[#8a694b] uppercase"
              >
                Tüm Uygulamalar →
              </Link>
            </div>

            <Link
              to="/fiyat-listesi"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium tracking-[0.14em] text-[#1d1b19] uppercase"
            >
              Paket & Fiyatlar
            </Link>
            <Link
              to="/iletisim"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium tracking-[0.14em] text-[#1d1b19] uppercase"
            >
              İletişim
            </Link>

            <div className="pt-2">
              <Link
                to="/randevu"
                onClick={() => setMobileOpen(false)}
                className="block w-full bg-[#1b1918] py-4 text-center text-xs font-semibold tracking-[0.18em] text-white uppercase"
              >
                Randevu Oluştur →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
