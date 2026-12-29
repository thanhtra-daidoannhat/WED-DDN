import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DDN_LOGO, GALLERY_ASSETS } from '../data/seedData';
import { compressImageFile, exportAllDataJson, generateSlug } from '../lib/storage';
import {
  Article,
  BookingInquiry,
  BookingStatus,
  Project,
  ProjectCategory,
  SiteConfig,
} from '../types/cms';
import { SafeImage } from './SafeImage';

type AdminTab = 'overview' | 'projects' | 'articles' | 'bookings' | 'settings';

interface AdminDashboardProps {
  projects: Project[];
  articles: Article[];
  bookings: BookingInquiry[];
  config: SiteConfig;
  onSaveProjects: (next: Project[]) => void;
  onSaveArticles: (next: Article[]) => void;
  onSaveBookings: (next: BookingInquiry[]) => void;
  onSaveConfig: (next: SiteConfig) => void;
  onResetAll: () => void;
  onImportAll: (payload: {
    projects: Project[];
    articles: Article[];
    bookings: BookingInquiry[];
    config: SiteConfig;
  }) => void;
  onExit: () => void;
}

const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: 'Chờ xác nhận',
  contacted: 'Đã liên hệ',
  surveyed: 'Đã khảo sát',
  completed: 'Hoàn thành',
};

const BOOKING_MODE_LABELS = {
  onsite: 'Khảo sát tận nơi',
  online: 'Tư vấn trực tuyến',
  office: 'Tại văn phòng',
};

const CAT_NAMES: Record<ProjectCategory, string> = {
  ww: 'Nước thải',
  air: 'Khí thải',
  water: 'Nước cấp & R.O',
};

