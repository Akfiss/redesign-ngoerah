"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { cn } from "@/lib/utils";
import {
  ExternalLink,
  ShoppingBag,
  HeartHandshake,
  BedDouble,
  ClipboardList,
} from "lucide-react";

// Updated data structure to match the colorful reference image
const QUICK_LINKS = [
  {
    id: "lapor",
    title: "LAPOR!",
    description: "Layanan Aspirasi Pengaduan Rakyat",
    href: "https://lapor.go.id",
    image: "/assets/2024/Lapor.png", // Keep image for Lapor if it exists, or fallback
    bgClass: "bg-white border-2 border-red-100",
    textClass: "text-gray-800",
    descClass: "text-gray-500",
    icon: null, // Use image
    external: true,
  },
  {
    id: "wbs",
    title: "Whistle Blowing System",
    description: "Pengaduan Tindak Pidana Korupsi",
    href: "https://wbs.kemkes.go.id",
    image: "/assets/2025/whistle.png", // Keep image for WBS
    bgClass: "bg-white border-2 border-red-50",
    textClass: "text-gray-800",
    descClass: "text-gray-500",
    icon: null, // Use image
    external: true,
  },
  {
    id: "pengadaan",
    title: "INFO PENGADAAN",
    description: "Pengadaan barang dan jasa",
    href: "https://profngoerahhospitalbali.com/home/info-pengadaan/",
    image: null,
    bgClass: "bg-[#1877F2]", // Vivid Blue
    textClass: "text-white",
    descClass: "text-blue-100",
    icon: ShoppingBag,
    external: true,
  },
  {
    id: "donasi",
    title: "Laporan Donasi Covid-19",
    description: "Penerimaan donasi publik",
    href: "https://profngoerahhospitalbali.com/home/laporan-covid-19/",
    image: null,
    bgClass: "bg-[#00B14F]", // Vivid Green
    textClass: "text-white",
    descClass: "text-green-100",
    icon: HeartHandshake,
    external: true,
  },
  {
    id: "kamar",
    title: "Ketersediaan Kamar",
    description: "Cek kamar rawat inap",
    href: "https://profngoerahhospitalbali.com/kamar/",
    image: null,
    bgClass: "bg-[#8B5CF6]", // Vivid Purple
    textClass: "text-white",
    descClass: "text-purple-100",
    icon: BedDouble,
    external: true,
  },
  {
    id: "survey",
    title: "Survey Kepuasan",
    description: "Beri penilaian layanan kami",
    href: "https://survey.rsupsanglah.com/",
    image: null,
    bgClass: "bg-[#FF5A00]", // Vivid Orange
    textClass: "text-white",
    descClass: "text-orange-100",
    icon: ClipboardList,
    external: true,
  },
];

export function QuickLinksSection() {
  return (
    <SectionWrapper className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-[#1E3A5F] mb-3">
            Informasi Publik & Layanan Cepat
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Akses cepat untuk berbagai layanan publik, pelaporan, dan informasi
            transparansi RSUP Prof. Ngoerah.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {QUICK_LINKS.map((link, index) => (
            <motion.div
              key={link.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Link
                href={link.href}
                className="block h-full group outline-none"
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                <div
                  className={cn(
                    "relative h-full p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col items-center text-center justify-center min-h-[180px]",
                    link.bgClass,
                  )}
                >
                  {/* Icon / Image Area */}
                  <div className="mb-4 relative">
                    {link.image ? (
                      <div className="h-12 w-auto relative flex items-center justify-center">
                        {/* If standard next/image is tricky with dynamic sizing in this context, 
                                allow object-contain. Using a fallback div if image fails logic isn't here, 
                                assuming assets exist or will default gracefully. */}
                        <img
                          src={link.image}
                          alt={link.title}
                          className="h-full w-auto object-contain max-w-[100px]"
                        />
                      </div>
                    ) : (
                      link.icon && (
                        <link.icon
                          className={cn("w-10 h-10", link.textClass)}
                          strokeWidth={1.5}
                        />
                      )
                    )}
                  </div>

                  {/* Title */}
                  <h3
                    className={cn(
                      "font-bold text-sm leading-tight mb-2 uppercase tracking-wide",
                      link.textClass,
                    )}
                  >
                    {link.title}
                  </h3>

                  {/* Description */}
                  <p className={cn("text-xs leading-snug", link.descClass)}>
                    {link.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Footer Contact Info */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2">
            <span>Butuh bantuan? Hubungi</span>
            <span className="font-bold text-[#00B14F]">INFO PENGADUAN</span>
            <span>via WhatsApp:</span>
            <a
              href="https://wa.me/+6281239988570"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 hover:text-[#00B14F] hover:decoration-[#00B14F] transition-colors"
            >
              0812-3998-8570
            </a>
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
