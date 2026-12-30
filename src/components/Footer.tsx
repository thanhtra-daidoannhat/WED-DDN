import { Language, ServiceItem, SiteConfig } from '../types/cms';

interface FooterProps {
  lang: Language;
  config: SiteConfig;
  services: ServiceItem[];
  onOpenAdmin?: () => void;
}

export function Footer({ lang, config, services, onOpenAdmin }: FooterProps) {
  return (
    <footer
      className="text-[#d6e4f7] text-[14.5px] px-4 sm:px-6 pt-10 pb-6"
      style={{ background: 'linear-gradient(180deg, #034ea2, #022a5e)' }}
    >
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-5">
          <b className="text-white text-base block">
            {lang === 'vi' ? 'CÔNG TY CỔ PHẦN ĐẠI ĐOÀN NHẤT' : 'DAI DOAN NHAT JOINT STOCK COMPANY'}
          </b>
          <p className="mt-2 leading-relaxed">
            {lang === 'vi' ? 'Trụ sở' : 'HQ'}: {config.offices[0]?.address[lang]}
          </p>
          {config.offices[1] && (
            <p className="mt-1 leading-relaxed">
              {lang === 'vi' ? 'VPĐD' : 'Rep. office'}: {config.offices[1].address[lang]}
            </p>
          )}
          <p className="mt-1.5 tabular-nums">
            MST: {config.taxCode} · Hotline:{' '}
            <a href={`tel:${config.phoneRaw}`} className="text-white font-semibold hover:underline">
              {config.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-white text-[15px] font-bold uppercase mb-2">
            {lang === 'vi' ? 'Dịch vụ' : 'Services'}
          </h3>
          <div className="grid gap-1">
            {services.map((s) => (
              <a key={s.id} href="#services" className="hover:text-white transition-colors">
                {s.title[lang]}
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-white text-[15px] font-bold uppercase mb-2">
            {lang === 'vi' ? 'Hỗ trợ' : 'Support'}
          </h3>
          <div className="grid gap-1">
            <a href="#support" className="hover:text-white transition-colors">
              {lang === 'vi' ? 'Yêu cầu khảo sát' : 'Survey request'}
            </a>
            <a href="#support" className="hover:text-white transition-colors">
              {lang === 'vi' ? 'Bảo trì, bảo hành' : 'Maintenance'}
            </a>
            <a href="#support" className="hover:text-white transition-colors">
              {lang === 'vi' ? 'Thay lõi lọc' : 'Cartridges'}
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-white text-[15px] font-bold uppercase mb-2">
            {onOpenAdmin ? (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-inherit font-inherit uppercase text-left hover:text-[#f39200] transition-colors cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-[#f39200]"
            >
              {lang === 'vi' ? 'Công ty' : 'Company'}
            </button>
            ) : lang === 'vi' ? (
              'Công ty'
            ) : (
              'Company'
            )}
          </h3>
          <div className="grid gap-1">
            <a href="#welcome" className="hover:text-white transition-colors">
              {lang === 'vi' ? 'Giới thiệu' : 'About'}
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              {lang === 'vi' ? 'Tầm nhìn – Sứ mệnh' : 'Vision & mission'}
            </a>
            <a href="#highlights" className="hover:text-white transition-colors">
              {lang === 'vi' ? 'Dự án' : 'Projects'}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {lang === 'vi' ? 'Tuyển dụng' : 'Careers'}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto border-t border-white/20 mt-6 pt-4 text-center text-sm">
        © 2026 {config.companyName[lang]}
      </div>
    </footer>
  );
}
