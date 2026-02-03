"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Activity,
  Bed,
  Scissors,
  Stethoscope,
  HeartPulse,
  Truck,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { cn } from "@/lib/utils";

// Main Services - Bento Grid Style
const SERVICES = [
  {
    id: "igd",
    title: "Pelayanan Gawat Darurat",
    description:
      "Layanan emergensi 24 jam untuk penyelamatan nyawa dan pencegahan kecacatan.",
    icon: Truck,
    href: "/pelayanan/igd",
    color: "from-red-500 to-red-600",
    size: "col-span-1 md:col-span-2 lg:col-span-2 row-span-2", // Large card
    delay: 0.1,
  },
  {
    id: "rawat-jalan",
    title: "Pelayanan Rawat Jalan",
    description: "Observasi, diagnosis, dan pengobatan tanpa rawat inap.",
    icon: UserPlus,
    href: "/pelayanan/rawat-jalan",
    color: "from-teal-500 to-teal-600",
    size: "col-span-1 md:col-span-1 lg:col-span-1 row-span-1",
    delay: 0.2,
  },
  {
    id: "rawat-inap",
    title: "Pelayanan Rawat Inap",
    description: "Perawatan intensif dengan fasilitas lengkap.",
    icon: Bed,
    href: "/pelayanan/rawat-inap",
    color: "from-blue-500 to-blue-600",
    size: "col-span-1 md:col-span-1 lg:col-span-1 row-span-1",
    delay: 0.3,
  },
  {
    id: "operasi",
    title: "Kamar Operasi",
    description: "Tindakan pembedahan steril dan modern.",
    icon: Scissors,
    href: "/pelayanan/operasi",
    color: "from-indigo-500 to-indigo-600",
    size: "col-span-1 md:col-span-2 lg:col-span-1 row-span-1",
    delay: 0.4,
  },
  {
    id: "icu",
    title: "Intensive Care Unit (ICU)",
    description: "Perawatan kritis dengan pemantauan ketat.",
    icon: HeartPulse,
    href: "/pelayanan/icu",
    color: "from-orange-500 to-orange-600",
    size: "col-span-1 md:col-span-1 lg:col-span-1 row-span-1",
    delay: 0.5,
  },
  {
    id: "penunjang",
    title: "Pelayanan Penunjang",
    description: "Radiologi, Laboratorium, dan Farmasi.",
    icon: Activity,
    href: "/pelayanan/penunjang",
    color: "from-primary to-emerald-600",
    size: "col-span-1 md:col-span-2 lg:col-span-2 row-span-1", // Wide card
    delay: 0.6,
  },
  {
    id: "lainnya",
    title: "Layanan Lainnya",
    description: "Layanan kesehatan komprehensif lainnya.",
    icon: Stethoscope,
    href: "/pelayanan/lainnya",
    color: "from-purple-500 to-purple-600",
    size: "col-span-1 md:col-span-1 lg:col-span-1 row-span-1",
    delay: 0.7,
  },
];

export function MainServicesSection() {
  return (
    <SectionWrapper className="py-20 bg-gray-50/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider block mb-2"
          >
            Fasilitas & Layanan
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold font-heading text-[#1E3A5F] mb-4"
          >
            Layanan Medis Terpadu RS Ngoerah
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600"
          >
            Kami menyediakan layanan kesehatan komprehensif dengan standar
            internasional untuk memenuhi kebutuhan kesehatan Anda dan keluarga.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px]">
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay, duration: 0.5 }}
              className={cn(
                "group relative overflow-hidden rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300",
                service.size,
                "bg-white",
              )}
            >
              <Link
                href={service.href}
                className="block h-full w-full p-6 md:p-8 flex flex-col justify-between relative z-10"
              >
                {/* Background Gradient on Hover */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10",
                    service.color,
                  )}
                />

                {/* Content */}
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 group-hover:bg-white/20 flex items-center justify-center mb-4 transition-colors duration-300 text-primary group-hover:text-white">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-gray-800 group-hover:text-white mb-2 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                    {service.description}
                  </p>
                </div>

                <div className="flex justify-end mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
