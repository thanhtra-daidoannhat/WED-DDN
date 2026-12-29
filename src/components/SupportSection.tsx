import {
  Calendar,
  ClipboardCheck,
  Droplets,
  FileText,
  Leaf,
  MessageSquare,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Language } from '../types/cms';

interface SupportSectionProps {
  lang: Language;
  phoneDisplay: string;
  onSelectSupport: (serviceId: string, prefixText: string) => void;
}

const SUPPORT_TILES = [
  {
    key: 'survey',
    icon: ClipboardCheck,
    color: '#e0712b',
    bg: '#fde8d9',
    title: { vi: 'Yêu cầu khảo sát', en: 'Site survey' },
    items: [
      { vi: 'Khảo sát hiện trạng', en: 'Site assessment' },
      { vi: 'Lấy mẫu nước thải', en: 'Wastewater sampling' },
    ],
    serviceId: 'ww',
  },
  {
    key: 'quote',
    icon: FileText,
    color: '#3b5bdb',
    bg: '#e1e7ff',
    title: { vi: 'Báo giá', en: 'Quotation' },
    items: [
      { vi: 'Hệ thống XLNT', en: 'WWTP' },
      { vi: 'Thiết bị, vật tư', en: 'Equipment' },
    ],
    serviceId: 'ww',
  },
  {
    key: 'wrench',
    icon: Wrench,
    color: '#0c8a6c',
    bg: '#dcf5ec',
    title: { vi: 'Bảo trì – bảo hành', en: 'Maintenance' },
    items: [
      { vi: 'Bảo trì định kỳ', en: 'Scheduled' },
      { vi: 'Sự cố hệ thống', en: 'Breakdowns' },
    ],
    serviceId: 'om',
  },
  {
    key: 'shield',
    icon: ShieldCheck,
    color: '#7048e8',
    bg: '#ece6ff',
    title: { vi: 'Hồ sơ môi trường', en: 'Environmental permits' },
    items: [
      { vi: 'ĐTM, giấy phép', en: 'EIA, permits' },
      { vi: 'Đăng ký môi trường', en: 'Registration' },
    ],
    serviceId: 'env',
  },
  {
    key: 'leaf',
    icon: Leaf,
    color: '#2b8a3e',
    bg: '#e3f6e6',
    title: { vi: 'Xử lý khí thải', en: 'Air emission' },
    items: [
      { vi: 'Bụi, SOx, NOx, VOC', en: 'Dust, SOx, NOx, VOC' },
      { vi: 'Máy phát điện', en: 'Generators' },
    ],
    serviceId: 'air',
  },
  {
    key: 'drop',
    icon: Droplets,
    color: '#1c7ed6',
    bg: '#dcefff',
    title: { vi: 'Lọc nước gia đình', en: 'Home filtration' },
    items: [
      { vi: 'Máy lọc R.O', en: 'R.O purifiers' },
      { vi: 'Thay lõi lọc', en: 'Cartridges' },
    ],
    serviceId: 'home',
  },
  {
    key: 'chat',
    icon: MessageSquare,
    color: '#d6336c',
    bg: '#ffe3ec',
    title: { vi: 'Tư vấn kỹ thuật', en: 'Technical advice' },
    items: [
      { vi: 'Hotline 0962 638 358', en: 'Hotline 0962 638 358' },
      { vi: 'Zalo', en: 'Zalo' },
    ],
    serviceId: 'ww',
  },
  {
    key: 'cal',
    icon: Calendar,
    color: '#e67700',
    bg: '#fff1d6',
    title: { vi: 'Vận hành thuê', en: 'Outsourced O&M' },
    items: [
      { vi: 'Vận hành hằng ngày', en: 'Daily operation' },
      { vi: 'Đào tạo chuyển giao', en: 'Training' },
    ],
    serviceId: 'om',
  },
];

export function SupportSection({ lang, phoneDisplay, onSelectSupport }: SupportSectionProps) {
  return (
    <section id="support" className="bg-white px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto">
        <h2 className="font-display font-extrabold text-[clamp(1.6rem,3vw,2.25rem)] text-[#034ea2] text-center">
          {lang === 'vi' ? 'Hỗ trợ khách hàng' : 'Customer support'}
        </h2>
        <p className="text-center text-[#566577] mt-2 max-w-[60ch] mx-auto text-[15.5px]">
          {lang === 'vi'
            ? 'Chọn nhu cầu, chúng tôi điền sẵn biểu mẫu để bạn gửi nhanh.'
            : 'Pick a need and we prefill the form for you.'}
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-[18px] mt-8">
          {SUPPORT_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.key}
                type="button"
                onClick={() => onSelectSupport(tile.serviceId, `${tile.title[lang]}: `)}
                className="bg-white rounded-[18px] px-3 py-5 sm:px-5 sm:py-6 text-center border border-[#dde7f2] shadow-[0_6px_20px_rgba(3,78,162,0.06)] flex flex-col items-center gap-2.5 hover:border-[#034ea2] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span
                  className="w-[60px] h-[60px] sm:w-[76px] sm:h-[76px] rounded-full grid place-items-center shrink-0"
                  style={{ backgroundColor: tile.bg }}
                >
                  <Icon
                    className="w-7 h-7 sm:w-9 sm:h-9 stroke-[1.7]"
                    style={{ color: tile.color }}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="font-display font-bold text-[15px] sm:text-[18px] text-[#0f2a3a] leading-snug">
                  {tile.title[lang]}
                </h3>
                <ul className="hidden sm:block text-[14px] text-[#566577] space-y-0.5">
                  {tile.items.map((item) => (
                    <li key={item.vi}>
                      - {tile.key === 'chat' && item.vi.startsWith('Hotline')
                        ? `Hotline ${phoneDisplay}`
                        : item[lang]}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
