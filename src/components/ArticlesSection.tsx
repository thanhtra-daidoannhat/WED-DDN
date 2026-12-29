import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { Article, Language } from '../types/cms';
import { SafeImage } from './SafeImage';

interface ArticlesSectionProps {
  lang: Language;
  articles: Article[];
  onReadArticle?: (article: Article | null) => void;
}

export function ArticlesSection({ lang, articles, onReadArticle }: ArticlesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const published = useMemo(() => articles.filter((a) => a.published), [articles]);

  const categories = useMemo(() => {
    const map = new Map<string, { vi: string; en: string }>();
    published.forEach((a) => map.set(a.category.vi, a.category));
    return Array.from(map.values());
  }, [published]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return published;
    return published.filter((a) => a.category.vi === selectedCategory);
  }, [published, selectedCategory]);

  const openArticle = (article: Article) => {
    setActiveArticle(article);
    onReadArticle?.(article);
  };

  const closeArticle = () => {
    setActiveArticle(null);
    onReadArticle?.(null);
  };

  return (
    <section id="articles" className="bg-white px-4 sm:px-6 py-12 sm:py-16 border-t border-[#dde7f2]">
      <div className="max-w-[1240px] mx-auto">
        <h2 className="font-display font-extrabold text-[clamp(1.6rem,3vw,2.25rem)] text-[#034ea2] text-center">
          {lang === 'vi' ? 'Tin tức – Kiến thức môi trường' : 'News & technical insights'}
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mt-5 mb-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[36px] px-4 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#034ea2] border-[#034ea2] text-white'
                : 'bg-white border-[#dde7f2] text-[#0f2a3a] hover:border-[#034ea2]'
            }`}
          >
            {lang === 'vi' ? 'Tất cả' : 'All'}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.vi}
              type="button"
              onClick={() => setSelectedCategory(cat.vi)}
              className={`min-h-[36px] px-4 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                selectedCategory === cat.vi
                  ? 'bg-[#034ea2] border-[#034ea2] text-white'
                  : 'bg-white border-[#dde7f2] text-[#0f2a3a] hover:border-[#034ea2]'
              }`}
            >
              {cat[lang]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((article) => (
            <article
              key={article.id}
              onClick={() => openArticle(article)}
              className="group bg-white border border-[#dde7f2] rounded-[18px] overflow-hidden flex flex-col cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 shadow-[0_6px_20px_rgba(3,78,162,0.05)]"
            >
              <div className="aspect-[16/10] bg-[#eef6fd] overflow-hidden">
                <SafeImage
                  src={article.img}
                  alt={article.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <small className="text-[#f39200] font-bold text-xs tabular-nums">
                  {article.category[lang]} · {article.publishedAt}
                </small>
                <h3 className="font-display font-bold text-[17px] leading-snug text-[#034ea2] mt-1.5 mb-2 group-hover:text-[#022a5e]">
                  {article.title[lang]}
                </h3>
                <p className="text-sm text-[#566577] leading-relaxed line-clamp-3 flex-1">
                  {article.excerpt[lang]}
                </p>
                <span className="mt-4 text-sm font-bold text-[#034ea2]">
                  {lang === 'vi' ? 'Đọc thêm' : 'Read more'} →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#021a3a]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeArticle}
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title[lang]}
        >
          <article
            className="bg-white rounded-[20px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#eef6fd]">
              <SafeImage
                src={activeArticle.img}
                alt={activeArticle.title[lang]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={closeArticle}
                aria-label="Đóng"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#0f2a3a] flex items-center justify-center shadow hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold text-[#f39200] mb-2 tabular-nums">
                {activeArticle.category[lang]} · {activeArticle.publishedAt} · {activeArticle.author}
              </p>
              <h3 className="font-display font-extrabold text-2xl leading-snug text-[#034ea2] mb-4">
                {activeArticle.title[lang]}
              </h3>
              <div className="space-y-4 text-[15.5px] leading-[1.7] text-[#0f2a3a] whitespace-pre-line">
                {activeArticle.content[lang].split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-7 pt-5 border-t border-[#dde7f2] flex justify-end">
                <button
                  type="button"
                  onClick={closeArticle}
                  className="min-h-[42px] px-6 rounded-full bg-[#034ea2] hover:bg-[#022a5e] text-white text-sm font-bold cursor-pointer"
                >
                  {lang === 'vi' ? 'Đóng' : 'Close'}
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
