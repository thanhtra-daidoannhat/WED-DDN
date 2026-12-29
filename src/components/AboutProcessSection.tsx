import { ABOUT_CONTENT } from '../data/seedData';
import { Language } from '../types/cms';

interface AboutProcessSectionProps {
  lang: Language;
}

export function AboutProcessSection({ lang }: AboutProcessSectionProps) {
  return (
    <section id="about" className="ddn-tint-bg px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto">
        <h2 className="font-display font-extrabold text-[clamp(1.6rem,3vw,2.25rem)] text-[#034ea2] text-center">
          {lang === 'vi' ? 'Phát triển bền vững' : 'Sustainability'}
        </h2>

        {/* Vision & Mission 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-7">
          <div className="bg-white p-6 rounded-[14px] border border-[#dde7f2]">
            <h3 className="font-display font-bold text-[18px] text-[#034ea2] mb-2">
              {lang === 'vi' ? 'Tầm nhìn' : 'Vision'}
            </h3>
            <p className="text-[15.5px] text-[#0f2a3a] leading-relaxed">
              {ABOUT_CONTENT.vision[lang]}
            </p>
          </div>
          <div className="bg-white p-6 rounded-[14px] border border-[#dde7f2]">
            <h3 className="font-display font-bold text-[18px] text-[#034ea2] mb-2">
              {lang === 'vi' ? 'Sứ mệnh' : 'Mission'}
            </h3>
            <p className="text-[15.5px] text-[#0f2a3a] leading-relaxed">
              {ABOUT_CONTENT.mission[lang]}
            </p>
          </div>
        </div>

        {/* 4 Core Values (Nhân - Tâm - Tầm - Tín) exact Mẫu 7 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {ABOUT_CONTENT.values.map((val) => (
            <div
              key={val.vi}
              className="bg-white p-5 border border-[#dde7f2] border-t-[3px] border-t-[#034ea2] rounded-b-[14px]"
            >
              <b className="font-display text-[32px] font-extrabold text-[#034ea2] block leading-none">
                {val.vi}
              </b>
              <i className="not-italic text-[13px] text-[#566577] block mt-1">
                {val.en}
              </i>
              <p className="text-[15px] text-[#0f2a3a] mt-2.5 leading-relaxed">
                {lang === 'vi' ? val.dvi : val.den}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