function ImagePickerField({
  value,
  onChange,
  label = 'Hình ảnh đại diện',
}: {
  value: string;
  onChange: (nextUrl: string) => void;
  label?: string;
}) {
  const [showGallery, setShowGallery] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr('');
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file);
      onChange(dataUrl);
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Không thể tải ảnh');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2.5">
      <span className="block text-xs font-semibold text-[#3b526a]">{label}</span>
      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <div className="w-28 h-20 rounded-lg overflow-hidden border border-[#dbe5f0] bg-[#f4f8fc] shrink-0">
          <SafeImage src={value} alt="Xem trước ảnh" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/assets/aistudio/... hoặc dán URL ảnh"
            className="w-full min-h-[38px] px-3 text-xs border border-[#c9d9eb] rounded-lg bg-white text-[#0b1f36] focus:border-[#034ea2] focus:outline-none font-mono"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGallery((v) => !v)}
              className="min-h-[36px] px-3 py-1.5 text-xs font-semibold text-[#034ea2] border border-[#c9d9eb] rounded-lg hover:bg-[#f4f8fc] cursor-pointer"
            >
              {showGallery ? 'Ẩn thư viện ảnh DDN' : 'Chọn từ thư viện ảnh DDN'}
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="min-h-[36px] px-3 py-1.5 text-xs font-semibold text-[#3b526a] border border-[#dbe5f0] rounded-lg hover:bg-[#f4f8fc] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-3.5 h-3.5" />
              {uploading ? 'Đang xử lý…' : 'Tải ảnh từ máy'}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
          </div>
          {err && <p className="text-xs text-[#b91c1c]">{err}</p>}
        </div>
      </div>

      {showGallery && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 p-3 bg-[#f4f8fc] border border-[#dbe5f0] rounded-xl max-h-56 overflow-y-auto">
          {GALLERY_ASSETS.map((asset) => {
            const active = value === asset.url;
            return (
              <button
                key={asset.url}
                type="button"
                onClick={() => {
                  onChange(asset.url);
                  setShowGallery(false);
                }}
                className={`text-left rounded-lg overflow-hidden border-2 transition-colors cursor-pointer bg-white ${
                  active ? 'border-[#034ea2]' : 'border-transparent hover:border-[#9cb9dc]'
                }`}
              >
                <img src={asset.url} alt={asset.label} className="w-full aspect-[4/3] object-cover" />
                <span className="block px-1.5 py-1 text-[10px] leading-tight text-[#3b526a] truncate">
                  {asset.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function AdminDashboard({
  projects,
  articles,
  bookings,
  config,
  onSaveProjects,
  onSaveArticles,
  onSaveBookings,
  onSaveConfig,
  onResetAll,
  onImportAll,
  onExit,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState('');
  const [searchText, setSearchText] = useState('');

  // Project editor state
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showEnProject, setShowEnProject] = useState(false);

  // Article editor state
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [showEnArticle, setShowEnArticle] = useState(false);

  // Booking filter & selection
  const [bookingFilter, setBookingFilter] = useState<'all' | BookingStatus>('all');
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

  // Settings draft
  const [draftConfig, setDraftConfig] = useState<SiteConfig>(config);
  const importRef = useRef<HTMLInputElement>(null);

  // Delete confirmation modal
  const [pendingDelete, setPendingDelete] = useState<{
    type: 'project' | 'article' | 'booking' | 'reset';
    id?: string;
    label: string;
  } | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2800);
  };

  const pendingBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === 'pending').length,
    [bookings]
  );

  const filteredProjects = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.vi.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.loc.toLowerCase().includes(q)
    );
  }, [projects, searchText]);

  const filteredArticles = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.vi.toLowerCase().includes(q) ||
        a.category.vi.toLowerCase().includes(q)
    );
  }, [articles, searchText]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => bookingFilter === 'all' || b.status === bookingFilter);
  }, [bookings, bookingFilter]);

  const activeBooking = bookings.find((b) => b.id === selectedBookingId) || null;

  // --- Project CRUD ---
  const openNewProject = () => {
    setShowEnProject(false);
    setEditingProject({
      id: `proj-${Date.now()}`,
      cat: 'ww',
      img: GALLERY_ASSETS[3].url,
      title: { vi: '', en: '' },
      summary: { vi: '', en: '' },
      loc: 'TP.HCM',
      client: '',
      std: { vi: 'QCVN 40:2011/BTNMT', en: 'QCVN 40:2011/BTNMT' },
      year: String(new Date().getFullYear()),
      featured: false,
      published: true,
    });
  };

  const saveProjectForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title.vi.trim() || !editingProject.client.trim()) {
      notify('Vui lòng nhập tên dự án và chủ đầu tư.');
      return;
    }
    const clean: Project = {
      ...editingProject,
      title: {
        vi: editingProject.title.vi.trim(),
        en: editingProject.title.en.trim() || editingProject.title.vi.trim(),
      },
      summary: {
        vi: editingProject.summary.vi.trim(),
        en: editingProject.summary.en.trim() || editingProject.summary.vi.trim(),
      },
      std: {
        vi: editingProject.std.vi.trim(),
        en: editingProject.std.en.trim() || editingProject.std.vi.trim(),
      },
    };
    const exists = projects.some((p) => p.id === clean.id);
    const next = exists ? projects.map((p) => (p.id === clean.id ? clean : p)) : [clean, ...projects];
    onSaveProjects(next);
    setEditingProject(null);
    notify(exists ? 'Đã cập nhật dự án.' : 'Đã thêm dự án mới.');
  };

  // --- Article CRUD ---
  const openNewArticle = () => {
    setShowEnArticle(false);
    setEditingArticle({
      id: `art-${Date.now()}`,
      slug: '',
      category: { vi: 'Tin tức', en: 'News' },
      img: GALLERY_ASSETS[9].url,
      title: { vi: '', en: '' },
      excerpt: { vi: '', en: '' },
      content: { vi: '', en: '' },
      author: 'Ban Biên tập DDN',
      publishedAt: new Date().toISOString().split('T')[0],
      readMinutes: 3,
      published: true,
    });
  };

  const saveArticleForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle || !editingArticle.title.vi.trim() || !editingArticle.content.vi.trim()) {
      notify('Vui lòng nhập tiêu đề và nội dung bài viết.');
      return;
    }
    const clean: Article = {
      ...editingArticle,
      slug: editingArticle.slug.trim() || generateSlug(editingArticle.title.vi),
      category: {
        vi: editingArticle.category.vi.trim() || 'Tin tức',
        en: editingArticle.category.en.trim() || editingArticle.category.vi.trim() || 'News',
      },
      title: {
        vi: editingArticle.title.vi.trim(),
        en: editingArticle.title.en.trim() || editingArticle.title.vi.trim(),
      },
      excerpt: {
        vi: editingArticle.excerpt.vi.trim() || editingArticle.content.vi.trim().slice(0, 140),
        en: editingArticle.excerpt.en.trim() || editingArticle.excerpt.vi.trim() || editingArticle.content.vi.trim().slice(0, 140),
      },
      content: {
        vi: editingArticle.content.vi.trim(),
        en: editingArticle.content.en.trim() || editingArticle.content.vi.trim(),
      },
    };
    const exists = articles.some((a) => a.id === clean.id);
    const next = exists ? articles.map((a) => (a.id === clean.id ? clean : a)) : [clean, ...articles];
    onSaveArticles(next);
    setEditingArticle(null);
    notify(exists ? 'Đã cập nhật bài viết.' : 'Đã đăng bài viết mới.');
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    if (pendingDelete.type === 'project' && pendingDelete.id) {
      onSaveProjects(projects.filter((p) => p.id !== pendingDelete.id));
      notify('Đã xóa dự án.');
    } else if (pendingDelete.type === 'article' && pendingDelete.id) {
      onSaveArticles(articles.filter((a) => a.id !== pendingDelete.id));
      notify('Đã xóa bài viết.');
    } else if (pendingDelete.type === 'booking' && pendingDelete.id) {
      onSaveBookings(bookings.filter((b) => b.id !== pendingDelete.id));
      if (selectedBookingId === pendingDelete.id) setSelectedBookingId(null);
      notify('Đã xóa lịch hẹn.');
    } else if (pendingDelete.type === 'reset') {
      onResetAll();
      setPendingDelete(null);
      notify('Đã khôi phục dữ liệu mẫu ban đầu.');
      return;
    }
    setPendingDelete(null);
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    onSaveBookings(bookings.map((b) => (b.id === id ? { ...b, status } : b)));
    notify(`Đã cập nhật trạng thái: ${BOOKING_STATUS_LABELS[status]}`);
  };

  const updateBookingNote = (id: string, adminNote: string) => {
    onSaveBookings(bookings.map((b) => (b.id === id ? { ...b, adminNote } : b)));
  };

  const handleExport = () => {
    const json = exportAllDataJson({ projects, articles, bookings, config });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ddn-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã tải xuống bản sao lưu JSON.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.projects) || !Array.isArray(parsed.articles) || !parsed.config) {
          throw new Error('Cấu trúc tệp không hợp lệ');
        }
        onImportAll({
          projects: parsed.projects,
          articles: parsed.articles,
          bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
          config: parsed.config,
        });
        setDraftConfig(parsed.config);
        notify('Đã nhập dữ liệu sao lưu thành công.');
      } catch {
        notify('Tệp JSON không hợp lệ.');
      }
      if (importRef.current) importRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; count?: number }[] = [
    { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'projects', label: 'Dự án', icon: FolderKanban, count: projects.length },
    { id: 'articles', label: 'Bài viết', icon: FileText, count: articles.length },
    { id: 'bookings', label: 'Lịch hẹn', icon: CalendarClock, count: pendingBookingsCount },
    { id: 'settings', label: 'Cài đặt & SEO', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-[#0b1f36] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="bg-white border-b lg:border-b-0 lg:border-r border-[#dbe5f0] lg:w-64 lg:min-h-screen shrink-0 flex flex-col">
        <div className="h-16 px-5 border-b border-[#dbe5f0] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={DDN_LOGO} alt="Logo DDN" className="w-8 h-8 object-contain shrink-0" />
            <span className="font-display font-extrabold text-[15px] text-[#034ea2] truncate">
              Quản trị DDN
            </span>
          </div>
          <button
            type="button"
            onClick={onExit}
            className="lg:hidden min-h-[36px] px-3 text-xs font-semibold text-[#034ea2] border border-[#c9d9eb] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            Xem trang web
          </button>
        </div>

        <nav className="flex lg:flex-col overflow-x-auto lg:overflow-visible p-2 lg:p-3 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setSearchText('');
                  if (item.id === 'settings') setDraftConfig(config);
                }}
                className={`flex items-center justify-between gap-2.5 min-h-[42px] px-3.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#034ea2] text-white'
                    : 'text-[#3b526a] hover:bg-[#f4f8fc] hover:text-[#0b1f36]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span
                    className={`text-xs font-mono tabular-nums ${
                      active ? 'text-white/90' : 'text-[#5d738b]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block mt-auto p-4 border-t border-[#dbe5f0]">
          <p className="text-xs text-[#5d738b] mb-3 leading-relaxed">
            Dữ liệu lưu tự động trên trình duyệt này. Nên xuất JSON để sao lưu định kỳ.
          </p>
          <button
            type="button"
            onClick={onExit}
            className="w-full min-h-[40px] px-3.5 flex items-center justify-center gap-2 text-sm font-semibold text-[#034ea2] border border-[#c9d9eb] rounded-lg hover:bg-[#f4f8fc] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Về trang chủ
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <h1 className="font-display font-extrabold text-2xl text-[#0b1f36]">
              {navItems.find((n) => n.id === tab)?.label}
            </h1>
            <p className="text-sm text-[#5d738b] mt-0.5">
              Cập nhật nội dung trực tiếp cho website {config.shortName}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {tab === 'projects' && (
              <button
                type="button"
                onClick={openNewProject}
                className="min-h-[42px] px-4 py-2 bg-[#034ea2] hover:bg-[#023775] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Thêm dự án
              </button>
            )}
            {tab === 'articles' && (
              <button
                type="button"
                onClick={openNewArticle}
                className="min-h-[42px] px-4 py-2 bg-[#034ea2] hover:bg-[#023775] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Viết bài mới
              </button>
            )}
            {tab === 'overview' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setTab('projects');
                    openNewProject();
                  }}
                  className="min-h-[42px] px-4 py-2 bg-[#034ea2] hover:bg-[#023775] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Thêm dự án
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('articles');
                    openNewArticle();
                  }}
                  className="min-h-[42px] px-4 py-2 bg-white border border-[#c9d9eb] hover:bg-[#f4f8fc] text-[#034ea2] text-sm font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Viết bài mới
                </button>
              </>
            )}
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl border border-[#dbe5f0] p-5">
                <p className="text-xs font-medium text-[#5d738b]">Dự án hiển thị</p>
                <p className="font-display font-extrabold text-3xl text-[#034ea2] mt-1 tabular-nums">
                  {projects.filter((p) => p.published).length}
                </p>
                <p className="text-xs text-[#5d738b] mt-1 tabular-nums">Tổng {projects.length} hồ sơ</p>
              </div>
              <div className="bg-white rounded-xl border border-[#dbe5f0] p-5">
                <p className="text-xs font-medium text-[#5d738b]">Bài viết đã đăng</p>
                <p className="font-display font-extrabold text-3xl text-[#034ea2] mt-1 tabular-nums">
                  {articles.filter((a) => a.published).length}
                </p>
                <p className="text-xs text-[#5d738b] mt-1 tabular-nums">Tổng {articles.length} bài viết</p>
              </div>
              <div className="bg-white rounded-xl border border-[#dbe5f0] p-5">
                <p className="text-xs font-medium text-[#5d738b]">Lịch hẹn chờ xử lý</p>
                <p className="font-display font-extrabold text-3xl text-[#b45309] mt-1 tabular-nums">
                  {pendingBookingsCount}
                </p>
                <p className="text-xs text-[#5d738b] mt-1">Cần gọi xác nhận</p>
              </div>
              <div className="bg-white rounded-xl border border-[#dbe5f0] p-5">
                <p className="text-xs font-medium text-[#5d738b]">Tổng lịch tư vấn</p>
                <p className="font-display font-extrabold text-3xl text-[#0b1f36] mt-1 tabular-nums">
                  {bookings.length}
                </p>
                <p className="text-xs text-[#5d738b] mt-1">Ghi nhận từ biểu mẫu</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#dbe5f0] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#dbe5f0] flex items-center justify-between gap-4">
                <h2 className="font-display font-bold text-base text-[#0b1f36]">
                  Lịch hẹn tư vấn gần đây
                </h2>
                <button
                  type="button"
                  onClick={() => setTab('bookings')}
                  className="text-xs font-semibold text-[#034ea2] hover:underline cursor-pointer"
                >
                  Xem tất cả →
                </button>
              </div>
              {bookings.length === 0 ? (
                <p className="p-6 text-sm text-[#5d738b]">Chưa có yêu cầu đặt lịch nào.</p>
              ) : (
                <div className="divide-y divide-[#e8eff7]">
                  {bookings.slice(0, 5).map((b) => (
                    <div
                      key={b.id}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#0b1f36] truncate">
                          {b.name} · <span className="font-normal text-[#4c627a]">{b.phone}</span>
                        </p>
                        <p className="text-xs text-[#5d738b] truncate mt-0.5 tabular-nums">
                          {b.serviceLabel} · {b.preferredDate} ({b.preferredSlot})
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBookingId(b.id);
                          setTab('bookings');
                        }}
                        className="text-xs font-semibold text-[#034ea2] hover:underline self-start sm:self-center shrink-0 cursor-pointer"
                      >
                        {BOOKING_STATUS_LABELS[b.status]} · Chi tiết
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === 'projects' && (
          <div className="space-y-4">
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Tìm tên dự án, chủ đầu tư, địa điểm…"
              className="w-full sm:w-80 min-h-[42px] px-3.5 text-sm bg-white border border-[#dbe5f0] rounded-lg focus:border-[#034ea2] focus:outline-none"
            />
            <div className="bg-white rounded-xl border border-[#dbe5f0] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#f4f8fc] border-b border-[#dbe5f0] text-xs font-bold text-[#3b526a]">
                      <th className="py-3 px-4">Dự án</th>
                      <th className="py-3 px-4 whitespace-nowrap">Lĩnh vực</th>
                      <th className="py-3 px-4 whitespace-nowrap">Năm</th>
                      <th className="py-3 px-4 whitespace-nowrap">Trạng thái</th>
                      <th className="py-3 px-4 text-right whitespace-nowrap">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e8eff7]">
                    {filteredProjects.map((p) => (
                      <tr key={p.id} className="hover:bg-[#f4f8fc]/60">
                        <td className="py-3 px-4 min-w-[260px]">
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-10 rounded-md overflow-hidden bg-[#e6f0fa] shrink-0">
                              <SafeImage src={p.img} alt={p.title.vi} className="w-full h-full object-cover" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-[#0b1f36] line-clamp-1">{p.title.vi}</p>
                              <p className="text-xs text-[#5d738b] line-clamp-1">{p.client} · {p.loc}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#3b526a] whitespace-nowrap">{CAT_NAMES[p.cat]}</td>
                        <td className="py-3 px-4 text-xs font-mono text-[#5d738b] tabular-nums whitespace-nowrap">{p.year}</td>
                        <td className="py-3 px-4 text-xs whitespace-nowrap">
                          <span className={p.published ? 'text-[#0f766e] font-semibold' : 'text-[#5d738b]'}>
                            {p.published ? 'Đang hiển thị' : 'Đang ẩn'}
                          </span>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              title={p.published ? 'Ẩn dự án' : 'Hiển thị dự án'}
                              onClick={() =>
                                onSaveProjects(
                                  projects.map((item) =>
                                    item.id === p.id ? { ...item, published: !item.published } : item
                                  )
                                )
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-md text-[#4c627a] hover:bg-[#e8eff7] cursor-pointer"
                            >
                              {p.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                            <button
                              type="button"
                              title="Chỉnh sửa"
                              onClick={() => {
                                setShowEnProject(false);
                                setEditingProject(p);
                              }}
                              className="w-8 h-8 flex items-center justify-center rounded-md text-[#034ea2] hover:bg-[#e6f0fa] cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              title="Xóa"
                              onClick={() =>
                                setPendingDelete({ type: 'project', id: p.id, label: p.title.vi })
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-md text-[#b91c1c] hover:bg-[#fef2f2] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ARTICLES TAB */}
        {tab === 'articles' && (
          <div className="space-y-4">
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Tìm tiêu đề hoặc chuyên mục…"
              className="w-full sm:w-80 min-h-[42px] px-3.5 text-sm bg-white border border-[#dbe5f0] rounded-lg focus:border-[#034ea2] focus:outline-none"
            />
            <div className="bg-white rounded-xl border border-[#dbe5f0] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#f4f8fc] border-b border-[#dbe5f0] text-xs font-bold text-[#3b526a]">
                      <th className="py-3 px-4">Bài viết</th>
                      <th className="py-3 px-4 whitespace-nowrap">Chuyên mục</th>
                      <th className="py-3 px-4 whitespace-nowrap">Ngày đăng</th>
                      <th className="py-3 px-4 whitespace-nowrap">Trạng thái</th>
                      <th className="py-3 px-4 text-right whitespace-nowrap">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e8eff7]">
                    {filteredArticles.map((a) => (
                      <tr key={a.id} className="hover:bg-[#f4f8fc]/60">
                        <td className="py-3 px-4 min-w-[260px]">
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-10 rounded-md overflow-hidden bg-[#e6f0fa] shrink-0">
                              <SafeImage src={a.img} alt={a.title.vi} className="w-full h-full object-cover" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-[#0b1f36] line-clamp-1">{a.title.vi}</p>
                              <p className="text-xs text-[#5d738b] line-clamp-1">{a.author}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#3b526a] whitespace-nowrap">{a.category.vi}</td>
                        <td className="py-3 px-4 text-xs font-mono text-[#5d738b] tabular-nums whitespace-nowrap">{a.publishedAt}</td>
                        <td className="py-3 px-4 text-xs whitespace-nowrap">
                          <span className={a.published ? 'text-[#0f766e] font-semibold' : 'text-[#5d738b]'}>
                            {a.published ? 'Đã xuất bản' : 'Bản nháp'}
                          </span>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              title={a.published ? 'Chuyển về nháp' : 'Xuất bản'}
                              onClick={() =>
                                onSaveArticles(
                                  articles.map((item) =>
                                    item.id === a.id ? { ...item, published: !item.published } : item
                                  )
                                )
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-md text-[#4c627a] hover:bg-[#e8eff7] cursor-pointer"
                            >
                              {a.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                            <button
                              type="button"
                              title="Chỉnh sửa"
                              onClick={() => {
                                setShowEnArticle(false);
                                setEditingArticle(a);
                              }}
                              className="w-8 h-8 flex items-center justify-center rounded-md text-[#034ea2] hover:bg-[#e6f0fa] cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              title="Xóa"
                              onClick={() =>
                                setPendingDelete({ type: 'article', id: a.id, label: a.title.vi })
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-md text-[#b91c1c] hover:bg-[#fef2f2] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {tab === 'bookings' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-[#dbe5f0] w-fit">
              {(['all', 'pending', 'contacted', 'surveyed', 'completed'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setBookingFilter(st)}
                  className={`min-h-[36px] px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    bookingFilter === st ? 'bg-[#034ea2] text-white' : 'text-[#3b526a] hover:text-[#0b1f36]'
                  }`}
                >
                  {st === 'all' ? 'Tất cả' : BOOKING_STATUS_LABELS[st]}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 bg-white rounded-xl border border-[#dbe5f0] overflow-hidden">
                {filteredBookings.length === 0 ? (
                  <p className="p-8 text-center text-sm text-[#5d738b]">Không có lịch hẹn nào trong mục này.</p>
                ) : (
                  <div className="divide-y divide-[#e8eff7]">
                    {filteredBookings.map((b) => {
                      const active = selectedBookingId === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setSelectedBookingId(b.id)}
                          className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                            active ? 'bg-[#eef5fc]' : 'hover:bg-[#f4f8fc]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="font-semibold text-sm text-[#0b1f36] truncate">
                                {b.name} {b.company ? `— ${b.company}` : ''}
                              </p>
                              <p className="text-xs text-[#4c627a] mt-0.5 tabular-nums">
                                {b.phone} · {b.serviceLabel}
                              </p>
                              <p className="text-xs text-[#5d738b] mt-1 tabular-nums">
                                Hẹn: {b.preferredDate} ({b.preferredSlot}) · {BOOKING_MODE_LABELS[b.mode]}
                              </p>
                            </div>
                            <span
                              className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                                b.status === 'pending'
                                  ? 'text-[#b45309]'
                                  : b.status === 'completed'
                                  ? 'text-[#0f766e]'
                                  : 'text-[#034ea2]'
                              }`}
                            >
                              {BOOKING_STATUS_LABELS[b.status]}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 bg-white rounded-xl border border-[#dbe5f0] p-5">
                {activeBooking ? (
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#e8eff7]">
                      <div>
                        <p className="font-mono text-xs text-[#034ea2] font-semibold tabular-nums">
                          {activeBooking.code}
                        </p>
                        <h3 className="font-display font-bold text-lg text-[#0b1f36] mt-0.5">
                          {activeBooking.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingDelete({
                            type: 'booking',
                            id: activeBooking.id,
                            label: `${activeBooking.code} (${activeBooking.name})`,
                          })
                        }
                        aria-label="Xóa lịch hẹn"
                        className="w-8 h-8 flex items-center justify-center rounded-md text-[#b91c1c] hover:bg-[#fef2f2] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <dl className="text-sm space-y-2">
                      <div>
                        <dt className="text-xs text-[#5d738b]">Điện thoại</dt>
                        <dd>
                          <a href={`tel:${activeBooking.phone}`} className="font-semibold text-[#034ea2] tabular-nums hover:underline">
                            {activeBooking.phone}
                          </a>
                        </dd>
                      </div>
                      {activeBooking.email && (
                        <div>
                          <dt className="text-xs text-[#5d738b]">Email</dt>
                          <dd>
                            <a href={`mailto:${activeBooking.email}`} className="text-[#0b1f36] hover:underline break-all">
                              {activeBooking.email}
                            </a>
                          </dd>
                        </div>
                      )}
                      {activeBooking.company && (
                        <div>
                          <dt className="text-xs text-[#5d738b]">Doanh nghiệp</dt>
                          <dd className="text-[#0b1f36]">{activeBooking.company}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-xs text-[#5d738b]">Dịch vụ & Hình thức</dt>
                        <dd className="text-[#0b1f36]">
                          {activeBooking.serviceLabel} · {BOOKING_MODE_LABELS[activeBooking.mode]}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5d738b]">Lịch hẹn</dt>
                        <dd className="font-semibold text-[#0b1f36] tabular-nums">
                          {activeBooking.preferredDate} · {activeBooking.preferredSlot}
                        </dd>
                      </div>
                      {activeBooking.location && (
                        <div>
                          <dt className="text-xs text-[#5d738b]">Địa điểm</dt>
                          <dd className="text-[#0b1f36]">{activeBooking.location}</dd>
                        </div>
                      )}
                      {activeBooking.message && (
                        <div>
                          <dt className="text-xs text-[#5d738b]">Nội dung</dt>
                          <dd className="text-[#3b526a] leading-relaxed bg-[#f4f8fc] p-3 rounded-lg mt-1">
                            {activeBooking.message}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="pt-3 border-t border-[#e8eff7] space-y-3">
                      <label className="block">
                        <span className="block text-xs font-semibold text-[#3b526a] mb-1">
                          Cập nhật trạng thái
                        </span>
                        <select
                          value={activeBooking.status}
                          onChange={(e) =>
                            updateBookingStatus(activeBooking.id, e.target.value as BookingStatus)
                          }
                          className="w-full min-h-[40px] px-3 text-sm border border-[#c9d9eb] rounded-lg bg-white"
                        >
                          {(Object.keys(BOOKING_STATUS_LABELS) as BookingStatus[]).map((st) => (
                            <option key={st} value={st}>
                              {BOOKING_STATUS_LABELS[st]}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="block text-xs font-semibold text-[#3b526a] mb-1">
                          Ghi chú nội bộ
                        </span>
                        <textarea
                          rows={2}
                          value={activeBooking.adminNote}
                          onChange={(e) => updateBookingNote(activeBooking.id, e.target.value)}
                          placeholder="Ví dụ: Đã gọi hẹn kỹ sư xuống khảo sát…"
                          className="w-full p-2.5 text-sm border border-[#c9d9eb] rounded-lg bg-white resize-y"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-[#5d738b] py-8 text-center">
                    Chọn một lịch hẹn bên trái để xem chi tiết và xử lý.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS & SEO TAB */}
        {tab === 'settings' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSaveConfig(draftConfig);
                notify('Đã lưu cài đặt công ty & SEO.');
              }}
              className="bg-white rounded-xl border border-[#dbe5f0] p-6 space-y-5"
            >
              <h2 className="font-display font-bold text-lg text-[#0b1f36] pb-3 border-b border-[#e8eff7]">
                Thông tin doanh nghiệp
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block">
                  <span className="block text-xs font-semibold text-[#3b526a] mb-1">Hotline hiển thị</span>
                  <input
                    type="text"
                    value={draftConfig.phoneDisplay}
                    onChange={(e) =>
                      setDraftConfig({
                        ...draftConfig,
                        phoneDisplay: e.target.value,
                        phoneRaw: e.target.value.replace(/\D/g, ''),
                      })
                    }
                    className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-semibold text-[#3b526a] mb-1">Email liên hệ</span>
                  <input
                    type="email"
                    value={draftConfig.email}
                    onChange={(e) => setDraftConfig({ ...draftConfig, email: e.target.value })}
                    className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-semibold text-[#3b526a] mb-1">Đường dẫn Zalo</span>
                  <input
                    type="url"
                    value={draftConfig.zaloUrl}
                    onChange={(e) => setDraftConfig({ ...draftConfig, zaloUrl: e.target.value })}
                    placeholder="https://zalo.me/0933633539"
                    className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                  />
                </label>
              </div>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Tiêu đề chính trang chủ (Hero)</span>
                <input
                  type="text"
                  value={draftConfig.heroTitle.vi}
                  onChange={(e) =>
                    setDraftConfig({
                      ...draftConfig,
                      heroTitle: { ...draftConfig.heroTitle, vi: e.target.value },
                    })
                  }
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Mô tả ngắn trang chủ</span>
                <textarea
                  rows={2}
                  value={draftConfig.heroSubtitle.vi}
                  onChange={(e) =>
                    setDraftConfig({
                      ...draftConfig,
                      heroSubtitle: { ...draftConfig.heroSubtitle, vi: e.target.value },
                    })
                  }
                  className="w-full p-3 text-sm border border-[#c9d9eb] rounded-lg"
                />
              </label>

              <h2 className="font-display font-bold text-lg text-[#0b1f36] pt-4 pb-3 border-b border-[#e8eff7]">
                Tối ưu SEO (Meta tags)
              </h2>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">
                  Thẻ tiêu đề SEO ({draftConfig.seoTitle.length}/65 ký tự)
                </span>
                <input
                  type="text"
                  value={draftConfig.seoTitle}
                  onChange={(e) => setDraftConfig({ ...draftConfig, seoTitle: e.target.value })}
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">
                  Mô tả SEO ({draftConfig.seoDescription.length}/160 ký tự)
                </span>
                <textarea
                  rows={2}
                  value={draftConfig.seoDescription}
                  onChange={(e) => setDraftConfig({ ...draftConfig, seoDescription: e.target.value })}
                  className="w-full p-3 text-sm border border-[#c9d9eb] rounded-lg"
                />
              </label>

              {/* Google Search Preview */}
              <div className="bg-[#f4f8fc] border border-[#dbe5f0] rounded-xl p-4">
                <p className="text-[11px] font-semibold text-[#5d738b] mb-2">
                  Xem trước hiển thị tìm kiếm Google
                </p>
                <p className="text-base font-medium text-[#1a0dab] leading-snug line-clamp-1">
                  {draftConfig.seoTitle || 'Tiêu đề trang'}
                </p>
                <p className="text-xs text-[#006621] mt-0.5 truncate">daidoannhat.vn</p>
                <p className="text-xs text-[#4d5156] mt-1 leading-relaxed line-clamp-2">
                  {draftConfig.seoDescription}
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 bg-[#034ea2] hover:bg-[#023775] text-white text-sm font-semibold rounded-lg cursor-pointer"
                >
                  Lưu thay đổi
                </button>
              </div>
            </form>

            <div className="bg-white rounded-xl border border-[#dbe5f0] p-6">
              <h2 className="font-display font-bold text-base text-[#0b1f36] mb-2">
                Sao lưu & Khôi phục dữ liệu
              </h2>
              <p className="text-sm text-[#5d738b] mb-4">
                Tải xuống toàn bộ dự án, bài viết, lịch hẹn và cấu hình thành tệp JSON để sao lưu hoặc chuyển sang máy tính khác.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleExport}
                  className="min-h-[40px] px-4 py-2 text-sm font-semibold text-[#034ea2] border border-[#c9d9eb] rounded-lg hover:bg-[#f4f8fc] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Xuất sao lưu JSON
                </button>
                <button
                  type="button"
                  onClick={() => importRef.current?.click()}
                  className="min-h-[40px] px-4 py-2 text-sm font-semibold text-[#3b526a] border border-[#dbe5f0] rounded-lg hover:bg-[#f4f8fc] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  Nhập tệp JSON
                </button>
                <input ref={importRef} type="file" accept=".json,application/json" onChange={handleImportFile} className="hidden" />
                <button
                  type="button"
                  onClick={() =>
                    setPendingDelete({ type: 'reset', label: 'toàn bộ dữ liệu mẫu ban đầu' })
                  }
                  className="min-h-[40px] px-4 py-2 text-sm font-semibold text-[#b91c1c] border border-[#fecaca] rounded-lg hover:bg-[#fef2f2] inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Khôi phục mặc định
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* PROJECT EDITOR MODAL */}
      {editingProject && (
        <div
          className="fixed inset-0 z-50 bg-[#06182c]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Chỉnh sửa dự án"
        >
          <form
            onSubmit={saveProjectForm}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#e8eff7]">
              <h2 className="font-display font-extrabold text-xl text-[#0b1f36]">
                {projects.some((p) => p.id === editingProject.id) ? 'Chỉnh sửa dự án' : 'Thêm dự án mới'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Đóng"
                className="w-9 h-9 rounded-full hover:bg-[#f4f8fc] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ImagePickerField
              value={editingProject.img}
              onChange={(url) => setEditingProject({ ...editingProject, img: url })}
            />

            <label className="block">
              <span className="block text-xs font-semibold text-[#3b526a] mb-1">Tên dự án (Tiếng Việt) *</span>
              <input
                type="text"
                required
                value={editingProject.title.vi}
                onChange={(e) =>
                  setEditingProject({
                    ...editingProject,
                    title: { ...editingProject.title, vi: e.target.value },
                  })
                }
                className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Chủ đầu tư *</span>
                <input
                  type="text"
                  required
                  value={editingProject.client}
                  onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Địa điểm</span>
                <input
                  type="text"
                  value={editingProject.loc}
                  onChange={(e) => setEditingProject({ ...editingProject, loc: e.target.value })}
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Lĩnh vực</span>
                <select
                  value={editingProject.cat}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, cat: e.target.value as ProjectCategory })
                  }
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg bg-white"
                >
                  <option value="ww">Nước thải</option>
                  <option value="air">Khí thải</option>
                  <option value="water">Nước cấp & R.O</option>
                </select>
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Công suất (m³/ngày)</span>
                <input
                  type="number"
                  min={0}
                  value={editingProject.cap ?? ''}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      cap: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  placeholder="Tùy chọn"
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg tabular-nums"
                />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Năm hoàn thành</span>
                <input
                  type="text"
                  value={editingProject.year}
                  onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg tabular-nums"
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-xs font-semibold text-[#3b526a] mb-1">Tiêu chuẩn đầu ra</span>
              <input
                type="text"
                value={editingProject.std.vi}
                onChange={(e) =>
                  setEditingProject({
                    ...editingProject,
                    std: { ...editingProject.std, vi: e.target.value },
                  })
                }
                placeholder="VD: QCVN 40:2011/BTNMT"
                className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg font-mono"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-[#3b526a] mb-1">Mô tả chi tiết</span>
              <textarea
                rows={3}
                value={editingProject.summary.vi}
                onChange={(e) =>
                  setEditingProject({
                    ...editingProject,
                    summary: { ...editingProject.summary, vi: e.target.value },
                  })
                }
                className="w-full p-3 text-sm border border-[#c9d9eb] rounded-lg resize-y"
              />
            </label>

            <button
              type="button"
              onClick={() => setShowEnProject((v) => !v)}
              className="text-xs font-semibold text-[#034ea2] hover:underline cursor-pointer"
            >
              {showEnProject ? 'Ẩn bản dịch tiếng Anh' : '+ Thêm bản dịch tiếng Anh (tùy chọn)'}
            </button>

            {showEnProject && (
              <div className="space-y-3 p-4 bg-[#f4f8fc] rounded-xl border border-[#dbe5f0]">
                <label className="block">
                  <span className="block text-xs font-semibold text-[#3b526a] mb-1">Title (EN)</span>
                  <input
                    type="text"
                    value={editingProject.title.en}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        title: { ...editingProject.title, en: e.target.value },
                      })
                    }
                    className="w-full min-h-[40px] px-3 text-sm border border-[#c9d9eb] rounded-lg bg-white"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-semibold text-[#3b526a] mb-1">Summary (EN)</span>
                  <textarea
                    rows={2}
                    value={editingProject.summary.en}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        summary: { ...editingProject.summary, en: e.target.value },
                      })
                    }
                    className="w-full p-2.5 text-sm border border-[#c9d9eb] rounded-lg bg-white"
                  />
                </label>
              </div>
            )}

            <label className="flex items-center gap-2 text-sm text-[#0b1f36] cursor-pointer">
              <input
                type="checkbox"
                checked={editingProject.published}
                onChange={(e) => setEditingProject({ ...editingProject, published: e.target.checked })}
                className="w-4 h-4 accent-[#034ea2]"
              />
              <span>Hiển thị công khai trên website</span>
            </label>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#e8eff7]">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="min-h-[42px] px-4 py-2 text-sm font-semibold text-[#4c627a] border border-[#dbe5f0] rounded-lg hover:bg-[#f4f8fc] cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-5 py-2 text-sm font-semibold text-white bg-[#034ea2] rounded-lg hover:bg-[#023775] cursor-pointer"
              >
                Lưu dự án
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ARTICLE EDITOR MODAL */}
      {editingArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#06182c]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Chỉnh sửa bài viết"
        >
          <form
            onSubmit={saveArticleForm}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#e8eff7]">
              <h2 className="font-display font-extrabold text-xl text-[#0b1f36]">
                {articles.some((a) => a.id === editingArticle.id) ? 'Chỉnh sửa bài viết' : 'Viết bài mới'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingArticle(null)}
                aria-label="Đóng"
                className="w-9 h-9 rounded-full hover:bg-[#f4f8fc] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ImagePickerField
              value={editingArticle.img}
              onChange={(url) => setEditingArticle({ ...editingArticle, img: url })}
              label="Ảnh bìa bài viết"
            />

            <label className="block">
              <span className="block text-xs font-semibold text-[#3b526a] mb-1">Tiêu đề bài viết *</span>
              <input
                type="text"
                required
                value={editingArticle.title.vi}
                onChange={(e) =>
                  setEditingArticle({
                    ...editingArticle,
                    title: { ...editingArticle.title, vi: e.target.value },
                  })
                }
                className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Chuyên mục</span>
                <input
                  type="text"
                  value={editingArticle.category.vi}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      category: { ...editingArticle.category, vi: e.target.value },
                    })
                  }
                  placeholder="Kỹ thuật, Dự án…"
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Tác giả</span>
                <input
                  type="text"
                  value={editingArticle.author}
                  onChange={(e) => setEditingArticle({ ...editingArticle, author: e.target.value })}
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg"
                />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-[#3b526a] mb-1">Ngày đăng</span>
                <input
                  type="date"
                  value={editingArticle.publishedAt}
                  onChange={(e) => setEditingArticle({ ...editingArticle, publishedAt: e.target.value })}
                  className="w-full min-h-[42px] px-3 text-sm border border-[#c9d9eb] rounded-lg tabular-nums"
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-xs font-semibold text-[#3b526a] mb-1">Tóm tắt ngắn (SEO snippet)</span>
              <textarea
                rows={2}
                value={editingArticle.excerpt.vi}
                onChange={(e) =>
                  setEditingArticle({
                    ...editingArticle,
                    excerpt: { ...editingArticle.excerpt, vi: e.target.value },
                  })
                }
                className="w-full p-3 text-sm border border-[#c9d9eb] rounded-lg resize-y"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-[#3b526a] mb-1">Nội dung bài viết *</span>
              <textarea
                rows={6}
                required
                value={editingArticle.content.vi}
                onChange={(e) =>
                  setEditingArticle({
                    ...editingArticle,
                    content: { ...editingArticle.content, vi: e.target.value },
                  })
                }
                placeholder="Mỗi đoạn văn cách nhau bằng một dòng trống."
                className="w-full p-3 text-sm border border-[#c9d9eb] rounded-lg resize-y leading-relaxed"
              />
            </label>

            <button
              type="button"
              onClick={() => setShowEnArticle((v) => !v)}
              className="text-xs font-semibold text-[#034ea2] hover:underline cursor-pointer"
            >
              {showEnArticle ? 'Ẩn bản dịch tiếng Anh' : '+ Thêm bản dịch tiếng Anh (tùy chọn)'}
            </button>

            {showEnArticle && (
              <div className="space-y-3 p-4 bg-[#f4f8fc] rounded-xl border border-[#dbe5f0]">
                <label className="block">
                  <span className="block text-xs font-semibold text-[#3b526a] mb-1">Title (EN)</span>
                  <input
                    type="text"
                    value={editingArticle.title.en}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        title: { ...editingArticle.title, en: e.target.value },
                      })
                    }
                    className="w-full min-h-[40px] px-3 text-sm border border-[#c9d9eb] rounded-lg bg-white"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-semibold text-[#3b526a] mb-1">Content (EN)</span>
                  <textarea
                    rows={4}
                    value={editingArticle.content.en}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        content: { ...editingArticle.content, en: e.target.value },
                      })
                    }
                    className="w-full p-2.5 text-sm border border-[#c9d9eb] rounded-lg bg-white"
                  />
                </label>
              </div>
            )}

            <label className="flex items-center gap-2 text-sm text-[#0b1f36] cursor-pointer">
              <input
                type="checkbox"
                checked={editingArticle.published}
                onChange={(e) => setEditingArticle({ ...editingArticle, published: e.target.checked })}
                className="w-4 h-4 accent-[#034ea2]"
              />
              <span>Xuất bản công khai</span>
            </label>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#e8eff7]">
              <button
                type="button"
                onClick={() => setEditingArticle(null)}
                className="min-h-[42px] px-4 py-2 text-sm font-semibold text-[#4c627a] border border-[#dbe5f0] rounded-lg hover:bg-[#f4f8fc] cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-5 py-2 text-sm font-semibold text-white bg-[#034ea2] rounded-lg hover:bg-[#023775] cursor-pointer"
              >
                Lưu bài viết
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CONFIRM DELETE / RESET DIALOG */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 bg-[#06182c]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="font-display font-bold text-lg text-[#0b1f36] mb-2">
              {pendingDelete.type === 'reset' ? 'Khôi phục dữ liệu mặc định?' : 'Xác nhận xóa?'}
            </h3>
            <p className="text-sm text-[#4c627a] mb-6 leading-relaxed">
              {pendingDelete.type === 'reset'
                ? 'Tất cả dự án, bài viết, lịch hẹn và cài đặt hiện tại sẽ được đưa về dữ liệu mẫu ban đầu của Đại Đoàn Nhất.'
                : `Bạn có chắc muốn xóa "${pendingDelete.label}"? Thao tác này không thể hoàn tác.`}
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="min-h-[40px] px-4 py-2 text-sm font-semibold text-[#4c627a] border border-[#dbe5f0] rounded-lg hover:bg-[#f4f8fc] cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="min-h-[40px] px-4 py-2 text-sm font-semibold text-white bg-[#b91c1c] rounded-lg hover:bg-[#991b1b] cursor-pointer"
              >
                {pendingDelete.type === 'reset' ? 'Khôi phục' : 'Xóa'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#0b1f36] text-white text-sm font-medium px-4 py-3 rounded-xl shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
