import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Language, Project, ProjectCategory } from '../types/cms';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  lang: Language;
  projects: Project[];
  externalQuery?: string;
  onBookSimilar: (serviceId: string, note: string) => void;
}

export function PortfolioSection({
  lang,
  projects,
  externalQuery = '',
  onBookSimilar,
}: PortfolioSectionProps) {
  const carRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  const publishedProjects = useMemo(() => projects.filter((p) => p.published), [projects]);

  const filteredTableRows = useMemo(() => {
    const q = externalQuery.trim().toLowerCase();
    if (!q) return publishedProjects;
    return publishedProjects.filter(
      (p) =>
        p.title.vi.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.loc.toLowerCase().includes(q) ||
        p.std.vi.toLowerCase().includes(q)
    );
  }, [publishedProjects, externalQuery]);

  const scrollCar = (dir: -1 | 1) => {
    const el = carRef.current;
    if (!el || !el.firstElementChild) return;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + 14;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const mapCatToService = (cat: ProjectCategory) => (cat === 'air' ? 'air' : cat === 'water' ? 'ro' : 'ww');

  return (
    <div className="ddn-tint-bg">
      {/* Split 4/7 Featured Projects Carousel (exact Mẫu 7) */}
      <section id="highlights" className="px-4 sm:px-6 pt-12 sm:pt-16 pb-8">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative pt-2">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute right-0 -top-6 font-serif font-extrabold text-[130px] leading-none text-[#034ea2]/12 pointer-events-none select-none"
            >
              ”
            </span>
            <h2 className="font-display font-extrabold text-[clamp(1.6rem,3vw,2.25rem)] text-[#034ea2] text-left leading-[1.15] relative">
              {lang === 'vi'
                ? `${publishedProjects.length} dự án tiêu biểu. Một cam kết chất lượng.`
                : `${publishedProjects.length} featured projects. One commitment to quality.`}
            </h2>
            <p className="text-[15.5px] text-[#566577] mt-4 mb-6 leading-relaxed relative">
              {lang === 'vi'
                ? 'Từ trạm xử lý nước thải sinh hoạt 5 m³/ngày đến nâng cấp nhà máy 2.000 m³/ngày đêm cho khu công nghiệp: mọi công trình đều được bàn giao đạt quy chuẩn đầu ra.'
                : 'From a 5 m³/day domestic station to a 2,000 m³/day industrial upgrade: every project handed over to discharge standard.'}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#f39200] hover:bg-[#db8200] text-white font-bold text-[15px] transition-colors"
            >
              {lang === 'vi' ? 'Yêu cầu tư vấn' : 'Request a consultation'} →
            </a>
            <div className="flex gap-2 mt-5">
              <button
                type="button"
                onClick={() => scrollCar(-1)}
                aria-label={lang === 'vi' ? 'Trước' : 'Previous'}
                className="w-11 h-11 rounded-full border border-[#dde7f2] bg-white hover:border-[#034ea2] text-[#034ea2] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCar(1)}
                aria-label={lang === 'vi' ? 'Sau' : 'Next'}
                className="w-11 h-11 rounded-full border border-[#dde7f2] bg-white hover:border-[#034ea2] text-[#034ea2] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <div
              ref={carRef}
              className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2.5 no-scrollbar"
            >
              {publishedProjects.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => setSelected(project)}
                  className="flex-[0_0_min(300px,82%)] snap-start bg-white border border-[#dde7f2] border-b-[3px] border-b-[#f39200] rounded-[14px] overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#eef6fd] overflow-hidden">
                    <SafeImage
                      src={project.img}
                      alt={project.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3.5 sm:p-4 flex flex-col flex-1">
                    <small className="text-[#f39200] font-bold text-xs tabular-nums">
                      {lang === 'vi' ? 'Dự án' : 'Project'} {String(idx + 1).padStart(2, '0')}
                    </small>
                    <h3 className="font-display font-bold text-[15.5px] text-[#034ea2] mt-1 mb-1.5 leading-snug">
                      {project.title[lang]}
                    </h3>
                    <p className="text-[13.5px] text-[#566577] leading-relaxed mt-auto">
                      {project.loc}
                      <br />
                      {project.client}
                      <br />
                      <b className="text-[#0f2a3a]">{project.std[lang]}</b>
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="text-[13px] text-[#566577] mt-2">
              {lang === 'vi'
                ? 'Ảnh minh họa từ hồ sơ năng lực.'
                : 'Illustrative photos from the company profile.'}
            </p>
          </div>
        </div>
      </section>

      {/* Project List Table (exact Mẫu 7) */}
      <section id="projects" className="px-4 sm:px-6 pb-12 sm:pb-16 pt-2">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="font-display font-bold text-[20px] text-[#034ea2]">
              {lang === 'vi' ? 'Danh sách dự án' : 'Project list'}
            </h3>
            {externalQuery.trim() && (
              <p className="text-sm text-[#566577] tabular-nums">
                {lang === 'vi' ? 'Kết quả cho' : 'Results for'} “{externalQuery.trim()}”: {filteredTableRows.length}
              </p>
            )}
          </div>

          <div className="bg-white rounded-[18px] border border-[#dde7f2] overflow-hidden shadow-[0_4px_18px_rgba(3,78,162,0.05)]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[14.5px] text-left">
                <thead className="hidden sm:table-header-group">
                  <tr className="bg-[#034ea2] text-white">
                    <th className="py-3 px-3.5 font-bold whitespace-nowrap">#</th>
                    <th className="py-3 px-3.5 font-bold whitespace-nowrap">
                      {lang === 'vi' ? 'Hạng mục' : 'Scope'}
                    </th>
                    <th className="py-3 px-3.5 font-bold whitespace-nowrap">
                      {lang === 'vi' ? 'Địa điểm' : 'Location'}
                    </th>
                    <th className="py-3 px-3.5 font-bold whitespace-nowrap">
                      {lang === 'vi' ? 'Chủ đầu tư' : 'Client'}
                    </th>
                    <th className="py-3 px-3.5 font-bold whitespace-nowrap">
                      {lang === 'vi' ? 'Tiêu chuẩn đầu ra' : 'Standard'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTableRows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-[#566577]">
                        {lang === 'vi' ? 'Không tìm thấy dự án phù hợp từ khóa.' : 'No projects matched your search.'}
                      </td>
                    </tr>
                  ) : (
                    filteredTableRows.map((p, i) => (
                      <tr
                        key={p.id}
                        onClick={() => setSelected(p)}
                        className="grid sm:table-row px-4 py-3 sm:p-0 border-b border-[#dde7f2] last:border-b-0 even:bg-[#eef6fd]/60 hover:bg-[#e5f1fc] cursor-pointer transition-colors"
                      >
                        <td className="sm:py-3 sm:px-3.5 font-extrabold text-[#f39200] whitespace-nowrap tabular-nums align-top">
                          {String(i + 1).padStart(2, '0')}
                        </td>
                        <td className="sm:py-3 sm:px-3.5 font-semibold sm:font-normal text-[#0f2a3a] align-top">
                          {p.title[lang]}
                        </td>
                        <td className="sm:py-3 sm:px-3.5 text-[#566577] sm:text-[#0f2a3a] text-[13.5px] sm:text-[14.5px] align-top">
                          {p.loc}
                        </td>
                        <td className="sm:py-3 sm:px-3.5 text-[#566577] sm:text-[#0f2a3a] text-[13.5px] sm:text-[14.5px] align-top">
                          {p.client}
                        </td>
                        <td className="sm:py-3 sm:px-3.5 text-[#034ea2] font-medium text-[13px] sm:text-[14px] align-top">
                          {p.std[lang]}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Project Detail */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#021a3a]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title[lang]}
        >
          <div
            className="bg-white rounded-[20px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#034ea2]">
              <SafeImage
                src={selected.img}
                alt={selected.title[lang]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Đóng"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#0f2a3a] flex items-center justify-center shadow hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold text-[#f39200] mb-1.5 tabular-nums">
                {selected.year} · {selected.loc}
              </p>
              <h3 className="font-display font-extrabold text-2xl text-[#034ea2] mb-3">
                {selected.title[lang]}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#566577] mb-5">
                {selected.summary[lang]}
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-b border-[#dde7f2] mb-6 text-sm">
                <div>
                  <dt className="text-xs text-[#566577]">{lang === 'vi' ? 'Chủ đầu tư' : 'Client'}</dt>
                  <dd className="font-semibold text-[#0f2a3a] mt-0.5">{selected.client}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#566577]">{lang === 'vi' ? 'Tiêu chuẩn đầu ra' : 'Standard'}</dt>
                  <dd className="font-semibold text-[#034ea2] mt-0.5">{selected.std[lang]}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#566577]">{lang === 'vi' ? 'Địa điểm' : 'Location'}</dt>
                  <dd className="font-semibold text-[#0f2a3a] mt-0.5">{selected.loc}</dd>
                </div>
                {selected.cap ? (
                  <div>
                    <dt className="text-xs text-[#566577]">{lang === 'vi' ? 'Công suất' : 'Capacity'}</dt>
                    <dd className="font-semibold text-[#0f2a3a] tabular-nums mt-0.5">
                      {selected.cap.toLocaleString('vi-VN')} m³/{lang === 'vi' ? 'ngày đêm' : 'day'}
                    </dd>
                  </div>
                ) : null}
              </dl>
              <div className="flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="min-h-[42px] px-5 rounded-full border border-[#dde7f2] text-sm font-semibold text-[#566577] hover:bg-[#eef6fd] cursor-pointer"
                >
                  {lang === 'vi' ? 'Đóng' : 'Close'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const p = selected;
                    setSelected(null);
                    onBookSimilar(
                      mapCatToService(p.cat),
                      `${lang === 'vi' ? 'Tư vấn giải pháp tương tự' : 'Inquiry similar to'}: ${p.title[lang]}`
                    );
                  }}
                  className="min-h-[42px] px-5 rounded-full bg-[#f39200] hover:bg-[#db8200] text-white text-sm font-bold cursor-pointer"
                >
                  {lang === 'vi' ? 'Tư vấn dự án tương tự' : 'Request similar project'} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
