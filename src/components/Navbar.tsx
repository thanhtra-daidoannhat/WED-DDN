import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Phone, Search } from 'lucide-react';
import { DDN_LOGO } from '../data/seedData';
import { Language, SiteConfig } from '../types/cms';

interface NavbarProps {
  lang: Language;
  config: SiteConfig;
  onToggleLang: (next: Language) => void;
  onSearchProjects: (q: string) => void;
}

export function Navbar({
  lang,
  config,
  onToggleLang,
  onSearchProjects,
}: NavbarProps) {
  const [supportOpen, setSupportOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [activeId, setActiveId] = useState('welcome');
  const ddRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { id: 'welcome', href: '#welcome', label: lang === 'vi' ? 'Giới thiệu' : 'About' },
    { id: 'about', href: '#about', label: lang === 'vi' ? 'Tầm nhìn – Sứ mệnh' : 'Vision & mission' },
    { id: 'services', href: '#services', label: lang === 'vi' ? 'Sản phẩm – Dịch vụ' : 'Products & services' },
    { id: 'highlights', href: '#highlights', label: lang === 'vi' ? 'Dự án' : 'Projects' },
    { id: 'support', href: '#support', label: lang === 'vi' ? 'Hỗ trợ khách hàng' : 'Customer support' },
    { id: 'contact', href: '#contact', label: lang === 'vi' ? 'Tuyển dụng – Liên hệ' : 'Careers & contact' },
  ];

  // Close support dropdown on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setSupportOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // Scroll-spy for active rounded nav button
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchProjects(keyword);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_2px_12px_rgba(3,78,162,0.08)]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-2.5">
        {/* Row 1: Brand + Search + Support Dropdown + Contact + VN/EN */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
          <a href="#top" className="flex items-center gap-2.5 mr-auto group min-w-0">
            <img
              src={DDN_LOGO}
              alt="Logo DDN"
              className="w-11 sm:w-[52px] h-11 sm:h-[52px] object-contain shrink-0"
            />
            <span className="font-display font-extrabold text-[#034ea2] text-[13.5px] sm:text-[16.5px] leading-[1.15] max-w-[15em]">
              {lang === 'vi' ? 'CÔNG TY CỔ PHẦN ĐẠI ĐOÀN NHẤT' : 'DAI DOAN NHAT JOINT STOCK COMPANY'}{' '}
              <span className="text-[#f39200]">(DDN)</span>
            </span>
          </a>

          {/* Search box */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="order-5 md:order-none w-full md:w-[240px] lg:w-[260px] flex items-center border border-[#dde7f2] rounded-full pl-4 pr-1.5 min-h-[40px] bg-white focus-within:border-[#034ea2] transition-colors"
          >
            <input
              type="search"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                onSearchProjects(e.target.value);
              }}
              placeholder={lang === 'vi' ? 'Từ khóa' : 'Keyword'}
              aria-label={lang === 'vi' ? 'Tìm kiếm dự án' : 'Search projects'}
              className="border-0 bg-transparent text-sm text-[#0f2a3a] placeholder:text-[#7c8ea2] flex-1 min-w-0 py-1.5 focus:outline-none"
            />
            <button
              type="submit"
              aria-label={lang === 'vi' ? 'Tìm' : 'Search'}
              className="w-8 h-8 flex items-center justify-center text-[#034ea2] rounded-full hover:bg-[#eef6fd] shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[2.4]" />
            </button>
          </form>

          {/* Support Dropdown */}
          <div className="relative hidden sm:block" ref={ddRef}>
            <button
              type="button"
              onClick={() => setSupportOpen((v) => !v)}
              aria-expanded={supportOpen}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full border border-[#dde7f2] bg-white text-[#0f2a3a] text-[13.5px] font-semibold hover:border-[#034ea2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#034ea2]" aria-hidden="true" />
              <span>{lang === 'vi' ? 'Hỗ trợ' : 'Support'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#566577]" aria-hidden="true" />
            </button>

            {supportOpen && (
              <div className="absolute right-0 top-[46px] bg-white border border-[#dde7f2] rounded-2xl p-2 min-w-[250px] shadow-[0_10px_30px_rgba(2,42,94,0.14)] z-50">
                <a
                  href={`tel:${config.phoneRaw}`}
                  className="block px-3 py-2 rounded-lg hover:bg-[#eef6fd] text-sm"
                >
                  <b className="text-[#034ea2] tabular-nums">{config.phoneDisplay}</b>
                  <span className="block text-xs text-[#566577]">
                    {lang === 'vi' ? 'Hotline kỹ thuật & báo giá' : 'Technical & sales hotline'}
                  </span>
                </a>
                <a
                  href={config.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-3 py-2 rounded-lg hover:bg-[#eef6fd] text-sm text-[#0f2a3a]"
                >
                  Zalo: {config.phoneDisplay}
                </a>
                <a
                  href={`mailto:${config.email}`}
                  className="block px-3 py-2 rounded-lg hover:bg-[#eef6fd] text-sm text-[#0f2a3a] break-all"
                >
                  {config.email}
                </a>
                <a
                  href="#support"
                  onClick={() => setSupportOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#eef6fd] text-sm text-[#034ea2] font-semibold"
                >
                  {lang === 'vi' ? 'Gửi yêu cầu hỗ trợ' : 'Send a support request'}
                </a>
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center min-h-[40px] px-3.5 rounded-full border border-[#dde7f2] bg-white text-[#0f2a3a] text-[13.5px] font-semibold hover:border-[#034ea2] transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Liên hệ' : 'Contact'}
          </a>

          {/* VN / EN toggle */}
          <div className="flex items-center bg-[#eef6fd] rounded-full p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleLang('vi')}
              aria-pressed={lang === 'vi'}
              className={`min-h-[34px] min-w-[38px] px-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                lang === 'vi' ? 'bg-[#034ea2] text-white' : 'text-[#566577] hover:text-[#034ea2]'
              }`}
            >
              VN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] min-w-[38px] px-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                lang === 'en' ? 'bg-[#034ea2] text-white' : 'text-[#566577] hover:text-[#034ea2]'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Row 2: Pill-rounded navigation matching Mẫu 7 */}
        <nav
          aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}
          className="mt-2.5 flex items-center lg:justify-end gap-2 overflow-x-auto no-scrollbar pb-0.5"
        >
          {navItems.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`flex-none border rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#034ea2] border-[#034ea2] text-white'
                    : 'bg-white border-[#dde7f2] text-[#0f2a3a] hover:border-[#034ea2] hover:text-[#034ea2]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
