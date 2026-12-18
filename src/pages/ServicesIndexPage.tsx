import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SERVICES } from '../data/salonData';

export function ServicesIndexPage() {
  return (
    <>
      <SeoHead
        title="Tüm Hizmetlerimiz | Sevda Güzellik Salonu"
        description="UMEX Plus Alexandrite Hibrit lazer epilasyon, medikal cilt bakımı, bölgesel incelme, kalıcı makyaj ve protez tırnak hizmetlerimizi inceleyin."
        path="/hizmetler"
      />

      <section className="border-b border-[#e8e2da] bg-[#f7f4ef] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
            Uygulamalarımız
          </div>
          <h1 className="mt-3 font-serif text-[42px] leading-[1.08] text-[#1d1b19] sm:text-[56px]">
            Tüm Estetik & Bakım Hizmetleri
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-[#6f6861]">
            Her uygulama alanımız için ayrı teknik bilgilendirme, süreç adımları ve randevu
            sayfalarına aşağıdan ulaşabilirsiniz.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] divide-y divide-[#eee8e1] px-5 sm:px-8 lg:px-10">
          {SERVICES.map((svc, idx) => (
            <div
              key={svc.id}
              className="grid items-center gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-12"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative overflow-hidden bg-[#f7f4ef]">
                  <img
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#1d1b19]">
                    0{idx + 1}
                  </span>
                </div>
              </div>

              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="text-[11px] font-semibold tracking-[0.22em] text-[#9b7c5d] uppercase">
                  {svc.badge}
                </div>
                <h2 className="mt-2 font-serif text-[34px] text-[#1d1b19]">{svc.shortTitle}</h2>
                <p className="mt-3 text-[15px] leading-[1.8] text-[#6f6861]">{svc.overviewText}</p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {svc.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-[13px] text-[#433d38]">
                      <Check className="h-3.5 w-3.5 text-[#9b7c5d]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to={svc.slug}
                    className="inline-flex h-12 items-center gap-2 bg-[#1b1918] px-7 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#3d3630]"
                  >
                    Sayfayı İncele
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/randevu"
                    className="inline-flex h-12 items-center border border-[#d4cabf] px-7 text-[12px] font-semibold tracking-[0.14em] text-[#1d1b19] uppercase transition hover:border-[#1d1b19]"
                  >
                    Ön Görüşme Al
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
