import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { AboutProcessSection } from './components/AboutProcessSection';
import { AdminDashboard } from './components/AdminDashboard';
import { ArticlesSection } from './components/ArticlesSection';
import { BookingContactSection } from './components/BookingContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { SupportSection } from './components/SupportSection';
import { SERVICES_DATA } from './data/seedData';
import {
  loadArticles,
  loadBookings,
  loadProjects,
  loadSiteConfig,
  resetAllData,
  saveArticles,
  saveBookings,
  saveProjects,
  saveSiteConfig,
} from './lib/storage';
import { Article, BookingInquiry, Language, Project, SiteConfig } from './types/cms';

// The admin screen has no login and only edits this browser's data, so it is
// available in AI Studio / local dev only and is left out of the public build.
const ADMIN_ENABLED = import.meta.env.DEV;

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('ddn-lang');
      return saved === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  const [view, setView] = useState<'site' | 'admin'>('site');
  const [projects, setProjects] = useState<Project[]>(() => loadProjects());
  const [articles, setArticles] = useState<Article[]>(() => loadArticles());
  const [bookings, setBookings] = useState<BookingInquiry[]>(() => loadBookings());
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [headerSearch, setHeaderSearch] = useState('');

  // Booking form pre-fill state
  const [prefillServiceId, setPrefillServiceId] = useState<string | undefined>(undefined);
  const [prefillMessage, setPrefillMessage] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('ddn-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Dynamic SEO updates
  useEffect(() => {
    const title =
      view === 'admin'
        ? `Quản trị – ${config.shortName}`
        : activeArticle
        ? `${activeArticle.title[lang]} | ${config.shortName}`
        : lang === 'en'
        ? `${config.companyName.en} – Turnkey Water & Environmental Solutions`
        : config.seoTitle;

    const description = activeArticle ? activeArticle.excerpt[lang] : config.seoDescription;
    document.title = title;

    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, [view, activeArticle, config, lang]);

  useEffect(() => {
    if (!ADMIN_ENABLED) return;
    const syncHash = () => {
      if (window.location.hash === '#admin') setView('admin');
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleOpenAdmin = () => {
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleExitAdmin = () => {
    setView('site');
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const scrollToBooking = (serviceId?: string, note?: string) => {
    if (serviceId) setPrefillServiceId(serviceId);
    if (note !== undefined) setPrefillMessage(note);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        document.getElementById('booking-name')?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleSaveProjects = (next: Project[]) => {
    setProjects(next);
    saveProjects(next);
  };

  const handleSaveArticles = (next: Article[]) => {
    setArticles(next);
    saveArticles(next);
  };

  const handleSaveBookings = (next: BookingInquiry[]) => {
    setBookings(next);
    saveBookings(next);
  };

  const handleSaveConfig = (next: SiteConfig) => {
    setConfig(next);
    saveSiteConfig(next);
  };

  const handleCreateBooking = (
    payload: Omit<BookingInquiry, 'id' | 'code' | 'status' | 'adminNote' | 'createdAt'>
  ): BookingInquiry => {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const created: BookingInquiry = {
      ...payload,
      id: `bk-${Date.now()}`,
      code: `DDN-${new Date().getFullYear()}-${rand}`,
      status: 'pending',
      adminNote: '',
      createdAt: new Date().toISOString(),
    };
    const next = [created, ...bookings];
    setBookings(next);
    saveBookings(next);
    return created;
  };

  const handleResetAll = () => {
    const fresh = resetAllData();
    setProjects(fresh.projects);
    setArticles(fresh.articles);
    setBookings(fresh.bookings);
    setConfig(fresh.config);
  };

  const handleImportAll = (payload: {
    projects: Project[];
    articles: Article[];
    bookings: BookingInquiry[];
    config: SiteConfig;
  }) => {
    handleSaveProjects(payload.projects);
    handleSaveArticles(payload.articles);
    handleSaveBookings(payload.bookings);
    handleSaveConfig(payload.config);
  };

  if (import.meta.env.DEV && view === 'admin') {
    return (
      <AdminDashboard
        projects={projects}
        articles={articles}
        bookings={bookings}
        config={config}
        onSaveProjects={handleSaveProjects}
        onSaveArticles={handleSaveArticles}
        onSaveBookings={handleSaveBookings}
        onSaveConfig={handleSaveConfig}
        onResetAll={handleResetAll}
        onImportAll={handleImportAll}
        onExit={handleExitAdmin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#0f2a3a] flex flex-col">
      <Navbar
        lang={lang}
        config={config}
        onToggleLang={setLang}
        onSearchProjects={setHeaderSearch}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          config={config}
          projectCount={projects.filter((p) => p.published).length}
          onBookClick={() => scrollToBooking()}
        />

        <AboutProcessSection lang={lang} />

        <ServicesSection
          lang={lang}
          services={SERVICES_DATA}
          onSelectServiceForBooking={(svcId) => scrollToBooking(svcId)}
        />

        <PortfolioSection
          lang={lang}
          projects={projects}
          externalQuery={headerSearch}
          onBookSimilar={(svcId, note) => scrollToBooking(svcId, note)}
        />

        <SupportSection
          lang={lang}
          phoneDisplay={config.phoneDisplay}
          onSelectSupport={(svcId, prefix) => scrollToBooking(svcId, prefix)}
        />

        <ArticlesSection
          lang={lang}
          articles={articles}
          onReadArticle={setActiveArticle}
        />

        <BookingContactSection
          lang={lang}
          config={config}
          services={SERVICES_DATA}
          prefillServiceId={prefillServiceId}
          prefillMessage={prefillMessage}
          onCreateBooking={handleCreateBooking}
        />
      </main>

      <Footer
        lang={lang}
        config={config}
        services={SERVICES_DATA}
        onOpenAdmin={ADMIN_ENABLED ? handleOpenAdmin : undefined}
      />

      {/* Floating Zalo & Call buttons bottom-right matching Mẫu 7 */}
      <div className="fixed right-4 bottom-4 z-40 grid gap-2.5">
        <a
          href={config.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-[52px] h-[52px] rounded-full bg-[#0068ff] hover:bg-[#0055d4] text-white font-extrabold text-[12px] grid place-items-center shadow-[0_6px_16px_rgba(0,0,0,0.22)] transition-colors"
        >
          Zalo
        </a>
        <a
          href={`tel:${config.phoneRaw}`}
          aria-label={lang === 'vi' ? 'Gọi hotline' : 'Call hotline'}
          className="w-[52px] h-[52px] rounded-full bg-[#f39200] hover:bg-[#db8200] text-white grid place-items-center shadow-[0_6px_16px_rgba(0,0,0,0.22)] transition-colors"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
