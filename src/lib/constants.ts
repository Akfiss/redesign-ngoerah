// ===== Site Constants =====

export const SITE_CONFIG = {
  name: "RSUP Prof. Dr. I.G.N.G. Ngoerah",
  shortName: "RS Ngoerah",
  tagline: "Ikhlas Melayani",
  description:
    "Rumah Sakit Umum Pusat Tipe A, Rujukan Nasional Kemenkes RI untuk wilayah Bali dan Nusa Tenggara",
  url: "https://profngoerahhospitalbali.com",
  registrationUrl: "https://pendaftaran.rsupsanglah.com",
} as const;

export const CONTACT_INFO = {
  address: "Jl. Diponegoro, Denpasar, Bali 80113",
  phone: "(0361) 227911 s/d 15",
  email: "info@profngoerahhospitalbali.com",
  whatsapp: "+62812XXXXXXXX", // Update with actual WhatsApp number
} as const;

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/rsupngoerah",
  twitter: "https://twitter.com/rsupngoerah",
  instagram: "https://instagram.com/rsupngoerah",
  youtube: "https://youtube.com/rsupngoerah",
} as const;

export const OPERATING_HOURS = {
  visiting: {
    afternoon: { start: "11:30", end: "14:00", label: "Siang" },
    evening: { start: "18:00", end: "20:00", label: "Sore" },
    note: "Anak < 14 tahun dilarang masuk",
  },
  registration: {
    mondayToThursday: { start: "07:00", end: "13:30" },
    friday: { start: "07:00", end: "13:00" },
    note: "Info perjanjian H-1",
  },
} as const;

export const STATISTICS = [
  { id: "patients", value: 190000, label: "Happy Patients", suffix: "+" },
  { id: "doctors", value: 305, label: "Expert Doctors", suffix: "+" },
  { id: "departments", value: 26, label: "Health Departments", suffix: "+" },
  { id: "employees", value: 2844, label: "Total Employee", suffix: "+" },
] as const;

export const FEATURED_SERVICES = [
  {
    id: "kanker",
    title: "Layanan Kanker Terpadu",
    titleEn: "Integrated Cancer Services",
    description: "Pelayanan onkologi komprehensif dengan teknologi terkini",
    icon: "heart-pulse",
    href: "/pelayanan/kanker-terpadu",
  },
  {
    id: "jantung",
    title: "Layanan Jantung Terpadu",
    titleEn: "Integrated Cardiac Services",
    description: "Pelayanan kardiovaskular lengkap 24 jam",
    icon: "heart",
    href: "/pelayanan/jantung-terpadu",
  },
  {
    id: "ibu-anak",
    title: "Layanan Ibu dan Anak",
    titleEn: "Mother and Child Services",
    description: "Pelayanan kesehatan ibu dan anak terpadu",
    icon: "baby",
    href: "/pelayanan/ibu-anak",
  },
] as const;

export const MAIN_SERVICES = [
  {
    id: "emergency",
    title: "Gawat Darurat",
    titleEn: "Emergency Room",
    description: "Pelayanan 24 jam",
    icon: "ambulance",
  },
  {
    id: "outpatient",
    title: "Rawat Jalan",
    titleEn: "Outpatient",
    description: "Pelayanan rawat jalan",
    icon: "stethoscope",
  },
  {
    id: "inpatient",
    title: "Rawat Inap",
    titleEn: "Inpatient",
    description: "Pelayanan rawat inap",
    icon: "bed",
  },
  {
    id: "surgery",
    title: "Kamar Operasi",
    titleEn: "Operating Room",
    description: "Tindakan bedah",
    icon: "scissors",
  },
  {
    id: "icu",
    title: "Intensive Care Unit",
    titleEn: "ICU",
    description: "Perawatan intensif",
    icon: "activity",
  },
  {
    id: "support",
    title: "Pelayanan Penunjang",
    titleEn: "Support Services",
    description: "Lab, radiologi, farmasi",
    icon: "flask-conical",
  },
  {
    id: "other",
    title: "Pelayanan Lainnya",
    titleEn: "Other Services",
    description: "Layanan tambahan",
    icon: "plus-circle",
  },
] as const;

export const NAV_ITEMS = [
  {
    title: "Tentang Kami",
    href: "/tentang-kami",
    children: [
      { title: "Profil", href: "/tentang-kami/profil" },
      { title: "Dashboard", href: "/tentang-kami/dashboard" },
      {
        title: "Hak dan Kewajiban Pasien",
        href: "/tentang-kami/hak-kewajiban",
      },
      { title: "Tata Tertib Pengunjung", href: "/tentang-kami/tata-tertib" },
      { title: "Fasilitas", href: "/tentang-kami/fasilitas" },
      { title: "Sumber Daya Manusia", href: "/tentang-kami/sdm" },
    ],
  },
  {
    title: "Pelayanan",
    href: "/pelayanan",
    children: [
      { title: "Pelayanan & Standar Layanan", href: "/pelayanan/standar" },
      { title: "Poliklinik", href: "/pelayanan/poliklinik" },
      {
        title: "Pendaftaran Online",
        href: "https://pendaftaran.rsupsanglah.com",
        external: true,
      },
      { title: "Alur Pelayanan", href: "/pelayanan/alur" },
      { title: "Kapasitas Tempat Tidur", href: "/pelayanan/kapasitas" },
      { title: "Tarif Pelayanan", href: "/pelayanan/tarif" },
      { title: "Jadwal Dokter", href: "/pelayanan/jadwal-dokter" },
      { title: "Wellness & Aesthetic", href: "/pelayanan/wellness" },
      { title: "Survey Kepuasan", href: "/pelayanan/survey" },
      { title: "Pengaduan", href: "/pelayanan/pengaduan" },
      { title: "Asuransi", href: "/pelayanan/asuransi" },
    ],
  },
  {
    title: "Informasi Kesehatan",
    href: "/informasi-kesehatan",
    children: [
      { title: "Artikel", href: "/informasi-kesehatan/artikel" },
      { title: "Leaflet", href: "/informasi-kesehatan/leaflet" },
      { title: "Poster", href: "/informasi-kesehatan/poster" },
      { title: "Video", href: "/informasi-kesehatan/video" },
    ],
  },
  {
    title: "Pelaporan",
    href: "/pelaporan",
    children: [
      { title: "LAKIP", href: "/pelaporan/lakip" },
      { title: "Pelaporan Mutu", href: "/pelaporan/mutu" },
      { title: "Renstra Bisnis", href: "/pelaporan/renstra" },
      { title: "Laporan Keuangan", href: "/pelaporan/keuangan" },
    ],
  },
  {
    title: "Diklit",
    href: "/diklit",
    children: [
      { title: "Pendidikan", href: "/diklit/pendidikan" },
      { title: "Pelatihan", href: "/diklit/pelatihan" },
      { title: "Penelitian", href: "/diklit/penelitian" },
    ],
  },
  { title: "PPID", href: "/ppid" },
  { title: "FAQ", href: "/faq" },
] as const;

export const LOCALES = ["id", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "id";
