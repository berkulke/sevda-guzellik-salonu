import { SeoHead } from '../components/SeoHead';
import { SALON_INFO } from '../data/salonData';

interface LegalPageProps {
  type: 'kvkk' | 'privacy';
}

export function LegalPage({ type }: LegalPageProps) {
  const isKvkk = type === 'kvkk';

  return (
    <>
      <SeoHead
        title={
          isKvkk
            ? `KVKK Aydınlatma Metni | ${SALON_INFO.brandName}`
            : `Gizlilik ve Çerez Politikası | ${SALON_INFO.brandName}`
        }
        description={`${SALON_INFO.brandName} kişisel verilerin korunması, gizlilik ve çerez politikası bilgilendirme sayfası.`}
        path={isKvkk ? '/kvkk' : '/gizlilik-politikasi'}
      />

      <section className="bg-[#f7f4ef] py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
            Yasal Bilgilendirme
          </div>
          <h1 className="mt-3 font-serif text-[38px] text-[#1d1b19] sm:text-[46px]">
            {isKvkk ? 'KVKK Aydınlatma Metni' : 'Gizlilik ve Çerez Politikası'}
          </h1>

          <div className="mt-8 space-y-6 border border-[#e8e2da] bg-white p-8 sm:p-10 text-[15px] leading-[1.85] text-[#433d38]">
            <p>
              <strong className="text-[#1d1b19]">Veri Sorumlusu:</strong> {SALON_INFO.brandName} (
              {SALON_INFO.address})
            </p>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, web sitemizdeki
              randevu ve ön görüşme formları aracılığıyla paylaştığınız ad-soyad, telefon numarası
              ve hizmet tercihi bilgileriniz; yalnızca talebinizin karşılanması, randevu
              oluşturulması ve size bilgi verilmesi amaçlarıyla işlenmektedir.
            </p>
            <p>
              Kişisel verileriniz açık rızanız olmaksızın üçüncü kişi veya kurumlarla paylaşılmaz,
              ticari amaçla satılmaz. Web sitemizde ziyaretçi deneyimini iyileştirmek ve reklam
              performansını ölçümlemek amacıyla yalnızca anonim istatistiksel çerezler
              kullanılabilir.
            </p>
            <p>
              KVKK kapsamındaki haklarınız ve veri silme talepleriniz için{' '}
              <a
                href={`mailto:${SALON_INFO.email}`}
                className="font-medium text-[#9b7c5d] underline"
              >
                {SALON_INFO.email}
              </a>{' '}
              adresi üzerinden bizimle iletişime geçebilirsiniz.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
