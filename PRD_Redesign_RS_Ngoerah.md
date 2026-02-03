# **Product Requirement Document (PRD)**

## **Redesign Frontend Website RSUP Prof. Dr. I.G.N.G. Ngoerah**

| Metadata         | Detail                            |
| :--------------- | :-------------------------------- |
| **Project Name** | RS Ngoerah Modern Web Redesign    |
| **Version**      | 1.0                               |
| **Status**       | Draft / Planning                  |
| **Last Updated** | 02 Februari 2026                  |
| **Platform**     | Web (Desktop & Mobile Responsive) |
| **Tech Stack**   | Next.js, TypeScript, Tailwind CSS |

## **1. Executive Summary**

Proyek ini bertujuan untuk mendesain ulang (redesign) antarmuka _frontend_ website RSUP Prof. Dr. I.G.N.G. Ngoerah (sebelumnya RSUP Sanglah) untuk meningkatkan pengalaman pengguna (UX), kecepatan akses, dan citra rumah sakit sebagai rujukan nasional bertaraf internasional. Fokus utama adalah modernisasi tampilan, restrukturisasi informasi, dan optimasi performa tanpa mengubah drastis sistem backend yang sudah ada (integrasi via link/API).

## **2. Tujuan & Sasaran (Goals)**

1. **Modernisasi UI/UX:** Tampilan yang bersih, profesional, dan responsif di semua perangkat (Mobile First).
2. **Information Architecture:** Memudahkan pasien menemukan jadwal dokter, layanan, dan pendaftaran.
3. **Performance:** Mencapai skor Core Web Vitals (Lighthouse) \> 90 (Green) untuk SEO dan kenyamanan pengguna.
4. **Integrasi:** Menghubungkan _frontend_ baru dengan sistem pendaftaran dan pelaporan yang sudah ada.

## **3. Target Pengguna (User Personas)**

- **Pasien & Keluarga:** Mencari jadwal dokter, jam besuk, pendaftaran online, dan info kamar.
- **Tenaga Medis/Profesional:** Mencari info Diklit (Pendidikan & Penelitian) dan lowongan.
- **Masyarakat Umum:** Mencari artikel kesehatan dan berita pengadaan.

## **4. Spesifikasi Teknis (Tech Stack)**

| Komponen               | Spesifikasi                  | Alasan Pemilihan                                                              |
| :--------------------- | :--------------------------- | :---------------------------------------------------------------------------- |
| **Frontend Framework** | **Next.js 14+ (App Router)** | SEO Friendly (SSR/SSG), Routing otomatis, Performa tinggi.                    |
| **Language**           | **TypeScript**               | Type-safety, mengurangi bug saat development, maintainability jangka panjang. |
| **Styling**            | **Tailwind CSS + Shadcn/UI** | Development UI cepat, konsisten, dan mudah kustomisasi.                       |
| **State Management**   | **Zustand**                  | Ringan dan sederhana untuk manajemen state global (jika diperlukan).          |
| **Icons**              | **Lucide React**             | Ikon modern, ringan, dan konsisten.                                           |
| **Animation**          | **Framer Motion**            | Untuk interaksi halus (seperti slideshow/transisi menu).                      |

## **5. Struktur Navigasi (Sitemap)**

### **5.1. Top Bar (Header Atas)**

- **Logo Brand:** RSUP Prof. Dr. I.G.N.G. Ngoerah & Kemenkes.
- **Kontak Cepat:**
  - Email: info@profngoerahhospitalbali.com
  - Telp: (0361) 227911 s/d 15
