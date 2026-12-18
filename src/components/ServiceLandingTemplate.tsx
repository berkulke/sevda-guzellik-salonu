import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import { SALON_INFO, ServiceDetail, SERVICES } from '../data/salonData';
import { trackConversionEvent } from '../utils/analytics';
import { ConversionForm } from './ConversionForm';
import { SeoHead } from './SeoHead';

interface ServiceLandingTemplateProps {
  service: ServiceDetail;
}

export function ServiceLandingTemplate({ service }: ServiceLandingTemplateProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    trackConversionEvent('view_service_page', {
      service_id: service.id,
      service_title: service.shortTitle,
    });
  }, [service.id, service.shortTitle]);

  const relatedServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={service.slug}
        image={service.image}
        faqs={service.faqs}
        serviceName={service.shortTitle}
      />

      {/* 1. EDİTORYAL BÖLÜNMÜŞ HERO (#f7f4ef) */}
      <section className="bg-[#f7f4ef] pb-20 pt-10 lg:pb-28 lg:pt-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-[#6f6861]">
            <Link to="/" className="hover:text-[#1d1b19]">
              Ana Sayfa
            </Link>
            <span>/</span>
            <Link to="/hizmetler" className="hover:text-[#1d1b19]">
              Hizmetlerimiz
            </Link>
            <span>/</span>
            <span className="font-medium text-[#1d1b19]">{service.shortTitle}</span>
          </div>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
                Sevda Güzellik Salonu • {service.badge}
              </div>

              <h1 className="mt-4 font-serif text-[42px] leading-[1.05] tracking-[-0.02em] text-[#1d1b19] sm:text-[56px] lg:text-[64px]">
                {service.shortTitle}
              </h1>

              <p className="mt-5 font-serif text-[22px] leading-[1.4] text-[#432e32]">
                {service.heroTitle}
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-[1.85] text-[#6f6861]">
                {service.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#hizli-randevu"
                  className="inline-flex h-[52px] items-center gap-3 bg-[#1d1b19] px-7 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#41372e]"
                >
                  Bilgi ve Randevu
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#surec"
                  className="inline-flex h-[52px] items-center border border-[#d4cabf] bg-white px-7 text-[12px] font-semibold tracking-[0.14em] text-[#1d1b19] uppercase transition hover:border-[#1d1b19]"
                >
                  Süreci Keşfedin
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden bg-[#ebe5dc]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[4/4.2] w-full object-cover"
                />
                {/* Keskin Beyaz Editoryal Etiket Kutusu */}
                <div className="absolute bottom-6 left-6 right-6 bg-white px-6 py-4 text-center shadow-sm sm:left-10 sm:right-10">
                  <div className="text-[10px] font-semibold tracking-[0.22em] text-[#9b7c5d] uppercase">
                    {service.shortTitle}
                  </div>
                  <div className="mt-1 text-[13px] text-[#6f6861]">
                    {SALON_INFO.brandName} · {SALON_INFO.district}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PUDRA PEMBE GÜVEN ŞERİDİ (#f6e7e9) */}
      <section className="border-y border-[#edd8dc] bg-[#f6e7e9]">
        <div className="mx-auto grid max-w-[1280px] divide-y divide-[#dfbec5] px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          {[
            {
              title: 'Kişisel Değerlendirme',
              desc: 'İlk ziyaret öncesi cilt, kıl ve doku yapınız ücretsiz analiz edilir.',
            },
            {
              title: 'Planlı Seans Süreci',
              desc: 'Hedefinize göre en verimli seans aralığı ve bakım takvimi belirlenir.',
            },
            {
              title: 'Açık & Şeffaf İletişim',
              desc: 'Süreç, beklenti ve paket seçenekleri en başından net paylaşılır.',
            },
          ].map((strip) => (
            <div key={strip.title} className="py-7 md:px-7 first:md:pl-0 last:md:pr-0">
              <div className="font-serif text-[20px] text-[#432e32]">{strip.title}</div>
              <p className="mt-1.5 text-[13px] leading-[1.7] text-[#704a52]">{strip.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. GERÇEK UYGULAMA GALERİSİ (Varsa - Örn. 2 Kaş Görseli) */}
      {service.gallery && service.gallery.length > 0 && (
        <section className="border-b border-[#eee8e1] bg-[#f8f5f0] py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Salonumuzdan Gerçek Uygulamalar
            </div>
            <h2 className="mt-2 font-serif text-[30px] text-[#1d1b19] sm:text-[36px]">
              Uygulama Sonuçlarımız
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {service.gallery.map((item) => (
                <div key={item.src} className="border border-[#e8e2da] bg-white">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="border-t border-[#eee8e1] px-5 py-3.5 text-[13px] font-medium text-[#433d38]">
                    {item.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. UYGULAMAYI TANIYIN (#ffffff) */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Uygulamayı Tanıyın
            </div>
            <h2 className="mt-3 font-serif text-[36px] leading-[1.15] text-[#1d1b19] sm:text-[44px]">
              {service.overviewTitle}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#6f6861]">{service.overviewText}</p>
            <div className="mt-7 border-l-2 border-[#9b7c5d] bg-[#f8f5f0] p-5 text-[13px] leading-[1.7] text-[#6f6861]">
              Her bireyin biyolojik yanıtı farklı olduğu için kesin seans sayısı ve uygunluk
              uzman estetisyenimizin ön değerlendirmesi sonrası belirlenir.
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {service.benefits.map((b, idx) => (
              <div key={b.title} className="border border-[#e8e2da] bg-[#f8f5f0]/50 p-7">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9b7c5d]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-serif text-[22px] text-[#1d1b19]">{b.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.75] text-[#6f6861]">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KOYU PROTOKOL & TEKNOLOJİ BÖLÜMÜ (#191817) */}
      <section id="surec" className="bg-[#191817] py-24 text-white lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-8 border-b border-white/12 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-semibold tracking-[0.24em] text-[#d2b497] uppercase">
                Seans Protokolü & Konfor
              </div>
              <h2 className="mt-3 font-serif text-[36px] leading-[1.12] text-white sm:text-[48px]">
                Adım Adım Uygulama Süreci
              </h2>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-wrap gap-2">
                {service.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 border border-white/15 bg-[#242220] px-3.5 py-2 text-[11px] tracking-[0.1em] text-[#e7dfd7] uppercase"
                  >
                    <Check className="h-3 w-3 text-[#d2b497]" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step) => (
              <div key={step.step} className="border border-white/10 bg-[#242220] p-7">
                <div className="font-serif text-4xl text-[#d2b497]">{step.step}</div>
                <h3 className="mt-4 font-serif text-[22px] text-white">{step.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.75] text-[#bdb6af]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PAKET SEÇENEKLERİ (#f7f4ef) */}
      <section className="bg-[#f7f4ef] py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Seans & Paket Planlaması
            </div>
            <h2 className="mt-3 font-serif text-[36px] leading-[1.12] text-[#1d1b19] sm:text-[46px]">
              Önerilen Bakım Paketleri
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {service.packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`flex flex-col justify-between border p-8 ${
                  pkg.highlighted
                    ? 'border-[#191817] bg-[#191817] text-white'
                    : 'border-[#e8e2da] bg-white text-[#1d1b19]'
                }`}
              >
                <div>
                  <div
                    className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${
                      pkg.highlighted ? 'text-[#d2b497]' : 'text-[#9b7c5d]'
                    }`}
                  >
                    {pkg.priceNote}
                  </div>
                  <h3 className="mt-3 font-serif text-[26px]">{pkg.name}</h3>
                  <div
                    className={`mt-1 text-[13px] ${
                      pkg.highlighted ? 'text-[#bdb6af]' : 'text-[#6f6861]'
                    }`}
                  >
                    {pkg.duration}
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-current/12 pt-5 text-[14px]">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                            pkg.highlighted ? 'text-[#d2b497]' : 'text-[#9b7c5d]'
                          }`}
                        />
                        <span className={pkg.highlighted ? 'text-[#e7dfd7]' : 'text-[#433d38]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#hizli-randevu"
                  className={`mt-8 block py-4 text-center text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                    pkg.highlighted
                      ? 'bg-white text-[#191817] hover:bg-[#f6e7e9]'
                      : 'bg-[#1b1918] text-white hover:bg-[#3d3630]'
                  }`}
                >
                  Paket Bilgisi Al →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SIK SORULAN SORULAR + SAYFA İÇİ DÖNÜŞÜM FORMU (#f8f5f0) */}
      <section id="hizli-randevu" className="border-t border-[#e8e2da] bg-[#f8f5f0] py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Merak Edilenler
            </div>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.15] text-[#1d1b19] sm:text-[42px]">
              {service.shortTitle} Hakkında Sık Sorulanlar
            </h2>

            <div className="mt-8 divide-y divide-[#ddd6ce] border-t border-[#ddd6ce]">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-[20px] text-[#1d1b19]">{faq.question}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c8beb3] text-[#1d1b19]">
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-[14px] leading-[1.8] text-[#6f6861]">{faq.answer}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ConversionForm
              defaultService={service.shortTitle}
              heading={`${service.shortTitle} Randevusu`}
              subheading="Formu doldurun, uzman danışmanımız uygun saat ve paket bilgisi için hemen sizi arasın."
            />
          </div>
        </div>
      </section>

      {/* 7. İLGİLİ DİĞER UYGULAMALAR (#ffffff) */}
      <section className="border-t border-[#eee8e1] bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-end justify-between border-b border-[#eee8e1] pb-6">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.22em] text-[#9b7c5d] uppercase">
                Diğer Sayfalar
              </div>
              <h2 className="mt-1 font-serif text-[30px] text-[#1d1b19]">
                Diğer Uygulamalarımızı İnceleyin
              </h2>
            </div>
            <Link
              to="/hizmetler"
              className="hidden border-b border-[#1d1b19] pb-0.5 text-[12px] font-semibold tracking-[0.12em] text-[#1d1b19] uppercase sm:inline"
            >
              Tüm Hizmetler →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((rel) => (
              <Link key={rel.id} to={rel.slug} className="group block">
                <div className="overflow-hidden bg-[#f7f4ef]">
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 text-[10px] font-semibold tracking-[0.18em] text-[#9b7c5d] uppercase">
                  {rel.badge}
                </div>
                <h3 className="mt-1 font-serif text-[20px] text-[#1d1b19] group-hover:text-[#9b7c5d]">
                  {rel.shortTitle}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
