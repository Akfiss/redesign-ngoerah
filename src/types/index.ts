// ===== Data Types for RS Ngoerah Website =====

// Navigation Types
export interface NavItem {
  title: string;
  href: string;
  description?: string;
  children?: NavItem[];
  external?: boolean;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

// Service Types
export interface Service {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
  href: string;
  featured?: boolean;
}

// Doctor Types
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtyEn: string;
  photo?: string;
  schedule?: DoctorSchedule[];
}

export interface DoctorSchedule {
  day: string;
  dayEn: string;
  startTime: string;
  endTime: string;
  location: string;
}

// Article Types
export interface Article {
  id: string;
  title: string;
  titleEn: string;
  slug: string;
  excerpt: string;
  excerptEn: string;
  content: string;
  contentEn: string;
  coverImage: string;
  author: string;
  category: ArticleCategory;
  publishedAt: string;
  updatedAt?: string;
}

export type ArticleCategory =
  | "berita"
  | "artikel-kesehatan"
  | "pengadaan"
  | "pengumuman";

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  message: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  photo?: string;
}

// Statistics Types
export interface Statistic {
  id: string;
  label: string;
  labelEn: string;
  value: number;
  suffix?: string;
  icon?: string;
}

// Facility Types
export interface Facility {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  category: FacilityCategory;
  image?: string;
}

export type FacilityCategory =
  | "ruang-kesehatan"
  | "penunjang"
  | "umum"
  | "instalasi";

// Quick Link Types
export interface QuickLink {
  id: string;
  title: string;
  titleEn: string;
  description?: string;
  href: string;
  icon: string;
  external?: boolean;
  image?: string;
}

// Contact Types
export interface ContactInfo {
  address: string;
  addressEn: string;
  phone: string[];
  email: string;
  socialMedia: SocialMedia[];
}

export interface SocialMedia {
  platform: "facebook" | "twitter" | "instagram" | "youtube";
  url: string;
  handle?: string;
}

// Operating Hours Types
export interface OperatingHours {
  visitingHours: TimeSlot[];
  registrationHours: RegistrationHours[];
}

export interface TimeSlot {
  label: string;
  labelEn: string;
  startTime: string;
  endTime: string;
}

export interface RegistrationHours {
  days: string;
  daysEn: string;
  startTime: string;
  endTime: string;
}

// Slider/Banner Types
export interface SliderItem {
  id: string;
  title?: string;
  subtitle?: string;
  image: string;
  mobileImage?: string;
  href?: string;
  ctaText?: string;
}

// Report Types
export interface Report {
  id: string;
  title: string;
  titleEn: string;
  year: string;
  category: ReportCategory;
  fileUrl: string;
  fileSize?: string;
}

export type ReportCategory =
  | "lakip"
  | "mutu"
  | "renstra"
  | "keuangan"
  | "program-kerja";

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
  category?: string;
}

// Page Metadata Types
export interface PageMeta {
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  keywords?: string[];
}