- **Social Media Icons:** Facebook, Twitter/X, YouTube, Instagram.
- **Fitur:** Multi-language Translate (ID/EN).
- **Call to Action (CTA):** Tombol "Pendaftaran Pasien" (Link eksternal: https://pendaftaran.rsupsanglah.com).

### **5.2. Main Navigation Bar (Sticky)**

1. **Tentang Kami**
   - Profil (Sejarah, Visi Misi, Struktur Organisasi, Sertifikat/Penghargaan, Gallery, WBK & WBBM, Maklumat Pelayanan).
   - Dashboard.
   - Hak dan Kewajiban Pasien.
   - Tata Tertib Pengunjung.
   - Fasilitas (Ruang Kesehatan, Penunjang, Umum, Instalasi).
   - Sumber Daya Manusia.
2. **Pelayanan**
   - Pelayanan & Standar Layanan.
   - Poliklinik Perjanjian & Wing Amerta.
   - **Pendaftaran Online:**
     - Rawat Jalan.
     - Perjanjian Online Wing Amerta.
   - Informasi Vaksinasi Covid-19.
   - **Alur Pelayanan Pasien:** Rawat Jalan, Wing, Radiologi (Jalan/Inap).
   - Kapasitas Tempat Tidur.
   - Tarif Pelayanan.
   - **Daftar Jaga Dokter:** Reguler/BPJS, Eksekutif Wing Amerta, Holiday Clinic, NOC.
   - Wellness and Aesthetic & Medical Check Up.
   - **Survey Kepuasan:** Hasil 2023, 2024, Infografis.
   - **Pengaduan:** Laporan & Infografis.
   - **Asuransi:** Rekanan Asuransi & SIMPONI.
3. **Informasi Kesehatan**
   - Leaflet, Poster, Video, Artikel, Media Promkes.
4. **Pelaporan**
   - Laporan RS (LAKIP 2021-2025).
   - Pelaporan Mutu (2017-2021).
   - Renstra Bisnis (2020-2024, 2025-2029) & Program Kerja.
   - Laporan Keuangan (2022-2023).
5. **Diklit**
   - Pendidikan, Pelatihan, Penelitian.
6. **PPID**
7. **FAQ**

## **6. Layout & Konten Halaman Beranda (Landing Page)**

### **Section 1: Hero Section**

- **Background:** Image Slideshow berkualitas tinggi (Suasana RS/Pelayanan Ramah).
- **Headline:** "IKHLAS MELAYANI" - RSUP Prof. Dr. I.G.N.G Ngoerah.
- **Sub-headline:** Deskripsi singkat (RS Tipe A Kemenkes, Rujukan Bali-Nusra).
- **Logos:** Kemenkes, GERMAS, KARS.
- **Visual:** Gambar Dokter dan Perawat yang ramah.

### **Section 2: Layanan Unggulan (Highlighted Cards)**

- **Layanan Kanker Terpadu** (Onkologi).
- **Layanan Jantung Terpadu** (Kardiovaskular).
- **Layanan Ibu dan Anak** (KIA).

### **Section 3: Pelayanan Pengembangan**

- Ngoerah Orthopedic Centre (NOC).
- Wellness dan Aesthetic.

### **Section 4: Layanan Utama (Grid Layout)**

Deskripsi singkat untuk setiap layanan:

- Gawat Darurat (24 Jam).
- Rawat Jalan.
- Rawat Inap.
- Kamar Operasi.
- Intensive Care Unit (ICU).
- Pelayanan Penunjang.
- Pelayanan Lainnya.

### **Section 5: Informasi Publik & Akses Cepat (Quick Links)**

Berupa grid tombol/banner interaktif:

- Bantu Kami Menjadi Lebih Baik (Feedback).
- Logo LAPOR! (Link: lapor.go.id).
- Logo WBS (Peluit) Kemkes.
- Info Pengadaan Barang & Jasa.
- Pendaftaran Online (Link IP khusus).
- Pengaduan Online (Link WhatsApp).
- Survey Kepuasan Pelanggan.
- Laporan Donasi Covid-19 & Ketersediaan Kamar.
- Project IDN 1031.
- Informasi Lain (Sewa Lahan, dll).

### **Section 6: Statistik (Counter Animation)**

- **190,000+** Happy Patients.
- **305+** Expert Doctors.
- **26+** Health Departments.
- **2,844+** Total Employee.

### **Section 7: Galeri Video & Testimonial**

- **Video:** Embed YouTube (Video Profil RS, Video Edukasi). Link ke channel resmi.
- **Testimonial:** Slider (Carousel) berisi Pesan, Bintang (1-5), dan Nama Pasien.

### **Section 8: Berita & Artikel Terkini**

- Berita & Informasi Pengadaan.
- Artikel Kesehatan (Blog post card).

## **7. Footer**

### **Kolom 1: Informasi Kontak**

- Alamat: Jl. Diponegoro, Denpasar, Bali 80113.
- Email & Telp support.
- Social Media Links.

### **Kolom 2: Jam Operasional (Penting)**

- **Waktu Berkunjung (Besuk):**
  - Siang: 11:30 – 14:00 WITA.
  - Sore: 18:00 – 20:00 WITA.
  - _Disclaimer: Anak \< 14 tahun dilarang masuk._
- **Waktu Pendaftaran:**
  - Senin - Kamis: 07.00 - 13.30.
  - Jumat: 07.00 - 13.00.
  - _Info perjanjian H-1._

### **Kolom 3: Navigasi Cepat**

- Link ke menu utama (Tentang Kami, Pelayanan, dll).

### **Bottom Footer**

- Copyright © 2026 Inst. Sistem Informasi Rumah Sakit RSUP Sanglah Denpasar.

## **8. Requirements Non-Fungsional & Notes**

1. **Migrasi Aset:**
   - Semua gambar harus dioptimasi (WebP).
   - Dokumen PDF lama harus didownload dan di-host ulang di public folder Next.js atau cloud storage baru.
2. **External Links:**
   - Halaman pendaftaran dan sistem lama (SIMRS) masih menggunakan link eksternal. Pastikan link dibuka di _New Tab_ (target="\_blank").
3. **Responsive Design:**
   - Menu navigasi yang sangat banyak (Mega Menu) harus dikonversi menjadi _Hamburger Menu_ atau _Collapsible Accordion_ yang rapi pada tampilan Mobile.

---

## **9. Design System & Visual Guidelines**

### **9.1. Color Palette**

Berdasarkan logo Kemenkes RS Ngoerah, berikut adalah color palette yang digunakan:

| Warna                | Hex Code | Penggunaan                         |
| :------------------- | :------- | :--------------------------------- |
| **Primary (Teal)**   | #2CB5B5  | Header, buttons, links, accent     |
| **Primary Dark**     | #1A8F8F  | Hover states, footer               |
| **Secondary (Lime)** | #A4C639  | Highlights, badges, success states |
| **Neutral Dark**     | #1F2937  | Text body, headings                |
| **Neutral Gray**     | #6B7280  | Secondary text, borders            |
| **Neutral Light**    | #F3F4F6  | Backgrounds, cards                 |
| **White**            | #FFFFFF  | Background utama                   |

### **9.2. Typography**

| Element      | Font Family       | Size    | Weight  |
| :----------- | :---------------- | :------ | :------ |
| **Headings** | Plus Jakarta Sans | 24-48px | 600-700 |
| **Body**     | Inter             | 14-16px | 400-500 |
| **Captions** | Inter             | 12px    | 400     |

### **9.3. Mode**

- **Light Mode Only** - Tidak memerlukan dark mode.

### **9.4. Animasi & Interaksi**

- **Smooth Scroll** - Navigasi antar section dengan smooth scroll.
- **Hover Effects** - Navbar menu items, buttons, cards.
- **Page Loading** - Animasi loading saat pertama kali masuk website.
- **Component Loading** - Skeleton loaders untuk data fetching.
- **Counter Animation** - Animasi angka pada section statistik.

---

## **10. Internationalization (i18n)**

- **Bahasa:** Indonesia (ID) dan English (EN).
- **Konsep:** Mirip fitur multi-language di WordPress.
- **URL Structure:** `/en/about-us` vs `/tentang-kami`.
- **Content:** Semua teks ditranslate, gambar dan file tetap.

---

## **11. Error Handling**

- **404 Page** - Custom halaman not found dengan tema yang sama.
- **500 Page** - Custom halaman server error.
- **Form Validation** - Inline error messages.

---

## **12. Backend Integration Notes**

> **Catatan:** Untuk saat ini pure frontend tanpa backend. Namun struktur project disiapkan untuk integrasi backend di masa depan.

- Data menggunakan static JSON/mock data.
- API calls menggunakan fetch/axios wrapper yang siap diintegrasikan.
- TypeScript interfaces sudah didefinisikan untuk semua data models.

---

## **13. Roadmap Checklist Development**

### **Phase 1: Environment Setup** ✅

- [x] Install Node.js (v20 LTS recommended)
- [x] Initialize Next.js 14+ project dengan App Router
- [x] Configure TypeScript
- [x] Setup Tailwind CSS dengan custom theme
- [x] Install & configure Shadcn/UI
- [x] Install additional dependencies:
  - [x] Framer Motion (animations)
  - [x] Lucide React (icons)
  - [x] next-intl (i18n)
  - [x] Zustand (state management)
- [x] Setup ESLint & Prettier
- [x] Configure path aliases (`@/`)

### **Phase 2: Git & Version Control** ✅

- [x] Initialize Git repository
- [x] Create `.gitignore` file
- [ ] Create initial commit
- [ ] Connect to remote repository (GitHub/GitLab)

### **Phase 3: Project Structure** ✅

- [x] Create folder structure sesuai standar Next.js App Router
- [x] Setup `layout.tsx` dengan metadata
- [x] Create reusable type definitions
- [ ] Setup i18n configuration

### **Phase 4: Design System Implementation** ✅

- [x] Configure Tailwind theme (colors, typography, spacing)
- [x] Setup global CSS variables
- [x] Install required Shadcn components (Button, Card, Navigation Menu, Sheet, Carousel, Accordion, Dialog, Toast)

### **Phase 5: Core Components Development** 🟡

- [x] Loading Animation (page & component level)
- [ ] Header/TopBar (Logo, Contact, Social Media, Language Switcher, CTA)
- [ ] Main Navigation (Desktop mega menu, Mobile hamburger, Sticky behavior)
- [ ] Footer (Contact, Operating Hours, Quick Links, Copyright)
- [x] Error Pages (404, 500)

### **Phase 6: Homepage Sections**

- [ ] Hero Section (Slideshow, Headlines, Logo badges)
- [ ] Layanan Unggulan (Highlighted service cards)
- [ ] Pelayanan Pengembangan (NOC & Wellness)
- [ ] Layanan Utama (Grid layout)
- [ ] Informasi Publik (Quick links grid)
- [ ] Statistik (Animated counters)
- [ ] Galeri & Testimonial (YouTube embed, Carousel)
- [ ] Berita & Artikel (Article cards grid)

### **Phase 7: Inner Pages Development**

- [ ] Tentang Kami (Profil, Dashboard, Hak Kewajiban, Fasilitas, SDM)
- [ ] Pelayanan (Services, Poliklinik, Jadwal Dokter, Survey)
- [ ] Informasi Kesehatan (Articles/Blog)
- [ ] Pelaporan (Reports viewer)
- [ ] Diklit (Education/Research)
- [ ] PPID page
- [ ] FAQ page (accordion)

### **Phase 8: Responsive Design**

- [ ] Mobile-first CSS implementation
- [ ] Test breakpoints (320px, 375px, 768px, 1024px, 1280px+)
- [ ] Optimize mobile navigation
- [ ] Test touch interactions

### **Phase 9: Performance Optimization**

- [ ] Image optimization (WebP, Next/Image, blur placeholders)
- [ ] Code splitting & lazy loading
- [ ] Font optimization (next/font)
- [ ] Lighthouse audit > 90

### **Phase 10: SEO Implementation**

- [x] Configure metadata per page
- [x] Setup Open Graph tags
- [ ] Create sitemap.xml & robots.txt
- [ ] Implement structured data (JSON-LD)

### **Phase 11: Accessibility (A11Y)**

- [ ] Alt texts untuk semua images
- [ ] ARIA labels
- [ ] Keyboard navigation
- [ ] Color contrast check

### **Phase 12: Testing**

- [ ] Setup testing framework
- [ ] Component unit tests
- [ ] E2E tests (Playwright/Cypress)
- [ ] Cross-browser testing

### **Phase 13: Docker Setup**

- [ ] Create `Dockerfile`
- [ ] Create `docker-compose.yml`
- [ ] Configure Next.js standalone output
- [ ] Test Docker container locally

### **Phase 14: CI/CD Setup**

- [ ] GitHub Actions workflow (lint, type check, build, test)
- [ ] Docker build & push automation

### **Phase 15: Deployment**

- [ ] Deploy ke staging environment
- [ ] UAT testing
- [ ] Deploy ke production
- [ ] Setup monitoring

---

## **14. Progress Tracker**

| Phase                | Status         | Progress |
| :------------------- | :------------- | :------- |
| 1. Environment Setup | ✅ Completed   | 100%     |
| 2. Git Setup         | 🟡 In Progress | 50%      |
| 3. Project Structure | ✅ Completed   | 100%     |
| 4. Design System     | ✅ Completed   | 100%     |
| 5. Core Components   | ✅ Completed   | 100%     |
| 6. Homepage          | ✅ Completed   | 100%     |
| 7. Inner Pages       | ⬜ Not Started | 0%       |
| 8. Responsive        | ⬜ Not Started | 0%       |
| 9. Performance       | ⬜ Not Started | 0%       |
| 10. SEO              | 🟡 In Progress | 50%      |
| 11. Accessibility    | ⬜ Not Started | 0%       |
| 12. Testing          | ⬜ Not Started | 0%       |
| 13. Docker           | ⬜ Not Started | 0%       |
| 14. CI/CD            | ⬜ Not Started | 0%       |
| 15. Deployment       | ⬜ Not Started | 0%       |

**Legend:** ⬜ Not Started | 🟡 In Progress | ✅ Completed
