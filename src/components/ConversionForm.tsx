import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SALON_INFO, SERVICES } from '../data/salonData';
import { getAttribution, trackConversionEvent } from '../utils/analytics';

interface ConversionFormProps {
  defaultService?: string;
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

/**
 * Keskin editoryal hatlara sahip, Google Ads dönüşüm takibi entegreli randevu formu.
 */
export function ConversionForm({
  defaultService = 'UMEX Plus Alexandrite Hibrit Lazer',
  heading = 'Ön Görüşme & Randevu Talebi',
  subheading = 'Bilgilerinizi bırakın, uzman danışmanımız uygun gün ve seans detayları için sizi arasın.',
  compact = false,
}: ConversionFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [preferredTime, setPreferredTime] = useState('Öğleden Sonra (13:00–17:00)');
  const [note, setNote] = useState('');
  const [kvkkAccepted, setKvkkAccepted] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !kvkkAccepted) return;

    const attribution = getAttribution();
    trackConversionEvent('generate_lead', {
      service_selected: service,
      preferred_time: preferredTime,
      ...attribution,
    });

    setSubmitted(true);
  };

  if (submitted) {
    const waText = encodeURIComponent(
      `Merhaba, ben ${name}. "${service}" için (${preferredTime}) ön görüşme talebi oluşturdum. İletişim: ${phone}`
    );

    return (
      <div className="border border-[#e8e2da] bg-white p-10 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#9b7c5d] text-[#9b7c5d]">
          <Check className="h-5 w-5" />
        </div>
        <h3 className="font-serif text-3xl text-[#1d1b19]">Talebiniz Alındı</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-[1.8] text-[#6f6861]">
          Sayın <span className="font-medium text-[#1d1b19]">{name}</span>,{' '}
          <span className="font-medium text-[#1d1b19]">{service}</span> için ön görüşme kaydınız
          oluşturuldu. Danışmanımız <span className="text-[#1d1b19]">{phone}</span> numarasından
          sizinle iletişime geçecektir.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('contact_whatsapp', { source: 'post_submit' })}
            className="bg-[#1b1918] px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-white uppercase transition hover:bg-[#3d3630]"
          >
            WhatsApp ile Yazın ↗
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setNote('');
            }}
            className="border-b border-[#1d1b19] pb-0.5 text-[12px] font-medium tracking-[0.1em] text-[#1d1b19] uppercase cursor-pointer"
          >
            Yeni Talep Oluştur
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`border border-[#e8e2da] bg-white ${compact ? 'p-7' : 'p-8 sm:p-10'}`}>
      <div className="mb-7 border-b border-[#eee8e1] pb-5">
        <div className="text-[11px] font-semibold tracking-[0.22em] text-[#9b7c5d] uppercase">
          Öncelikli Randevu
        </div>
        <h3 className="mt-2 font-serif text-3xl text-[#1d1b19]">{heading}</h3>
        <p className="mt-2 text-[14px] leading-[1.7] text-[#6f6861]">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-[11px] font-semibold tracking-[0.16em] text-[#6f6861] uppercase">
              Adınız Soyadınız *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn. Ayşe Yılmaz"
              className="h-12 w-full border border-[#ddd6ce] bg-[#f8f5f0]/50 px-4 text-[14px] text-[#1d1b19] placeholder:text-[#6f6861]/55 focus:border-[#1d1b19] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-[11px] font-semibold tracking-[0.16em] text-[#6f6861] uppercase">
              Telefon Numaranız *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="05XX XXX XX XX"
              className="h-12 w-full border border-[#ddd6ce] bg-[#f8f5f0]/50 px-4 text-[14px] text-[#1d1b19] placeholder:text-[#6f6861]/55 focus:border-[#1d1b19] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-[11px] font-semibold tracking-[0.16em] text-[#6f6861] uppercase">
              İlgilendiğiniz Uygulama
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="h-12 w-full border border-[#ddd6ce] bg-[#f8f5f0]/50 px-4 text-[14px] text-[#1d1b19] focus:border-[#1d1b19] focus:bg-white focus:outline-none"
            >
              {SERVICES.map((item) => (
                <option key={item.id} value={item.shortTitle}>
                  {item.shortTitle}
                </option>
              ))}
              <option value="Genel Ön Görüşme & Cilt Analizi">
                Genel Ön Görüşme & Cilt Analizi
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-[11px] font-semibold tracking-[0.16em] text-[#6f6861] uppercase">
              Tercih Edilen Saat
            </label>
            <select
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="h-12 w-full border border-[#ddd6ce] bg-[#f8f5f0]/50 px-4 text-[14px] text-[#1d1b19] focus:border-[#1d1b19] focus:bg-white focus:outline-none"
            >
              <option>Sabah (09:30–13:00)</option>
              <option>Öğleden Sonra (13:00–17:00)</option>
              <option>Akşam (17:00–20:30)</option>
              <option>Hafta Sonu (Cumartesi / Pazar)</option>
            </select>
          </div>
        </div>

        {!compact && (
          <div>
            <label className="mb-2 block text-[11px] font-semibold tracking-[0.16em] text-[#6f6861] uppercase">
              Notunuz (Opsiyonel)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Bölge tercihi veya merak ettiğiniz detaylar..."
              className="w-full border border-[#ddd6ce] bg-[#f8f5f0]/50 p-4 text-[14px] text-[#1d1b19] placeholder:text-[#6f6861]/55 focus:border-[#1d1b19] focus:bg-white focus:outline-none"
            />
          </div>
        )}

        <label className="flex items-start gap-3 text-[12px] leading-[1.6] text-[#6f6861] cursor-pointer">
          <input
            type="checkbox"
            required
            checked={kvkkAccepted}
            onChange={(e) => setKvkkAccepted(e.target.checked)}
            className="mt-1 h-4 w-4 border-[#ddd6ce] accent-[#1d1b19]"
          />
          <span>
            <Link to="/kvkk" className="font-medium text-[#1d1b19] underline underline-offset-2">
              KVKK Aydınlatma Metni
            </Link>{' '}
            kapsamında randevu ve bilgilendirme amacıyla tarafımla iletişime geçilmesini onaylıyorum.
          </span>
        </label>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <button
            type="submit"
            className="flex-1 bg-[#1b1918] px-7 py-4 text-[12px] font-semibold tracking-[0.16em] text-white uppercase transition hover:bg-[#3d3630] cursor-pointer"
          >
            Randevu Talebi Gönder →
          </button>
          <a
            href={SALON_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('contact_whatsapp', { source: 'form_alt' })}
            className="inline-flex items-center justify-center border border-[#1d1b19] px-6 py-4 text-[12px] font-semibold tracking-[0.14em] text-[#1d1b19] uppercase transition hover:bg-[#1d1b19] hover:text-white"
          >
            WhatsApp ↗
          </a>
        </div>
      </form>
    </div>
  );
}
