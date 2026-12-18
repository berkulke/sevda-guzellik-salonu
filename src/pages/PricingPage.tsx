import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ConversionForm } from '../components/ConversionForm';
import { SeoHead } from '../components/SeoHead';
import { PRICING_CATEGORIES } from '../data/salonData';

export function PricingPage() {
  return (
    <>
      <SeoHead
        title="Paket ve Fiyat Bilgileri | Sevda Güzellik Salonu"
        description="Sevda Güzellik Salonu lazer epilasyon, hydrafacial cilt bakımı, bölgesel incelme, kalıcı makyaj ve protez tırnak paket seçenekleri."
        path="/fiyat-listesi"
      />

      <section className="border-b border-[#e8e2da] bg-[#f7f4ef] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
            Şeffaf Bilgilendirme
          </div>
          <h1 className="mt-3 font-serif text-[42px] leading-[1.08] text-[#1d1b19] sm:text-[56px]">
            Hizmet Paketleri ve Seans Bilgileri
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-[#6f6861]">
            Kesin seans planı ve güncel paket fiyatlarımız ücretsiz ön görüşme ve cilt/kıl
            analizi sonrasında şeffaf biçimde sunulur.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-2">
            {PRICING_CATEGORIES.map((group) => (
              <div key={group.category} className="border border-[#e8e2da] bg-[#f8f5f0]/55 p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#ddd6ce] pb-5">
                  <h2 className="font-serif text-[26px] text-[#1d1b19]">{group.category}</h2>
                  <Link
                    to={group.slug}
                    className="inline-flex items-center gap-1 text-[12px] font-medium tracking-[0.1em] text-[#9b7c5d] uppercase hover:text-[#1d1b19]"
                  >
                    Sayfa
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-3 divide-y divide-[#e8e2da]">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-4 py-4 text-[14px]"
                    >
                      <div>
                        <div className="font-medium text-[#1d1b19]">{item.name}</div>
                        <div className="mt-0.5 text-[12px] text-[#6f6861]">
                          Ortalama Süre: {item.duration}
                        </div>
                      </div>
                      <span className="shrink-0 bg-[#f6e7e9] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#432e32] uppercase">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <ConversionForm
              heading="Kişiye Özel Paket Teklifi Alın"
              subheading="İlgilendiğiniz işlemi seçin, güncel kampanya ve seans fiyatlarımızı hemen paylaşalım."
            />
          </div>
        </div>
      </section>
    </>
  );
}
