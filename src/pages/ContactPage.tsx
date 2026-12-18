import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ConversionForm } from '../components/ConversionForm';
import { SeoHead } from '../components/SeoHead';
import { SALON_INFO } from '../data/salonData';
import { trackConversionEvent } from '../utils/analytics';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="İletişim & Adres | Sevda Güzellik Salonu"
        description="Sevda Güzellik Salonu iletişim bilgileri, açık adres, telefon, WhatsApp destek hattı ve çalışma saatleri."
        path="/iletisim"
      />

      <section className="border-b border-[#e8e2da] bg-[#f7f4ef] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="text-[11px] font-semibold tracking-[0.24em] text-[#9b7c5d] uppercase">
            Bize Ulaşın
          </div>
          <h1 className="mt-3 font-serif text-[42px] leading-[1.08] text-[#1d1b19] sm:text-[56px]">
            İletişim & Konum Bilgileri
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-[#6f6861]">
            Sorularınız, ön görüşme talepleriniz ve yol tarifi için doğrudan bize ulaşabilirsiniz.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="space-y-6 lg:col-span-5">
            <div className="divide-y divide-[#eee8e1] border border-[#e8e2da] bg-[#f8f5f0]/50 p-7">
              <div className="flex items-start gap-3.5 pb-5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#9b7c5d]" />
                <div>
                  <h2 className="font-serif text-[20px] text-[#1d1b19]">Salon Adresi</h2>
                  <p className="mt-1 text-[14px] text-[#6f6861]">{SALON_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#9b7c5d]" />
                <div>
                  <h2 className="font-serif text-[20px] text-[#1d1b19]">Telefon</h2>
                  <a
                    href={SALON_INFO.phoneHref}
                    onClick={() => trackConversionEvent('contact_phone', { source: 'contact_page' })}
                    className="mt-1 block text-[15px] font-medium text-[#1d1b19] hover:text-[#9b7c5d]"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-[#9b7c5d]" />
                <div>
                  <h2 className="font-serif text-[20px] text-[#1d1b19]">WhatsApp</h2>
                  <a
                    href={SALON_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('contact_whatsapp', { source: 'contact_page' })
                    }
                    className="mt-1 inline-block text-[14px] font-medium text-[#9b7c5d] underline underline-offset-4"
                  >
                    WhatsApp Üzerinden Mesaj Gönder ↗
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#9b7c5d]" />
                <div>
                  <h2 className="font-serif text-[20px] text-[#1d1b19]">E-Posta</h2>
                  <a
                    href={`mailto:${SALON_INFO.email}`}
                    className="mt-1 block text-[14px] text-[#6f6861] hover:text-[#1d1b19]"
                  >
                    {SALON_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#9b7c5d]" />
                <div>
                  <h2 className="font-serif text-[20px] text-[#1d1b19]">Çalışma Saatleri</h2>
                  {SALON_INFO.hours.map((h) => (
                    <p key={h.days} className="mt-1 text-[14px] text-[#6f6861]">
                      <span className="font-medium text-[#1d1b19]">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-hidden border border-[#e8e2da] bg-[#f7f4ef]">
              <iframe
                title="Sevda Güzellik Salonu Gaziantep Konumu"
                src="https://maps.google.com/maps?q=%C5%9Eahveli%20Mah%20De%C4%9Firmen%20Sk%20No%205%2FJ%20%C5%9Eahinbey%20Gaziantep&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
              />
              <div className="border-t border-[#e8e2da] bg-white px-5 py-3 text-right">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=%C5%9Eahveli+Mah+De%C4%9Firmen+Sk+Murat+Pa%C5%9Fa+Vakf%C4%B1+Otopark+No%3A5%2FJ+%C5%9Eahinbey+Gaziantep"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-medium text-[#9b7c5d] hover:text-[#1d1b19]"
                >
                  Google Haritalar’da Yol Tarifi Al ↗
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConversionForm
              heading="Bize Mesaj Bırakın veya Geri Arama İsteyin"
              subheading="İletişim formumuzu doldurun, gün içinde danışmanımız sizi arasın."
            />
          </div>
        </div>
      </section>
    </>
  );
}
