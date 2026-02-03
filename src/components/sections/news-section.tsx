"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// News data using actual assets from the folder
const NEWS_ITEMS = [
  {
    id: "1",
    title:
      "Pengumuman Kelulusan Penerimaan Pegawai Badan Layanan Umum (BLU) RSUP Prof. Dr. I.G.N.G Ngoerah",
    excerpt:
      "RSUP Prof. Dr. I.G.N.G. Ngoerah mengumumkan hasil seleksi penerimaan pegawai BLU...",
    image: "/assets/2026/Pengumuman-1-770x500.jpg",
    category: "News",
    date: "Jan 23, 2026",
    slug: "pengumuman-kelulusan-blu-2026",
  },
  {
    id: "2",
    title:
      "Hasil Seleksi Wawancara Penerimaan Pegawai Badan Layanan Umum (BLU) RS Ngoerah Tahun 2026",
    excerpt:
      "Bergabunglah Bersama Kami - Hasil seleksi wawancara penerimaan pegawai...",
    image:
      "/assets/2026/Hijau-dan-Putih-Modern-Sosialisasi-Penerimaan-Mahasiswa-Baru-Presentation-770x500.jpg",
    category: "News",
    date: "Jan 15, 2026",
    slug: "hasil-seleksi-wawancara-blu-2026",
  },
];

// Sidebar news items for right column
const SIDEBAR_NEWS = [
  {
    id: "3",
    title:
      "Kontes Kerja Sama Pemanfaatan Aset Pihak Lain Berupa Cost Per Reportable Result (CPRR) Lab Mikrobiologi Tahun 2026",
    category: "Pengadaan",
    date: "Jan 30, 2026",
    slug: "kontes-kerjasama-cprr-2026",
  },
  {
    id: "4",
    title: "PEMILIHAN PENYEDIA USAHA COFFEE SHOP DI NSWAC",
    category: "Pengadaan",
    date: "Dec 17, 2025",
    slug: "pemilihan-penyedia-coffee-shop",
  },
  {
    id: "5",
    title: "Pemilihan Mitra Kerjasama usaha coffe shop di NSWAC RSUP Ngoerah",
    category: "Pengadaan",
    date: "Jul 28, 2025",
    slug: "pemilihan-mitra-coffee-shop",
  },
  {
    id: "6",
    title:
      "Penyusunan Dokumen Evaluasi Lingkungan Hidup (DELH) RSUP Prof. Dr. I.G.N.G. Ngoerah",
    category: "Pengadaan",
    date: "Jul 18, 2025",
    slug: "penyusunan-delh",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function NewsSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header - matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-primary font-semibold text-sm">
            Berita dan Informasi Terbaru
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mt-1 text-[#1E3A5F]">
            Berita & Informasi Pengadaan
          </h2>
        </motion.div>

        {/* Two Column Layout - Main news cards + Sidebar list */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Left Column - Main News Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEWS_ITEMS.map((news) => (
              <motion.div key={news.id} variants={itemVariants}>
                <Card className="group h-full overflow-hidden hover:shadow-lg transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <CardContent className="p-5">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {news.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {news.category}
                      </span>
                    </div>

                    {/* Title */}
                    <Link href={`/berita/${news.slug}`}>
                      <h3 className="font-bold text-base font-heading mb-2 line-clamp-3 group-hover:text-primary transition-colors">
                        {news.title}
                      </h3>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Right Column - Sidebar News List */}
          <div className="space-y-4">
            {SIDEBAR_NEWS.map((news) => (
              <motion.div key={news.id} variants={itemVariants}>
                <Link href={`/berita/${news.slug}`} className="block group">
                  <div className="flex gap-3 py-3 border-b border-border hover:border-primary/30 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <Calendar className="w-3 h-3" />
                        {news.date}
                        <span className="text-primary flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {news.category}
                        </span>
                      </div>
                      <h4 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                        {news.title}
                      </h4>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <Button asChild variant="outline" size="lg">
            <Link href="/berita">
              Lihat Semua Berita
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
