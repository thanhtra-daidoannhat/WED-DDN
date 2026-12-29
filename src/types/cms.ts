export type Language = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export type ProjectCategory = 'ww' | 'air' | 'water';

export interface Project {
  id: string;
  cat: ProjectCategory;
  img: string;
  title: LocalizedText;
  summary: LocalizedText;
  loc: string;
  client: string;
  std: LocalizedText;
  cap?: number;
  year: string;
  featured?: boolean;
  published: boolean;
}

export interface Article {
  id: string;
  slug: string;
  category: LocalizedText;
  img: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText; // paragraphs separated by \n\n
  author: string;
  publishedAt: string; // YYYY-MM-DD
  readMinutes: number;
  published: boolean;
}

export interface ServiceItem {
  id: string;
  img: string;
  title: LocalizedText;
  description: LocalizedText;
  items: LocalizedText[];
}

export type BookingMode = 'onsite' | 'online' | 'office';
export type BookingStatus = 'pending' | 'contacted' | 'surveyed' | 'completed';

export interface BookingInquiry {
  id: string;
  code: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  serviceId: string;
  serviceLabel: string;
  mode: BookingMode;
  preferredDate: string; // YYYY-MM-DD
  preferredSlot: string; // e.g. "09:00 - 10:30"
  location: string;
  message: string;
  status: BookingStatus;
  adminNote: string;
  createdAt: string; // ISO string
}

export interface OfficeLocation {
  id: string;
  title: LocalizedText;
  address: LocalizedText;
  mapUrl: string;
}

export interface SiteConfig {
  companyName: LocalizedText;
  shortName: string;
  taxCode: string;
  taxRepCode: string;
  foundedDate: string;
  legalRep: string;
  officeRep: string;
  phoneDisplay: string;
  phoneRaw: string;
  email: string;
  zaloUrl: string;
  motto: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  offices: OfficeLocation[];
}

export interface GalleryAsset {
  url: string;
  label: string;
  group: string;
}
