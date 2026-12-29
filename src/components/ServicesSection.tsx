import { useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Language, ServiceItem } from '../types/cms';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  lang: Language;
  services: ServiceItem[];
  onSelectServiceForBooking: (serviceId: string) => void;
}

export function ServicesSection({
  lang,
  services,
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return;
    const cardWidth = (track.firstElementChild as HTMLElement).offsetWidth + 18;
    track.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  return (
    <section id="services" className="bg-white px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto">
        <h2 className="font-display font-extrabold text-[clamp(1.6rem,3vw,2.25rem)] text-[#034ea2] text-center">
          {lang === 'vi' ? 'Sản phẩm – Dịch vụ' : 'Products & services'}
        </h2>

        {/* Horizontal snap carousel matching Mẫu 7 */}
        <div
          ref={trackRef}
          className="flex gap-[18px] overflow-x-auto snap-x snap-mandatory pt-7 pb-3 px-0.5 no-scrollbar"
        >
          {services.map((service) => (
            <article
              key={service.id}
              onClick={() => setActiveService(service)}
              className="flex-[0_0_min(285px,80%)] sm:flex-[0_0_290px] snap-start bg-white rounded-[18px] overflow-hidden border border-[#dde7f2] flex flex-col text-center cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 shadow-[0_4px_14px_rgba(3,78,162,0.05)]"
            >
              <div className="aspect-[4/3] bg-[#eef6fd] overflow-hidden">
                <SafeImage
                  src={service.img}
                  alt={service.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex flex-col gap-3 items-center flex-1">
                <h3 className="font-display font-bold text-[15.5px] uppercase text-[#0f2a3a] leading-snug">
                  {service.title[lang]}
                </h3>
                <p className="text-[13.5px] text-[#566577] flex-1 leading-relaxed">
                  {service.items.slice(0, 3).map((i) => i[lang]).join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectServiceForBooking(service.id);
                  }}
                  className="inline-flex items-center justify-center min-h-[40px] px-5 rounded-full bg-white text-[#034ea2] border-[1.5px] border-[#034ea2] hover:bg-[#034ea2] hover:text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  {lang === 'vi' ? 'Xem chi tiết' : 'See details'} →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center gap-2.5 mt-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label={lang === 'vi' ? 'Trước' : 'Previous'}
            className="w-11 h-11 rounded-full border border-[#dde7f2] bg-white hover:border-[#034ea2] text-[#034ea2] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label={lang === 'vi' ? 'Sau' : 'Next'}
            className="w-11 h-11 rounded-full border border-[#dde7f2] bg-white hover:border-[#034ea2] text-[#034ea2] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 bg-[#021a3a]/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveService(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeService.title[lang]}
        >
          <div
            className="bg-white rounded-[20px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#eef6fd]">
              <SafeImage
                src={activeService.img}
                alt={activeService.title[lang]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Đóng"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#0f2a3a] flex items-center justify-center shadow hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-7">
              <h3 className="font-display font-extrabold text-2xl text-[#034ea2] mb-2.5">
                {activeService.title[lang]}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#566577] mb-5">
                {activeService.description[lang]}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                {activeService.items.map((item) => (
                  <li
                    key={item.vi}
                    className="flex items-start gap-2 text-sm text-[#0f2a3a] bg-[#eef6fd] p-3 rounded-xl"
                  >
                    <Check className="w-4 h-4 text-[#034ea2] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-[#dde7f2]">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="min-h-[42px] px-5 rounded-full border border-[#dde7f2] text-sm font-semibold text-[#566577] hover:bg-[#eef6fd] cursor-pointer"
                >
                  {lang === 'vi' ? 'Đóng' : 'Close'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = activeService.id;
                    setActiveService(null);
                    onSelectServiceForBooking(id);
                  }}
                  className="min-h-[42px] px-5 rounded-full bg-[#f39200] hover:bg-[#db8200] text-white text-sm font-bold cursor-pointer"
                >
                  {lang === 'vi' ? 'Đặt lịch tư vấn dịch vụ này' : 'Book this service'} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
