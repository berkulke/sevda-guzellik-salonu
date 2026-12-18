import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SALON_INFO } from '../data/salonData';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="Hakkımızda & Salonumuz | Sevda Güzellik Salonu"
        description="Sevda Güzellik Salonu'nun hikayesi, hijyen ve otoklav sterilizasyon standartları ve yeni kurumsal kimliği."
        path="/hakkimizda"
      />

      <section className="border-b border-[#e8e2da] bg-[#f7f4ef] py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Kurumsal Hikayemiz
            </div>
            <h1 className="mt-3 font-serif text-[42px] leading-[1.08] text-[#1d1b19] sm:text-[56px]">
              {SALON_INFO.brandName}
            </h1>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#6f6861]">
              {SALON_INFO.experienceYears} yıllık estetik ve güzellik uzmanlığı birikimiyle kurulan
              Sevda Güzellik Salonu; her misafirine güvenli, hijyenik ve özenli bakım sunma
              ilkesiyle hizmet verir. Abartıdan uzak, doğal güzelliği ortaya çıkaran protokolleri
              güncel cihaz teknolojileriyle buluşturuyoruz.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-[#6f6861]">
              Salonumuzda tüm işlemler randevulu sistemle ve tek kişilik özel süitlerde
              gerçekleştirilir. İlk görüşmeden son kontrol seansına kadar aynı şeffaflıkla
              yanınızdayız.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/randevu"
                className="inline-flex h-12 items-center bg-[#1b1918] px-7 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#3d3630]"
              >
                Ücretsiz Ön Görüşme →
              </Link>
              <Link
                to="/hizmetler"
                className="inline-flex h-12 items-center border border-[#d4cabf] bg-white px-7 text-[12px] font-semibold tracking-[0.14em] text-[#1d1b19] uppercase transition hover:border-[#1d1b19]"
              >
                Hizmetleri Keşfet
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <img
              src="/images/sevda-kurucu.jpg"
              alt="Sevda Güzellik Salonu kurucu portresi"
              className="mx-auto aspect-[3/4] w-full max-w-[460px] object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Yeni Logo ve Kurumsal Kimlik */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 border border-[#e8e2da] bg-[#f8f5f0] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src="/images/sevda-logo.jpg"
                alt="Sevda Güzellik Salonu yeni kurumsal logo tasarımı"
                className="mx-auto aspect-square w-full max-w-[300px] border border-[#e8e2da] object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
                Yeni Kurumsal İmza
              </div>
              <h2 className="mt-3 font-serif text-[34px] text-[#1d1b19]">
                Zarafet, Denge ve Yenilenmeyi Temsil Eden Logo
              </h2>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#6f6861]">
                Sevda Güzellik Salonu için özel olarak tasarlanan amblemimiz; markamızın baş harfi
                “S” ile saflığı ve yenilenmeyi simgeleyen lotus çiçeği hatlarını şampanya altını ve
                espresso tonlarında bir araya getirir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Temel İlke */}
      <section className="border-t border-[#eee8e1] bg-[#f7f4ef] py-20">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
          {[
            {
              num: '01',
              title: 'Otoklav Sterilizasyonu',
              desc: 'Her işlemde tek kullanımlık örtü, iğne ve medikal otoklav poşetli ekipman kullanılır.',
            },
            {
              num: '02',
              title: 'Belgeli Uzman Kadro',
              desc: 'Tüm estetisyenlerimiz alanında ustalık belgeli ve düzenli eğitim alan profesyonellerdir.',
            },
            {
              num: '03',
              title: 'Gerçekçi Bilgilendirme',
              desc: 'Uygulama öncesi olası seans sayısı ve süreç şeffaflıkla paylaşılır.',
            },
            {
              num: '04',
              title: 'Takip ve Memnuniyet',
              desc: 'İşlem sonrası bakım rutininiz ve kontrol randevularınız düzenli takip edilir.',
            },
          ].map((v) => (
            <div key={v.num} className="border border-[#e8e2da] bg-white p-7">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9b7c5d]">
                {v.num}
              </span>
              <h3 className="mt-3 font-serif text-[22px] text-[#1d1b19]">{v.title}</h3>
              <p className="mt-2.5 text-[14px] leading-[1.75] text-[#6f6861]">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
