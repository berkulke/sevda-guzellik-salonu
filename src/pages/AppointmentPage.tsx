import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ConversionForm } from '../components/ConversionForm';
import { SeoHead } from '../components/SeoHead';
import { SALON_INFO } from '../data/salonData';
import { trackConversionEvent } from '../utils/analytics';

export function AppointmentPage() {
  return (
    <>
      <SeoHead
        title="Online Randevu & Ücretsiz Ön Görüşme | Sevda Güzellik Salonu"
        description="Sevda Güzellik Salonu'nda lazer epilasyon, cilt bakımı, bölgesel incelme ve kalıcı makyaj için online randevu oluşturun."
        path="/randevu"
      />

      <section className="bg-[#f7f4ef] py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
              Hızlı Randevu Masası
            </div>
            <h1 className="mt-3 font-serif text-[42px] leading-[1.08] text-[#1d1b19] sm:text-[52px]">
              Size Özel Zamanı Şimdi Ayırın
            </h1>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#6f6861]">
              Ön görüşme ve cilt/kıl analizi randevularımız ücretsizdir. Formu doldurduğunuzda
              danışmanımız en kısa sürede sizi arayarak takviminizi kesinleştirir.
            </p>

            <div className="mt-8 divide-y divide-[#e8e2da] border border-[#e8e2da] bg-white p-7">
              <div className="flex items-start gap-4 pb-5">
                <Phone className="mt-1 h-4 w-4 text-[#9b7c5d]" />
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-[#6f6861] uppercase">
                    Telefonla Randevu
                  </div>
                  <a
                    href={SALON_INFO.phoneHref}
                    onClick={() => trackConversionEvent('contact_phone', { source: 'randevu_page' })}
                    className="mt-1 block font-serif text-[22px] text-[#1d1b19] hover:text-[#9b7c5d]"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MessageCircle className="mt-1 h-4 w-4 text-[#9b7c5d]" />
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-[#6f6861] uppercase">
                    WhatsApp Hattı
                  </div>
                  <a
                    href={SALON_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('contact_whatsapp', { source: 'randevu_page' })
                    }
                    className="mt-1 inline-block text-[14px] font-medium text-[#9b7c5d] underline underline-offset-4"
                  >
                    Mesaj Göndererek Randevu Al ↗
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-1 h-4 w-4 text-[#9b7c5d]" />
                <div className="text-[14px] text-[#433d38]">
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-[#6f6861] uppercase">
                    Çalışma Saatleri
                  </div>
                  {SALON_INFO.hours.map((h) => (
                    <div key={h.days} className="mt-1">
                      <span className="font-medium">{h.days}:</span> {h.time}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5">
                <MapPin className="mt-1 h-4 w-4 text-[#9b7c5d]" />
                <div className="text-[14px] leading-[1.7] text-[#433d38]">{SALON_INFO.address}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConversionForm
              heading="Online Ön Randevu Formu"
              subheading="İlgilendiğiniz uygulamayı ve size uygun saat aralığını seçin."
            />
          </div>
        </div>
      </section>
    </>
  );
}
