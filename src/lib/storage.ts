import { INITIAL_ARTICLES, INITIAL_BOOKINGS, INITIAL_PROJECTS, INITIAL_SITE_CONFIG } from '../data/seedData';
import { Article, BookingInquiry, Project, SiteConfig } from '../types/cms';

const STORAGE_KEYS = {
  projects: 'ddn_cms_projects_v1',
  articles: 'ddn_cms_articles_v1',
  bookings: 'ddn_cms_bookings_v1',
  config: 'ddn_cms_config_v2',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadProjects(): Project[] {
  return readStorage<Project[]>(STORAGE_KEYS.projects, INITIAL_PROJECTS);
}

export function saveProjects(projects: Project[]): boolean {
  return writeStorage(STORAGE_KEYS.projects, projects);
}

export function loadArticles(): Article[] {
  return readStorage<Article[]>(STORAGE_KEYS.articles, INITIAL_ARTICLES);
}

export function saveArticles(articles: Article[]): boolean {
  return writeStorage(STORAGE_KEYS.articles, articles);
}

export function loadBookings(): BookingInquiry[] {
  return readStorage<BookingInquiry[]>(STORAGE_KEYS.bookings, INITIAL_BOOKINGS);
}

export function saveBookings(bookings: BookingInquiry[]): boolean {
  return writeStorage(STORAGE_KEYS.bookings, bookings);
}

export function loadSiteConfig(): SiteConfig {
  return readStorage<SiteConfig>(STORAGE_KEYS.config, INITIAL_SITE_CONFIG);
}

export function saveSiteConfig(config: SiteConfig): boolean {
  return writeStorage(STORAGE_KEYS.config, config);
}

export function resetAllData() {
  saveProjects(INITIAL_PROJECTS);
  saveArticles(INITIAL_ARTICLES);
  saveBookings(INITIAL_BOOKINGS);
  saveSiteConfig(INITIAL_SITE_CONFIG);
  return {
    projects: INITIAL_PROJECTS,
    articles: INITIAL_ARTICLES,
    bookings: INITIAL_BOOKINGS,
    config: INITIAL_SITE_CONFIG,
  };
}

export function exportAllDataJson(data: {
  projects: Project[];
  articles: Article[];
  bookings: BookingInquiry[];
  config: SiteConfig;
}): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      source: 'DDN Website CMS',
      ...data,
    },
    null,
    2
  );
}

/**
 * Resize uploaded image files on the client so they stay lightweight inside localStorage.
 */
export function compressImageFile(file: File, maxDimension = 1024, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Định dạng ảnh không hợp lệ'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}
