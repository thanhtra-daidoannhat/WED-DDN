import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DDN_LOGO } from '../data/seedData';
import { Language, SiteConfig } from '../types/cms';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  config: SiteConfig;
  projectCount: number;
  onBookClick: () => void;
}

export function HeroSection({ lang, config, projectCount, onBookClick }: HeroSectionProps) {
  const slidesRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = [
    {
      img: '/assets/aistudio/ro1_13fef72a.jpg',
      titleStart: lang === 'vi' ? 'Giải pháp nước và môi trường ' : '',
      highlight: lang === 'vi' ? 'trọn gói' : 'Turnkey',
      titleEnd: lang === 'vi' ? '' : ' water and environmental solutions',
      desc:
        lang === 'vi'
          ? 'Xử lý nước thải, khí thải, nước cấp R.O và tư vấn hồ sơ môi trường.'
          : 'Wastewater, emissions, R.O water and environmental permitting.',
      cta: lang === 'vi' ? 'Đăng ký khảo sát' : 'Book a survey',
      action: 'book' as const,
      isH1: true,
    },
    {
      img: '/assets/aistudio/household_b69e28f6.jpg',
      titleStart: lang === 'vi' ? 'Lọc nước ' : 'Water filtration ',
      highlight: lang === 'vi' ? 'cho gia đình' : 'for homes',
      titleEnd: '',
      desc:
        lang === 'vi'
          ? 'Màng UF, MF, NF, RO; lắp đặt tận nơi, thay lõi định kỳ.'
          : 'UF, MF, NF, RO membranes; on-site install and cartridge service.',
      cta: lang === 'vi' ? 'Xem chi tiết' : 'See details',
      href: '#services',
      isH1: false,
    },
    {
      img: '/assets/aistudio/emission2_24a447b8.jpg',
      titleStart: lang === 'vi' ? 'Đạt chuẩn ' : 'Meeting ',
      highlight: 'QCVN 14 · 19 · 40',
      titleEnd: '',
      desc:
        lang === 'vi'
          ? `${projectCount} dự án tiêu biểu tại TP.HCM, Bình Dương, Hậu Giang, Gia Lai.`
          : `${projectCount} featured projects in HCMC, Binh Duong, Hau Giang and Gia Lai.`,
      cta: lang === 'vi' ? 'Xem dự án' : 'See projects',
      href: '#projects',
      isH1: false,
    },
  ];

  const bizPillars = [
    {
      img: '/assets/aistudio/ro1_13fef72a.jpg',
      title: lang === 'vi' ? 'Thiết kế & thi công (EPC)' : 'Design & build (EPC)',
      desc:
        lang === 'vi'
          ? 'Khảo sát, thiết kế, cung cấp thiết bị, thi công lắp đặt hệ thống xử lý nước thải, khí thải, nước cấp R.O.'
          : 'Survey, design, equipment supply and installation of wastewater, emission and R.O systems.',
    },
    {
      img: '/assets/aistudio/engineer-pump_4c425a6f.jpg',
      title: lang === 'vi' ? 'Vận hành & bảo trì' : 'Operation & maintenance',
      desc:
        lang === 'vi'
          ? 'Vận hành, cải tạo, nâng công suất và bảo trì định kỳ; đào tạo chuyển giao công nghệ.'
          : 'Operation, retrofit, upgrade and scheduled maintenance; technology transfer training.',
    },
    {
      img: '/assets/aistudio/consulting_c7235c40.jpg',
      title: lang === 'vi' ? 'Tư vấn môi trường' : 'Environmental consulting',
      desc:
        lang === 'vi'
          ? 'Lập ĐTM, giấy phép môi trường, đăng ký môi trường, báo cáo công tác bảo vệ môi trường.'
          : 'EIA, environmental permits, registration and protection reports.',
    },
    {
      img: '/assets/aistudio/household_b69e28f6.jpg',
      title: lang === 'vi' ? 'Lọc nước & thiết bị' : 'Filtration & equipment',
      desc:
        lang === 'vi'
          ? 'Lọc nước hộ gia đình, màng UF, MF, NF, RO, bồn lọc, vật tư và linh kiện chính hãng.'
          : 'Household filtration, UF/MF/NF/RO membranes, tanks, media and genuine parts.',
    },
  ];

  const goTo = (index: number) => {
    const next = (index + slides.length) % slides.length;
    setCurrent(next);
    const el = slidesRef.current;
    if (el) {
      el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % slides.length;
        const el = slidesRef.current;
        if (el) {
          el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
        }
        return next;
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const handleScroll = () => {
    const el = slidesRef.current;
    if (!el || !el.clientWidth) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== current && idx >= 0 && idx < slides.length) {
      setCurrent(idx);
    }
  };

  return (
    <>
      {/* Banner Carousel */}
      <section id="top" className="px-4 sm:px-6 pt-4 sm:pt-5">
        <div className="max-w-[1240px] mx-auto relative rounded-[22px] overflow-hidden shadow-[0_8px_28px_rgba(3,78,162,0.1)]">
          <div
            ref={slidesRef}
            onScroll={handleScroll}
            onPointerDown={() => setPaused(true)}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
          >
            {slides.map((slide, idx) => (
              <div
                key={idx}
                className="relative flex-[0_0_100%] snap-start h-[310px] sm:h-[360px] lg:aspect-[12/4.4] lg:h-auto bg-[#034ea2]"
              >
                <SafeImage
                  src={slide.img}
                  alt={`${slide.titleStart}${slide.highlight}${slide.titleEnd}`}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#022a5e]/92 via-[#022a5e]/60 to-transparent" />
                <div className="relative h-full p-6 sm:p-10 lg:px-14 flex flex-col justify-end sm:justify-center items-start gap-3 text-white">
                  {slide.isH1 ? (
                    <h1 className="font-display font-extrabold text-[clamp(1.5rem,3.4vw,2.75rem)] leading-[1.15] max-w-[14em]">
                      {slide.titleStart}
                      <span className="text-[#f39200]">{slide.highlight}</span>
                      {slide.titleEnd}
                    </h1>
                  ) : (
                    <p className="font-display font-extrabold text-[clamp(1.5rem,3.4vw,2.75rem)] leading-[1.15] max-w-[14em]">
                      {slide.titleStart}
                      <span className="text-[#f39200]">{slide.highlight}</span>
                      {slide.titleEnd}
                    </p>
                  )}
                  <p className="text-sm sm:text-base text-[#dbe8fa] max-w-[40ch] leading-relaxed">
                    {slide.desc}
                  </p>
                  {slide.action === 'book' ? (
                    <button
                      type="button"
                      onClick={onBookClick}
                      className="mt-1 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#f39200] hover:bg-[#db8200] text-white font-bold text-[15px] transition-colors cursor-pointer"
                    >
                      {slide.cta} →
                    </button>
                  ) : (
                    <a
                      href={slide.href}
                      className="mt-1 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#f39200] hover:bg-[#db8200] text-white font-bold text-[15px] transition-colors"
                    >
                      {slide.cta} →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Left / Right arrows */}
          <button
            type="button"
            onClick={() => {
              setPaused(true);
              goTo(current - 1);
            }}
            aria-label={lang === 'vi' ? 'Slide trước' : 'Previous slide'}
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/85 hover:bg-white text-[#034ea2] items-center justify-center shadow cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPaused(true);
              goTo(current + 1);
            }}
            aria-label={lang === 'vi' ? 'Slide tiếp' : 'Next slide'}
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/85 hover:bg-white text-[#034ea2] items-center justify-center shadow cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                aria-current={current === idx}
                onClick={() => {
                  setPaused(true);
                  goTo(idx);
                }}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  current === idx ? 'w-7 bg-[#f39200]' : 'w-2.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Welcome 4 Portrait Cards (exact Mẫu 7) */}
      <section id="welcome" className="px-4 sm:px-6 py-12 sm:py-16 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <h2 className="font-display font-extrabold text-[clamp(1.6rem,3vw,2.25rem)] text-[#034ea2] text-center leading-tight">
            {lang === 'vi'
              ? `Chào mừng đến với ${config.companyName.vi}`
              : `Welcome to ${config.companyName.en}`}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8">
            {bizPillars.map((item) => (
              <a
                key={item.title}
                href="#services"
                className="group bg-white rounded-[18px] overflow-hidden border border-[#dde7f2] shadow-[0_6px_20px_rgba(3,78,162,0.06)] flex flex-col transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/5] bg-[#eef6fd] overflow-hidden">
                  <SafeImage
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 bottom-3 bg-white rounded-lg px-2 py-1 inline-flex items-center gap-1.5 font-display font-extrabold text-[13px] text-[#034ea2] shadow-sm">
                    <img src={DDN_LOGO} alt="" className="w-[22px] h-[22px] object-contain" />
                    DDN
                  </span>
                </div>
                <div className="p-4 sm:px-5 sm:pb-5 flex-1">
                  <h3 className="font-display font-bold text-[17.5px] text-[#034ea2]">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] text-[#566577] mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="#about"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#f39200] hover:bg-[#db8200] text-white font-bold text-[15px] transition-colors"
            >
              {lang === 'vi' ? 'Về chúng tôi' : 'About us'} →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
