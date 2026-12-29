import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/seedData';
import { BookingInquiry, BookingMode, Language, ServiceItem, SiteConfig } from '../types/cms';

interface BookingContactSectionProps {
  lang: Language;
  config: SiteConfig;
  services: ServiceItem[];
  prefillServiceId?: string;
  prefillMessage?: string;
  onCreateBooking: (
    booking: Omit<BookingInquiry, 'id' | 'code' | 'status' | 'adminNote' | 'createdAt'>
  ) => BookingInquiry;
}

const TIME_SLOTS = ['08:00 – 09:30', '09:30 – 11:00', '13:30 – 15:00', '15:00 – 16:30'];

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function BookingContactSection({
  lang,
  config,
  services,
  prefillServiceId,
  prefillMessage,
  onCreateBooking,
}: BookingContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(prefillServiceId || services[0]?.id || 'ww');
  const [mode, setMode] = useState<BookingMode>('onsite');
  const [preferredDate, setPreferredDate] = useState(getTomorrowIso());
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[1]);
  const [message, setMessage] = useState(prefillMessage || '');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<BookingInquiry | null>(null);

  useEffect(() => {
    if (prefillServiceId) setServiceId(prefillServiceId);
  }, [prefillServiceId]);

  useEffect(() => {
    if (prefillMessage !== undefined) setMessage(prefillMessage);
  }, [prefillMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[\s.-]/g, '');

    if (!cleanName || !cleanPhone) {
      setError(
        lang === 'vi'
          ? 'Vui lòng nhập họ tên và số điện thoại.'
          : 'Please enter your name and phone number.'
      );
      return;
    }
    if (!/^[0-9+]{8,14}$/.test(cleanPhone)) {
      setError(
        lang === 'vi'
          ? 'Số điện thoại chưa hợp lệ (8–14 chữ số).'
          : 'Please enter a valid phone number (8–14 digits).'
      );
      return;
    }

    const svc = services.find((s) => s.id === serviceId);
    const created = onCreateBooking({
      name: cleanName,
      phone: phone.trim(),
      email: email.trim(),
      company: '',
      serviceId,
      serviceLabel: svc ? svc.title[lang] : serviceId,
      mode,
      preferredDate,
      preferredSlot,
      location: '',
      message: message.trim(),
    });
    setReceipt(created);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="ddn-tint-bg px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto">
        <h2 className="font-display font-extrabold text-[clamp(1.6rem,3vw,2.25rem)] text-[#034ea2] text-center">
          {lang === 'vi' ? 'Liên hệ – Tuyển dụng' : 'Contact & careers'}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mt-8 items-start">
          {/* Left 5 cols: Offices, Hotline, Careers (exact Mẫu 7) */}
          <div className="lg:col-span-5 grid gap-3">
            {config.offices.map((office) => (
              <div
                key={office.id}
                className="bg-white rounded-[14px] p-4 border border-[#dde7f2]"
              >
                <b className="text-[#034ea2] block text-[15px]">{office.title[lang]}</b>
                <p className="text-[14.5px] text-[#0f2a3a] mt-0.5 leading-relaxed">
                  {office.address[lang]}
                </p>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f39200] font-bold text-sm inline-block mt-1 hover:underline"
                >
                  {lang === 'vi' ? 'Xem bản đồ' : 'View map'} →
                </a>
              </div>
            ))}

            <div className="bg-white rounded-[14px] p-4 border border-[#dde7f2]">
              <b className="text-[#034ea2] block text-[15px]">Hotline / Zalo</b>
              <p className="mt-0.5">
                <a
                  href={`tel:${config.phoneRaw}`}
                  className="text-[#f39200] font-extrabold text-[20px] tabular-nums hover:underline"
                >
                  {config.phoneDisplay}
                </a>
              </p>
              <p className="text-[14.5px] text-[#0f2a3a]">{config.email}</p>
            </div>

            <div className="bg-white rounded-[14px] p-4 border border-[#dde7f2]">
              <b className="text-[#034ea2] block text-[15px] mb-1">
                {lang === 'vi' ? 'Tuyển dụng' : 'Careers'}
              </b>
              {ABOUT_CONTENT.jobs.map((job) => (
                <p key={job.vi} className="text-[14.5px] text-[#0f2a3a] py-0.5">
                  {lang === 'vi' ? job.vi : job.en} · {job.place}
                </p>
              ))}
              <p className="text-[13px] text-[#566577] mt-1.5">
                {lang === 'vi' ? 'Vị trí mẫu. Gửi CV qua email.' : 'Sample positions. Send CV by email.'}
              </p>
            </div>
          </div>

          {/* Right 7 cols: Form + Online Consultation Booking */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[18px] p-5 sm:p-7 border border-[#dde7f2]">
              {receipt ? (
                <div className="py-6 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#138a4f] mx-auto mb-3" />
                  <h3 className="font-display font-extrabold text-xl text-[#034ea2]">
                    {lang === 'vi' ? 'Đã ghi nhận yêu cầu tư vấn!' : 'Consultation request noted!'}
                  </h3>
                  <p className="text-sm text-[#566577] mt-1.5 mb-5 max-w-md mx-auto">
                    {lang === 'vi'
                      ? `Mã hẹn: ${receipt.code}. Yêu cầu đã được lưu vào trang Quản trị. Gọi ngay ${config.phoneDisplay} để được tư vấn nhanh.`
                      : `Reference: ${receipt.code}. Saved to Admin dashboard. Call ${config.phoneDisplay} for a quick answer.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="min-h-[44px] px-6 rounded-full bg-[#f39200] hover:bg-[#db8200] text-white font-bold text-sm cursor-pointer"
                  >
                    {lang === 'vi' ? 'Gửi yêu cầu mới' : 'Send another request'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="grid gap-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="grid gap-1.5 text-sm font-semibold text-[#0f2a3a]">
                      <span>{lang === 'vi' ? 'Họ tên *' : 'Full name *'}</span>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        className="w-full min-h-[44px] px-3 border border-[#dde7f2] rounded-[10px] bg-white text-[15px] font-normal focus:border-[#034ea2] focus:outline-none"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm font-semibold text-[#0f2a3a]">
                      <span>{lang === 'vi' ? 'Điện thoại *' : 'Phone *'}</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        autoComplete="tel"
                        className="w-full min-h-[44px] px-3 border border-[#dde7f2] rounded-[10px] bg-white text-[15px] font-normal tabular-nums focus:border-[#034ea2] focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="grid gap-1.5 text-sm font-semibold text-[#0f2a3a]">
                      <span>{lang === 'vi' ? 'Nhu cầu' : 'Request'}</span>
                      <select
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        className="w-full min-h-[44px] px-3 border border-[#dde7f2] rounded-[10px] bg-white text-[15px] font-normal focus:border-[#034ea2] focus:outline-none"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title.vi} / {s.title.en}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="grid gap-1.5 text-sm font-semibold text-[#0f2a3a]">
                      <span>{lang === 'vi' ? 'Hình thức tư vấn' : 'Consultation mode'}</span>
                      <select
                        value={mode}
                        onChange={(e) => setMode(e.target.value as BookingMode)}
                        className="w-full min-h-[44px] px-3 border border-[#dde7f2] rounded-[10px] bg-white text-[15px] font-normal focus:border-[#034ea2] focus:outline-none"
                      >
                        <option value="onsite">{lang === 'vi' ? 'Khảo sát tận nơi' : 'On-site survey'}</option>
                        <option value="online">{lang === 'vi' ? 'Tư vấn trực tuyến' : 'Online call'}</option>
                        <option value="office">{lang === 'vi' ? 'Tại văn phòng DDN' : 'At DDN office'}</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <label className="grid gap-1.5 text-sm font-semibold text-[#0f2a3a]">
                      <span>{lang === 'vi' ? 'Ngày hẹn' : 'Date'}</span>
                      <input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full min-h-[44px] px-3 border border-[#dde7f2] rounded-[10px] bg-white text-[14.5px] font-normal tabular-nums focus:border-[#034ea2] focus:outline-none"
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm font-semibold text-[#0f2a3a]">
                      <span>{lang === 'vi' ? 'Khung giờ' : 'Time slot'}</span>
                      <select
                        value={preferredSlot}
                        onChange={(e) => setPreferredSlot(e.target.value)}
                        className="w-full min-h-[44px] px-3 border border-[#dde7f2] rounded-[10px] bg-white text-[14.5px] font-normal tabular-nums focus:border-[#034ea2] focus:outline-none"
                      >
                        {TIME_SLOTS.map((sl) => (
                          <option key={sl} value={sl}>
                            {sl}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="grid gap-1.5 text-sm font-semibold text-[#0f2a3a]">
                      <span>Email</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={lang === 'vi' ? 'Không bắt buộc' : 'Optional'}
                        className="w-full min-h-[44px] px-3 border border-[#dde7f2] rounded-[10px] bg-white text-[14.5px] font-normal focus:border-[#034ea2] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="grid gap-1.5 text-sm font-semibold text-[#0f2a3a]">
                    <span>{lang === 'vi' ? 'Nội dung' : 'Message'}</span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 border border-[#dde7f2] rounded-[10px] bg-white text-[15px] font-normal resize-y focus:border-[#034ea2] focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-[#c2321b]">
                      {error}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#f39200] hover:bg-[#db8200] text-white font-bold text-[15px] transition-colors cursor-pointer"
                    >
                      {lang === 'vi' ? 'Gửi yêu cầu' : 'Send'} →
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
