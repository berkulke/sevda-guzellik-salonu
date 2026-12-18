import { FormEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Eye,
  Feather,
  Heart,
  Minus,
  Plus,
  Shield,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import {
  GOOGLE_REVIEWS,
  ReviewItem,
  SALON_INFO,
  SERVICES,
  WEBSITE_REVIEWS,
} from '../data/salonData';
import { trackConversionEvent } from '../utils/analytics';

const QUICK_SERVICES = [
  { label: 'UMEX Plus Alexandrite', to: '/lazer-epilasyon', icon: Sun },
  { label: 'Microblading Kıl Tekniği', to: '/kalici-makyaj', icon: Eye },
  { label: 'Kirpik Lifting', to: '/kirpik-ve-kas-tasarimi', icon: Eye },
  { label: 'İpek Kirpik', to: '/kirpik-ve-kas-tasarimi', icon: Sparkles },
  { label: 'Kaş Laminasyonu', to: '/kirpik-ve-kas-tasarimi', icon: Feather },
  { label: 'Keratin Botox', to: '/kirpik-ve-kas-tasarimi', icon: Droplets },
  { label: 'Protez Tırnak', to: '/protez-tirnak', icon: Feather },
  { label: 'El & Ayak Bakımı', to: '/protez-tirnak', icon: Heart },
  { label: 'Bölgesel İncelme', to: '/bolgesel-incelme', icon: Heart },
  { label: 'EMS · G9 · Hobraz', to: '/bolgesel-incelme', icon: Shield },
  { label: 'Çatlak Uygulamaları', to: '/bolgesel-incelme', icon: Sparkles },
  { label: 'Dudak Renklendirme', to: '/kalici-makyaj', icon: Heart },
  { label: 'Dövme Silme', to: '/kalici-makyaj', icon: Shield },
  { label: 'Medikal Cilt Bakımı', to: '/cilt-bakimi', icon: Droplets },
];

const HOME_FAQS = [
  {
    q: 'Uygulama öncesi ücretsiz analiz ve ön görüşme yapıyor musunuz?',
    a: 'Evet. Sevda Güzellik Salonu’nda lazer epilasyon, cilt bakımı ve bölgesel incelme öncesinde cilt yapınız ve beklentileriniz ücretsiz olarak değerlendirilir; size özel en doğru planlama oluşturulur.',
  },
  {
    q: 'UMEX Plus Alexandrite Hibrit lazer dört mevsim uygulanabilir mi?',
    a: 'Soğuk hava üflemeli başlık teknolojisine sahip UMEX Plus Alexandrite Hibrit sistemimiz cilt yüzeyini koruyarak yaz ayları dahil dört mevsim boyunca konforlu uygulama imkânı sunar. Yoğun güneş yanığı olmaması ve düzenli güneş koruyucu kullanımı önerilir.',
  },
  {
    q: 'Salonunuzda hijyen ve sterilizasyon nasıl sağlanıyor?',
    a: 'Tüm işlemler tek kişilik özel süitlerde gerçekleştirilir. Manikür ve bakım ekipmanları her misafirimiz sonrası otoklav cihazında sterilize edilip tek kullanımlık poşetlerde yanınızda açılır.',
  },
  {
    q: 'Kalıcı makyaj işlemleri doğal durur mu?',
    a: 'Altın oran yüz ölçümü ve cilt alt tonunuza uyumlu organik pigmentler sayesinde abartılı değil; yüz ifadenizi tazeleyen son derece doğal sonuçlar hedeflenir. Ön çizim onayınız olmadan işleme başlanmaz.',
  },
  {
    q: 'Randevu saatimi değiştirmek istersem ne yapmalıyım?',
    a: 'Planlanan randevu saatinizden en az 24 saat önce telefon veya WhatsApp hattımız üzerinden bize ulaşarak gün ve saat değişikliğinizi kolayca yapabilirsiniz.',
  },
  {
    q: 'Seans paketlerinde ödeme seçenekleriniz nelerdir?',
    a: 'Tek seanslık uygulamaların yanı sıra kombine paketlerde nakit ve kredi kartına taksit imkânlarımız mevcuttur. Tüm fiyat ve seans detayları ön görüşmede şeffaf biçimde paylaşılır.',
  },
];

export function HomePage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [websiteReviews, setWebsiteReviews] = useState<ReviewItem[]>(WEBSITE_REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewService, setReviewService] = useState(SERVICES[0].shortTitle);
  const [reviewText, setReviewText] = useState('');

  const handleAddReview = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;
    setWebsiteReviews((prev) => [
      {
        name: reviewName.trim(),
        service: reviewService,
        quote: reviewText.trim(),
        rating: 5,
        date: 'Az önce • Web Sitesi',
        source: 'website',
      },
      ...prev,
    ]);
    setReviewName('');
    setReviewText('');
    setShowReviewForm(false);
  };

  const heroSlides = [
    {
      image: '/images/hero-sevda.jpg',
      alt: 'Sevda Güzellik Salonu kurucu portresi ve traverten mimarisi',
      objectClass: 'object-[70%_center] sm:object-center',
    },
    {
      image: '/images/salon-lounge.jpg',
      alt: 'Sevda Güzellik Salonu traverten ve ahşap detaylı lüks karşılama alanı',
      objectClass: 'object-center',
    },
  ];

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const offset = dir === 'left' ? -380 : 380;
    carouselRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Sevda Güzellik Salonu Gaziantep | UMEX Plus Lazer & Cilt Bakımı"
        description="Sevda Güzellik Salonu (Şahinbey / Gaziantep): UMEX Plus Alexandrite Hibrit soğuk hava üflemeli lazer epilasyon, medikal cilt bakımı, bölgesel incelme, kalıcı makyaj ve tırnak tasarımı."
        path="/"
        faqs={HOME_FAQS.map((item) => ({ question: item.q, answer: item.a }))}
      />

      {/* 1. FULL-BLEED MİMARİ HERO */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-[#191817]">
        <img
          src={heroSlides[heroSlide].image}
          alt={heroSlides[heroSlide].alt}
          className={`absolute inset-0 h-full w-full object-cover opacity-90 hero-kenburns ${heroSlides[heroSlide].objectClass}`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#191817]/82 via-[#191817]/40 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-24 sm:px-8 lg:px-10">
          <div className="max-w-[650px]">
            <div className="text-[11px] font-semibold tracking-[0.28em] text-[#e7dfd7] uppercase">
              Sevda Güzellik Salonu • {SALON_INFO.district}
            </div>

            <h1 className="mt-5 font-serif text-[44px] leading-[1.04] tracking-[-0.02em] text-white sm:text-[58px] lg:text-[72px]">
              Güzelliğinize Özel <br />
              Bir Dokunuş
            </h1>

            <p className="mt-6 max-w-[540px] text-[16px] leading-[1.75] text-[#e7dfd7]/95 sm:text-[18px]">
              Cilt bakımı, UMEX Plus Alexandrite Hibrit lazer epilasyon, bölgesel incelme ve kalıcı
              makyaj uygulamalarında kişiye özel çözümlerle kendinizi daha iyi hissedin.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/randevu"
                className="inline-flex h-[54px] items-center justify-center border border-[#1b1918] bg-[#1b1918] px-8 text-[13px] font-semibold tracking-[0.06em] text-white transition hover:bg-white hover:text-[#1b1918]"
              >
                Randevu Al
              </Link>
              <Link
                to="/hizmetler"
                className="inline-flex h-[54px] items-center justify-center border border-white px-8 text-[13px] font-semibold tracking-[0.06em] text-white transition hover:bg-white hover:text-[#1b1918]"
              >
                Hizmetleri Keşfet
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Slide Geçiş Kontrolü */}
        <div className="absolute bottom-7 right-8 z-10 flex items-center gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Görsel ${idx + 1}`}
              onClick={() => setHeroSlide(idx)}
              className={`h-[2px] transition-all cursor-pointer ${
                heroSlide === idx ? 'w-10 bg-white' : 'w-5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. PUDRA PEMBE HIZLI HİZMET NAVİGATÖRÜ (#f6e7e9) */}
      <section className="border-y border-[#ead4d8] bg-[#f6e7e9] py-12 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.24em] text-[#95606c] uppercase">
                Uygulamalarımız
              </div>
              <h2 className="mt-2 font-serif text-[32px] leading-[1.15] text-[#432e32] sm:text-[40px]">
                Size Özel Bakım & Güzellik
              </h2>
              <p className="mt-2 max-w-xl text-[14px] text-[#704a52]">
                Güzellik ve bakım ihtiyaçlarınıza yönelik her biri kendi sayfasında detaylandırılmış
                uygulamalarımızı keşfedin.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Sola kaydır"
                onClick={() => scrollCarousel('left')}
                className="flex h-10 w-10 items-center justify-center border border-[#d5b5bc] bg-white/80 text-[#432e32] transition hover:bg-[#432e32] hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 stroke-[1.5]" />
              </button>
              <button
                type="button"
                aria-label="Sağa kaydır"
                onClick={() => scrollCarousel('right')}
                className="flex h-10 w-10 items-center justify-center border border-[#d5b5bc] bg-white/80 text-[#432e32] transition hover:bg-[#432e32] hover:text-white cursor-pointer"
              >
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="no-scrollbar mt-8 flex gap-4 overflow-x-auto pb-2"
          >
            {QUICK_SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="group flex min-w-[186px] flex-col items-center border border-[#ead4d8] bg-white px-5 py-7 text-center transition hover:border-[#95606c]"
                >
                  <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border border-[#ead4d8] p-1">
                    <div className="flex h-full w-full items-center justify-center rounded-full border border-[#ead4d8] bg-[#fdf9fa] text-[#704a52] transition group-hover:bg-[#f6e7e9]">
                      <Icon className="h-5 w-5 stroke-[1.5]" />
                    </div>
                  </div>
                  <div className="mt-4 text-[13px] font-medium text-[#432e32] group-hover:text-[#95606c]">
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. NUMARALANDIRILMIŞ EDİTORYAL HİZMETLER IZGARASI (#f7f4ef) */}
      <section className="bg-[#f7f4ef] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-8 border-b border-[#e8e2da] pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
                Uygulamalarımız
              </div>
              <h2 className="mt-3 font-serif text-[36px] leading-[1.12] text-[#1d1b19] sm:text-[50px]">
                Güzelliğinize Özel <br className="hidden sm:inline" />
                Profesyonel Uygulamalar
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.8] text-[#6f6861]">
                Her konuyu ayrıntılı inceleyebilmeniz için her uygulamaya özel teknik bilgi, seans
                süreci ve randevu sayfası oluşturduk.
              </p>
              <Link
                to="/hizmetler"
                className="mt-5 inline-flex items-center gap-2 border-b border-[#1d1b19] pb-1 text-[13px] font-medium text-[#1d1b19] transition hover:text-[#9b7c5d] hover:border-[#9b7c5d]"
              >
                Tüm Uygulamaları Keşfet
                <span>→</span>
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {SERVICES.map((svc, idx) => (
              <Link key={svc.id} to={svc.slug} className="group block">
                <div className="relative overflow-hidden bg-[#ebe5dc]">
                  <img
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="aspect-[4/4.3] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#1d1b19]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-[28px] leading-[1.2] text-[#1d1b19] transition group-hover:text-[#9b7c5d]">
                  {svc.shortTitle}
                </h3>
                <p className="mt-2.5 line-clamp-2 text-[15px] leading-[1.7] text-[#6f6861]">
                  {svc.heroSubtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1d1b19]">
                  İncele
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HAKKIMIZDA / SALON YAKLAŞIMI (#ffffff) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="relative lg:col-span-6">
            <img
              src="/images/sevda-kurucu.jpg"
              alt="Sevda Güzellik Salonu kurucusu ve estetik uzmanı portresi"
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <div className="absolute bottom-6 left-6 bg-white px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#1d1b19] uppercase shadow-sm">
              Sevda · Kurucu & Uzman Estetisyen
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Sevda Güzellik Salonu
            </div>
            <h2 className="mt-3 font-serif text-[36px] leading-[1.12] text-[#1d1b19] sm:text-[50px]">
              Güzelliğe Kişiye Özel Bir Yaklaşım
            </h2>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#6f6861]">
              {SALON_INFO.experienceYears} yıllık tecrübemizle; her misafirimizin cilt yapısını,
              ihtiyaçlarını ve beklentilerini dikkatle dinliyoruz. Tek tip hazır kalıplar yerine
              güvenli, steril ve uzun vadeli memnuniyet sağlayan protokoller tasarlıyoruz.
            </p>

            <div className="mt-8 divide-y divide-[#eee8e1] border-y border-[#eee8e1]">
              {[
                {
                  num: '01',
                  title: 'Kişiye Özel Planlama',
                  desc: 'Her uygulama öncesi ücretsiz cilt, kıl ve doku değerlendirmesi.',
                },
                {
                  num: '02',
                  title: 'Modern Teknolojiler',
                  desc: 'CE & FDA onaylı cihazlar ve sertifikalı dermokozmetik aktifler.',
                },
                {
                  num: '03',
                  title: 'Özenli Deneyim',
                  desc: 'Tek kişilik steril süitler ve tam vaktinde başlayan randevular.',
                },
              ].map((row) => (
                <div key={row.num} className="flex items-start gap-6 py-5">
                  <span className="pt-1 text-[11px] font-semibold tracking-[0.12em] text-[#9b7c5d]">
                    {row.num}
                  </span>
                  <div>
                    <div className="font-serif text-[20px] text-[#1d1b19]">{row.title}</div>
                    <p className="mt-1 text-[14px] text-[#6f6861]">{row.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <Link
                to="/hakkimizda"
                className="inline-flex h-12 items-center gap-3 bg-[#1b1918] px-7 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#3d3630]"
              >
                Hikâyemizi Keşfet
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. KOYU VİTRİN BÖLÜMÜ: AYRINTILARDA ÖZEN (#191817) */}
      <section className="bg-[#191817] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-[11px] font-semibold tracking-[0.24em] text-[#d2b497] uppercase">
                Daha Fazlasını Keşfedin
              </div>
              <h2 className="mt-3 font-serif text-[36px] leading-[1.12] text-white sm:text-[50px]">
                Ayrıntılarda Özen. <br />
                Size Özel Seçenekler.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[15px] leading-[1.8] text-[#bdb6af]">
                Altın oran kaş tasarımından medikal cilt yenilemeye, otoklav sterilizasyonlu
                tırnak stüdyomuzdan bölgesel şekillendirmeye kadar her detayı size özel planlıyoruz.
              </p>
            </div>
          </div>

          {/* Öne Çıkan Yatay Koyu Kart (İki Gerçek Kaş Görseli) */}
          <div className="mt-14 grid border border-white/10 bg-[#242220] lg:grid-cols-12">
            <div className="relative grid grid-cols-2 gap-1 bg-[#191817] lg:col-span-5">
              <div className="relative min-h-[260px] overflow-hidden">
                <img
                  src="/images/microblading-1.jpg"
                  alt="Microblading kıl tekniği kaş uygulama 1"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative min-h-[260px] overflow-hidden">
                <img
                  src="/images/microblading-2.jpg"
                  alt="Microblading kıl tekniği kaş uygulama 2"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#191817]/85 to-transparent px-5 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#e7dfd7] uppercase">
                Gerçek Microblading Uygulamalarımız
              </div>
            </div>

            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
              <div>
                <div className="text-[11px] tracking-[0.16em] text-[#9b7c5d]">01 / 04</div>
                <div className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-[#d2b497] uppercase">
                  Microblading • Dudak • Dövme Silme
                </div>
                <h3 className="mt-2 font-serif text-[32px] text-white sm:text-[38px]">
                  Microblading Kıl Tekniği Kaş
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-[#bdb6af]">
                  Yüz anatominize uygun altın oran ölçümü ile çizilen doğal kıl tekniği kaş,
                  dudak renklendirme ve profesyonel dövme silme uygulamaları.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  to="/kalici-makyaj"
                  className="inline-flex h-12 items-center gap-3 bg-white px-7 text-[12px] font-semibold tracking-[0.14em] text-[#191817] uppercase transition hover:bg-[#f6e7e9]"
                >
                  Uygulamaları İncele
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Alt 3 Koyu Kart */}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Kirpik Lifting & Keratin Botox',
                desc: 'Kirpik lifting, ipek kirpik ve kaş laminasyonu ile doğal kıvrım ve hacim.',
                to: '/kirpik-ve-kas-tasarimi',
                tag: 'KİRPiK & KAŞ STÜDYOSU',
                image: '/images/ipek-kirpik-1.jpg',
              },
              {
                title: 'Protez Tırnak & El-Ayak Bakımı',
                desc: 'Otoklav sterilizasyonlu protez tırnak, kalıcı oje ve el-ayak bakımı.',
                to: '/protez-tirnak',
                tag: 'TIRNAK BAKIMI',
                image: '/images/protez-tirnak.jpg',
              },
              {
                title: 'EMS · G9 · Hobraz & Çatlak',
                desc: 'Kas sıkılaşması, selülit toparlanması ve çatlak uygulamaları.',
                to: '/bolgesel-incelme',
                tag: 'BÖLGESEL İNCELME',
                image: '/images/bolgesel-incelme.jpg',
              },
            ].map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group flex flex-col justify-between overflow-hidden border border-white/10 bg-[#242220] transition hover:bg-[#2d2a27]"
              >
                <div>
                  <div className="overflow-hidden bg-[#191817]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="aspect-[16/10] w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                  <div className="p-7 pb-0">
                    <div className="text-[10px] font-semibold tracking-[0.22em] text-[#d2b497] uppercase">
                      {card.tag}
                    </div>
                    <h3 className="mt-3 font-serif text-[26px] text-white">{card.title}</h3>
                    <p className="mt-2.5 text-[14px] leading-[1.7] text-[#bdb6af]">{card.desc}</p>
                  </div>
                </div>
                <div className="mx-7 mb-7 mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-[12px] font-medium text-white">
                  <span>İncele</span>
                  <ArrowUpRight className="h-4 w-4 text-[#d2b497] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEDEN SEVDA GÜZELLİK? (#f8f5f0) */}
      <section className="bg-[#f8f5f0] py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Neden Sevda Güzellik?
            </div>
            <h2 className="mt-3 font-serif text-[36px] leading-[1.12] text-[#1d1b19] sm:text-[50px]">
              Güven Veren Bir Bakım Deneyimi
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#6f6861]">
              {SALON_INFO.brandName}, {SALON_INFO.district}’da profesyonel estetik uygulamalarını
              kişiye özel yaklaşım, modern teknoloji ve hijyen standartlarıyla bir araya getirir.
            </p>
          </div>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="relative overflow-hidden bg-[#ebe5dc]">
                <img
                  src="/images/salon-lounge.jpg"
                  alt="Sevda Güzellik Salonu karşılama ve bakım alanı"
                  className="aspect-[4/4.6] w-full object-cover"
                />
                <div className="border-t border-[#e8e2da] bg-white px-5 py-3.5 text-[12px] tracking-wide text-[#6f6861]">
                  Sevda Güzellik Salonu · {SALON_INFO.district}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#ddd6ce] border-t border-[#ddd6ce]">
                {[
                  {
                    num: '01',
                    title: 'Kişiye Özel Yaklaşım',
                    desc: 'Her danışanın cilt tipi, hassasiyeti ve hedefleri farklıdır. Uygulama süreçlerini bu ihtiyaçlara göre planlıyor, kişiselleştirilmiş bir deneyim sunuyoruz.',
                  },
                  {
                    num: '02',
                    title: 'Modern & Onaylı Teknolojiler',
                    desc: 'Düzenli kalibre edilen CE/FDA onaylı cihazlar ve dermatolojik testlerden geçmiş profesyonel ürünlerle güvenli bir bakım zemini kuruyoruz.',
                  },
                  {
                    num: '03',
                    title: 'Otoklav & Tek Kişilik Süit Hijyeni',
                    desc: 'Bekleme karmaşası olmadan randevu saatinizde doğrudan sterilize edilmiş tek kişilik süitinize alınırsınız.',
                  },
                  {
                    num: '04',
                    title: 'Şeffaf İletişim & Takip',
                    desc: 'İşlem öncesi olası seans sayısı, bakım kuralları ve paket ücretleri net şekilde paylaşılır; süreç boyunca yanınızda olunur.',
                  },
                ].map((pillar) => (
                  <div key={pillar.num} className="grid gap-3 py-8 sm:grid-cols-12">
                    <div className="text-[11px] font-semibold tracking-[0.16em] text-[#9b7c5d] sm:col-span-2">
                      {pillar.num}
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-serif text-[26px] text-[#1d1b19]">{pillar.title}</h3>
                      <p className="mt-2.5 text-[15px] leading-[1.8] text-[#6f6861]">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Koyu Çağrı Kutusu */}
              <div className="mt-6 flex flex-col items-start justify-between gap-6 bg-[#191817] p-8 text-white sm:flex-row sm:items-center">
                <div className="font-serif text-[22px] leading-[1.3]">
                  Hangi uygulamanın size uygun olduğunu birlikte belirleyelim.
                </div>
                <Link
                  to="/randevu"
                  className="inline-flex h-12 shrink-0 items-center gap-3 bg-white px-6 text-[12px] font-semibold tracking-[0.14em] text-[#191817] uppercase transition hover:bg-[#f6e7e9]"
                >
                  Randevu Oluştur
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MÜŞTERİ MEMNUNİYETİ: GOOGLE & WEB SİTESİ YORUMLARI (#ffffff) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
                Müşteri Memnuniyeti & Yorumlar
              </div>
              <h2 className="mt-3 font-serif text-[36px] leading-[1.12] text-[#1d1b19] sm:text-[50px]">
                Google & Danışan Yorumları
              </h2>
            </div>
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border border-[#e8e2da] bg-[#f8f5f0] p-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ddd6ce] bg-white font-serif text-lg font-semibold text-[#1d1b19]">
                    G
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-xl text-[#1d1b19]">{SALON_INFO.rating}</span>
                      <div className="flex gap-0.5 text-[#d49b27]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <div className="text-[12px] text-[#6f6861]">
                      Google İşletme Puanı · {SALON_INFO.reviewCount} Değerlendirme
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((prev) => !prev)}
                  className="bg-[#1b1918] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#3d3630] cursor-pointer"
                >
                  {showReviewForm ? 'Formu Kapat' : 'Yorum Bırak'}
                </button>
              </div>
            </div>
          </div>

          {/* İnteraktif Web Sitesi Yorum Ekleme Kutusu */}
          {showReviewForm && (
            <form
              onSubmit={handleAddReview}
              className="mt-8 border border-[#e8e2da] bg-[#f8f5f0] p-7 sm:p-8"
            >
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#9b7c5d] uppercase">
                Deneyiminizi Paylaşın
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="Adınız Soyadınız (Örn. Ayşe K.)"
                  className="h-11 border border-[#ddd6ce] bg-white px-4 text-[14px] text-[#1d1b19] focus:border-[#1d1b19] focus:outline-none"
                />
                <select
                  value={reviewService}
                  onChange={(e) => setReviewService(e.target.value)}
                  className="h-11 border border-[#ddd6ce] bg-white px-4 text-[14px] text-[#1d1b19] focus:border-[#1d1b19] focus:outline-none"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.shortTitle}>
                      {s.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={3}
                required
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Sevda Güzellik Salonu deneyiminizi kısaca paylaşın..."
                className="mt-4 w-full border border-[#ddd6ce] bg-white p-4 text-[14px] text-[#1d1b19] focus:border-[#1d1b19] focus:outline-none"
              />
              <button
                type="submit"
                className="mt-4 bg-[#1b1918] px-7 py-3 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition hover:bg-[#3d3630] cursor-pointer"
              >
                Yorumu Yayınla →
              </button>
            </form>
          )}

          {/* 1. Alt Bölüm: Google Doğrulanmış Yorumlar */}
          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between border-b border-[#eee8e1] pb-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#1d1b19] uppercase">
                Google Müşteri Yorumları
              </span>
              <span className="text-[12px] text-[#6f6861]">Gaziantep · Doğrulanmış Ziyaretler</span>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {GOOGLE_REVIEWS.map((t) => (
                <div
                  key={t.name}
                  className="flex flex-col justify-between border border-[#e8e2da] bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f8f5f0] font-serif text-xs font-semibold text-[#1d1b19] border border-[#e8e2da]">
                          G
                        </span>
                        <span className="text-[11px] font-medium text-[#6f6861]">{t.date}</span>
                      </div>
                      <div className="flex gap-0.5 text-[#d49b27]">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-5 text-[15px] leading-[1.8] text-[#211f1c]">“{t.quote}”</p>
                  </div>
                  <div className="mt-7 border-t border-[#eee8e1] pt-4">
                    <div className="font-serif text-[18px] text-[#1d1b19]">{t.name}</div>
                    <div className="mt-0.5 text-[12px] tracking-wide text-[#9b7c5d]">{t.service}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Alt Bölüm: Web Sitesi Müşteri Yorumları */}
          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between border-b border-[#eee8e1] pb-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#1d1b19] uppercase">
                Web Sitesi Danışan Memnuniyeti
              </span>
              <span className="text-[12px] text-[#6f6861]">Öne Çıkan Görüşler</span>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {websiteReviews.map((t) => (
                <div
                  key={`${t.name}-${t.date}`}
                  className="flex flex-col justify-between border border-[#eee7df] bg-[#f8f5f0] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-4xl leading-none text-[#c8b29b]">“</span>
                      <div className="flex gap-1 text-[#9b7c5d]">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-4 text-[15px] leading-[1.8] text-[#211f1c]">{t.quote}</p>
                  </div>
                  <div className="mt-7 border-t border-[#e8e2da] pt-4">
                    <div className="font-serif text-[18px] text-[#1d1b19]">{t.name}</div>
                    <div className="mt-0.5 text-[12px] tracking-wide text-[#9b7c5d]">{t.service}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alt Güven Şeridi */}
          <div className="mt-10 grid divide-y divide-white/10 bg-[#191817] text-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              { num: '01', text: 'Kişiye Özel Yaklaşım' },
              { num: '02', text: 'Özenli Uygulama Süreci' },
              { num: '03', text: 'Konforlu Salon Deneyimi' },
            ].map((b) => (
              <div key={b.num} className="flex items-center gap-4 px-7 py-5">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#d2b497]">
                  {b.num}
                </span>
                <span className="font-serif text-[18px]">{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SIK SORULAN SORULAR (#f8f5f0) */}
      <section className="bg-[#f8f5f0] py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Merak Ettikleriniz
            </div>
            <h2 className="mt-3 font-serif text-[36px] leading-[1.12] text-[#1d1b19] sm:text-[46px]">
              Güzellik ve Bakım Hakkında Sık Sorulanlar
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#6f6861]">
              Uygulama süreçleri, randevu ve hijyen standartlarımız hakkında en çok sorulan soruları
              sizin için derledik.
            </p>

            <div className="mt-8 bg-[#191817] p-7 text-white">
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#d2b497] uppercase">
                Aradığınız Cevabı Bulamadınız mı?
              </div>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#bdb6af]">
                Uzman danışmanlarımıza doğrudan ulaşarak detaylı bilgi alabilirsiniz.
              </p>
              <Link
                to="/iletisim"
                className="mt-5 inline-flex items-center gap-2 border-b border-white pb-1 text-[12px] font-semibold tracking-[0.14em] text-white uppercase"
              >
                Bize Ulaşın →
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#ddd6ce] border-t border-[#ddd6ce] lg:col-span-7">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#9b7c5d]">
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-[21px] leading-[1.35] text-[#1d1b19]">
                        {item.q}
                      </span>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c8beb3] text-[#1d1b19]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-4 pl-10 text-[15px] leading-[1.8] text-[#6f6861]">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FİNAL KOYU ÇAĞRI BANDI (#1c1a18) */}
      <section className="border-b border-white/10 bg-[#1c1a18] py-24 text-white lg:py-28">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[38px] leading-[1.1] text-white sm:text-[56px]">
              Kendinize Ayıracağınız <br />
              Güzel Bir Zamanla Başlayın
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-[#bdb6af]">
              Ücretsiz ön görüşme ile cildinize ve beklentinize en uygun bakım planını birlikte
              oluşturalım.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/randevu"
                className="inline-flex h-12 items-center gap-3 bg-white px-7 text-[12px] font-semibold tracking-[0.14em] text-[#1c1a18] uppercase transition hover:bg-[#f6e7e9]"
              >
                Randevu Oluştur
                <span>→</span>
              </Link>
              <a
                href={SALON_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('contact_whatsapp', { source: 'home_prefooter' })}
                className="inline-flex h-12 items-center gap-2 border border-white/30 px-7 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition hover:border-white hover:bg-white hover:text-[#1c1a18]"
              >
                WhatsApp’tan Yaz
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="divide-y divide-white/12 border-y border-white/12 lg:col-span-5">
            {[
              { num: '01', label: 'Konum', value: SALON_INFO.district },
              { num: '02', label: 'Randevu', value: 'Telefon & WhatsApp' },
              { num: '03', label: 'Uygulamalar', value: 'Kişiye özel planlama' },
            ].map((row) => (
              <div key={row.num} className="flex items-center justify-between py-5">
                <div className="flex items-center gap-4">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#d2b497]">
                    {row.num}
                  </span>
                  <span className="text-[13px] tracking-[0.14em] text-[#bdb6af] uppercase">
                    {row.label}
                  </span>
                </div>
                <span className="font-serif text-[18px] text-white">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
