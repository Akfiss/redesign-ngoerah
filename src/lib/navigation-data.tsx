import {
  Building2,
  Users,
  FileText,
  Award,
  Image as ImageIcon,
  ShieldCheck,
  LayoutDashboard,
  Stethoscope,
  Clock,
  Calendar,
  Syringe,
  Activity,
  Bed,
  Banknote,
  HeartPulse,
  Sparkles,
  ClipboardCheck,
  Megaphone,
  Shield,
  FileBarChart,
  BookOpen,
  GraduationCap,
  Microscope,
  Info,
  HelpCircle,
  FileCode,
  Globe,
  Phone,
  Layout,
  FileSpreadsheet,
  TrendingUp,
  CreditCard,
  History,
} from "lucide-react";

export interface NavItem {
  title: string;
  href?: string;
  icon?: any;
  children?: NavItem[];
  description?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    title: "Tentang Kami",
    icon: Building2,
    children: [
      {
        title: "Profil",
        icon: Building2, // Added icon
        children: [
          {
            title: "Sejarah RS Ngoerah",
            href: "/tentang-kami/sejarah",
            icon: History,
          },
          {
            title: "Visi & Misi",
            href: "/tentang-kami/visi-misi",
            icon: Award,
          },
          {
            title: "Struktur Organisasi",
            href: "/tentang-kami/struktur-organisasi",
            icon: Users,
          },
          {
            title: "Sertifikat & Penghargaan",
            href: "/tentang-kami/penghargaan",
            icon: Award,
          },
          { title: "Gallery", href: "/tentang-kami/gallery", icon: ImageIcon },
          {
            title: "WBK & WBBM",
            href: "/tentang-kami/wbk-wbbm",
            icon: ShieldCheck,
          },
          {
            title: "Maklumat Pelayanan",
            href: "/tentang-kami/maklumat",
            icon: FileText,
          },
          {
            title: "Dashboard",
            href: "/tentang-kami/dashboard",
            icon: LayoutDashboard,
          },
        ],
      },
      {
        title: "Hak dan Kewajiban Pasien",
        href: "/tentang-kami/hak-kewajiban",
        icon: Shield,
      },
      {
        title: "Tata Tertib Pengunjung",
        href: "/tentang-kami/tata-tertib",
        icon: FileText,
      },
      {
        title: "Fasilitas",
        icon: Layout, // Added icon
        children: [
          {
            title: "Fasilitas Ruang Kesehatan",
            href: "/fasilitas/ruang-kesehatan",
            icon: Bed,
          },
          {
            title: "Fasilitas Penunjang",
            href: "/fasilitas/penunjang",
            icon: Stethoscope,
          },
          { title: "Fasilitas Umum", href: "/fasilitas/umum", icon: Building2 },
          { title: "Instalasi", href: "/fasilitas/instalasi", icon: Activity },
          { title: "Sumber Daya Manusia", href: "/fasilitas/sdm", icon: Users },
        ],
      },
    ],
  },
  {
    title: "Pelayanan",
    icon: Stethoscope,
    children: [
      { title: "Pelayanan", href: "/pelayanan", icon: Activity },
      { title: "Standar Layanan", href: "/pelayanan/standar", icon: FileText },
      {
        title: "Poliklinik Perjanjian",
        href: "/pelayanan/poliklinik-perjanjian",
        icon: Calendar,
      },
      {
        title: "Poliklinik Wing Amerta",
        href: "/pelayanan/wing-amerta",
        icon: Building2,
      },
      {
        title: "Pendaftaran Online",
        icon: Globe, // Added icon
        children: [
          {
            title: "Pendaftaran Online Rawat Jalan",
            href: "https://pendaftaran.rsupsanglah.com",
            icon: Globe,
          },
          {
            title: "Perjanjian Online Wing Amerta",
            href: "/pendaftaran/wing-amerta",
            icon: Calendar,
          },
          {
            title: "Informasi Vaksinasi Covid 19",
            href: "/pendaftaran/vaksin",
            icon: Syringe,
          },
        ],
      },
      {
        title: "Alur Pelayanan Pasien",
        icon: Activity, // Added icon
        children: [
          {
            title: "Alur Rawat Jalan",
            href: "/alur/rawat-jalan",
            icon: Activity,
          },
          {
            title: "Alur Rawat Jalan Wing",
            href: "/alur/rawat-jalan-wing",
            icon: Activity,
          },
          {
            title: "Alur Radiologi (Rawat Jalan)",
            href: "/alur/radiologi-jalan",
            icon: Activity,
          },
          {
            title: "Alur Radiologi (Rawat Inap)",
            href: "/alur/radiologi-inap",
            icon: Bed,
          },
        ],
      },
      {
        title: "Kapasitas Tempat Tidur",
        href: "/pelayanan/kapasitas-kamar",
        icon: Bed,
      },
      { title: "Tarif Pelayanan", href: "/pelayanan/tarif", icon: Banknote },
      {
        title: "Daftar Jaga Dokter Spesialis",
        icon: Stethoscope, // Added icon
        children: [
          {
            title: "Jadwal Poliklinik Reguler/BPJS",
            href: "/jadwal/reguler",
            icon: Calendar,
          },
          {
            title: "Jadwal Poliklinik Eksekutif",
            href: "/jadwal/eksekutif",
            icon: Calendar,
          },
          {
            title: "Jadwal Holiday Clinic",
            href: "/jadwal/holiday-clinic",
            icon: Calendar,
          },
          {
            title: "Jadwal Ngoerah Orthopedic Centre",
            href: "/jadwal/noc",
            icon: Activity,
          },
        ],
      },
      {
        title: "Wellness and Aesthetic",
        href: "/pelayanan/wellness",
        icon: Sparkles,
      },
      {
        title: "Medical Check Up",
        href: "/pelayanan/mcu",
        icon: ClipboardCheck,
      },
      {
        title: "Hasil Survey Kepuasan",
        icon: ClipboardCheck, // Added icon
        children: [
          { title: "Survey 2023", href: "/survey/2023", icon: FileBarChart },
          { title: "Survey 2024", href: "/survey/2024", icon: FileBarChart },
          {
            title: "Infografis Survey",
            href: "/survey/infografis",
            icon: FileBarChart,
          },
        ],
      },
      {
        title: "Pengaduan Masyarakat",
        icon: Megaphone, // Added icon
        children: [
          {
            title: "Laporan Pengaduan",
            href: "/pengaduan/laporan",
            icon: Megaphone,
          },
          {
            title: "Infografis Pengaduan",
            href: "/pengaduan/infografis",
            icon: FileBarChart,
          },
        ],
      },
      {
        title: "Asuransi",
        icon: ShieldCheck, // Added icon
        children: [
          {
            title: "Asuransi & Penjamin",
            href: "/asuransi/mitra",
            icon: ShieldCheck,
          },
          { title: "SIMPONI", href: "/asuransi/simponi", icon: Globe },
        ],
      },
    ],
  },
  {
    title: "Informasi Kesehatan",
    icon: Info,
    children: [
      {
        title: "Leaflet Kesehatan",
        href: "/informasi/leaflet",
        icon: FileText,
      },
      { title: "Media Promkes", href: "/informasi/promkes", icon: Megaphone },
      { title: "Poster Kesehatan", href: "/informasi/poster", icon: ImageIcon },
      { title: "Video Kesehatan", href: "/informasi/video", icon: Globe },
      {
        title: "Artikel Kesehatan",
        href: "/informasi/artikel",
        icon: BookOpen,
      },
    ],
  },
  {
    title: "Pelaporan",
    icon: FileBarChart,
    children: [
      {
        title: "Pelaporan Rumah Sakit",
        icon: FileText, // Added icon
        children: [
          { title: "LAKIP 2021", href: "/laporan/lakip-2021", icon: FileText },
          { title: "LAKIP 2022", href: "/laporan/lakip-2022", icon: FileText },
          { title: "LAKIP 2023", href: "/laporan/lakip-2023", icon: FileText },
          { title: "LAKIP 2024", href: "/laporan/lakip-2024", icon: FileText },
          { title: "LAKIP 2025", href: "/laporan/lakip-2025", icon: FileText },
        ],
      },
      {
        title: "Pelaporan Mutu",
        icon: TrendingUp, // Added icon
        children: [
          {
            title: "Pelaporan 2017-2021",
            href: "/laporan/mutu",
            icon: FileBarChart,
          },
        ],
      },
      {
        title: "Rencana Strategis Bisnis",
        icon: Activity, // Added icon
        children: [
          {
            title: "Renstra 2020-2024",
            href: "/laporan/renstra-2020-2024",
            icon: FileText,
          },
          {
            title: "Renstra 2025-2029",
            href: "/laporan/renstra-2025-2029",
            icon: FileText,
          },
        ],
      },
      {
        title: "Program Kerja",
        href: "/laporan/program-kerja",
        icon: FileText,
      },
      {
        title: "Laporan Keuangan",
        icon: CreditCard, // Added icon
        children: [
          {
            title: "Laporan 2022",
            href: "/laporan/keuangan/2022",
            icon: FileSpreadsheet,
          },
          {
            title: "Laporan 2023",
            href: "/laporan/keuangan/2023",
            icon: FileSpreadsheet,
          },
        ],
      },
    ],
  },
  {
    title: "Diklit",
    icon: GraduationCap,
    children: [
      { title: "Pendidikan", href: "/diklit/pendidikan", icon: BookOpen },
      { title: "Pelatihan", href: "/diklit/pelatihan", icon: Users },
      { title: "Penelitian", href: "/diklit/penelitian", icon: Microscope },
    ],
  },
  {
    title: "PPID",
    href: "/ppid",
    icon: FileCode,
  },
  {
    title: "FAQ",
    href: "/faq",
    icon: HelpCircle,
  },
];
