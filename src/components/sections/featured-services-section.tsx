"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Activity,
  HeartPulse,
  Stethoscope,
  Baby,
  Pill,
  ShieldAlert,
  Building2,
  Brain,
  Bone,
} from "lucide-react";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { cn } from "@/lib/utils";
import Image from "next/image";

// Merged "Layanan Unggulan" & "Pengembangan" into one scrollable "Layanan Medis Terpadu" slider
const FEATURED_SERVICES = [
  {
    id: 1,
    title: "Layanan Jantung Terpadu",
    icon: HeartPulse,
    description: "Perawatan jantung komprehensif dengan teknologi terkini.",
    color: "text-rose-500",
    bg: "bg-rose-50 group-hover:bg-rose-500",
  },
  {
    id: 2,
    title: "Layanan Kanker Terpadu",
    icon: Activity,
    description: "Pendekatan multidisiplin untuk penanganan kanker terbaik.",
    color: "text-purple-500",
    bg: "bg-purple-50 group-hover:bg-purple-500",
  },
  {
    id: 3,
    title: "Kesehatan Ibu & Anak",
    icon: Baby,
    description:
      "Layanan parupurna untuk kesehatan ibu dan tumbuh kembang anak.",
    color: "text-pink-500",
    bg: "bg-pink-50 group-hover:bg-pink-500",
  },
  {
    id: 4,
    title: "Ngoerah Orthopaedic Centre",
    icon: Bone,
    description: "Pusat rujukan ortopedi dan traumatologi unggulan.",
    color: "text-blue-500",
    bg: "bg-blue-50 group-hover:bg-blue-500",
  },
  {
    id: 5,
    title: "Wellness & Aesthetic",
    icon: Stethoscope,
    description: "Klinik estetika dan kebugaran medis terpercaya.",
    color: "text-teal-500",
    bg: "bg-teal-50 group-hover:bg-teal-500",
  },
  {
    id: 6,
    title: "Layanan Stroke Unit",
    icon: Brain,
    description: "Penanganan stroke akut dengan respon cepat.",
    color: "text-orange-500",
    bg: "bg-orange-50 group-hover:bg-orange-500",
  },
];

export function FeaturedServicesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = current.clientWidth / 2; // Scroll half screen width
      const targetScroll =
        direction === "left"
          ? current.scrollLeft - scrollAmount
          : current.scrollLeft + scrollAmount;

      current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  return (
    <SectionWrapper className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(#1E3A5F 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">
              Kementerian Kesehatan RI
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#1E3A5F]">
              Layanan Medis Terpadu
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl">
              Layanan unggulan dan pengembangan RSUP Ngoerah yang didukung oleh
              tenaga medis ahli dan fasilitas berstandar internasional.
            </p>
          </div>

          {/* Navigation Buttons (Top Right) */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={cn(
                "w-12 h-12 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 transition-all hover:bg-primary hover:text-white hover:border-primary",
                !canScrollLeft &&
                  "opacity-50 cursor-not-allowed hover:bg-white hover:text-gray-700",
              )}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={cn(
                "w-12 h-12 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 transition-all hover:bg-primary hover:text-white hover:border-primary",
                !canScrollRight &&
                  "opacity-50 cursor-not-allowed hover:bg-white hover:text-gray-700",
              )}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-8 -mx-4 px-4 md:px-0 md:mx-0 scrollbar-hide snap-x snap-mandatory touch-pan-x cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {FEATURED_SERVICES.map((service) => (
            <motion.div
              key={service.id}
              className="flex-shrink-0 w-[280px] md:w-[320px] snap-center h-full"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative h-full bg-white rounded-3xl p-8 flex flex-col items-start text-left shadow-lg shadow-gray-100 border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group min-h-[320px]">
                {/* Icon Background */}
                <div
                  className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300",
                    service.bg,
                  )}
                >
                  <service.icon
                    className={cn(
                      "w-8 h-8 transition-colors duration-300 group-hover:text-white",
                      service.color,
                    )}
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="text-xl font-bold font-heading text-gray-800 mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                  {service.description}
                </p>

                {/* Arrow Link */}
                <div className="flex items-center text-sm font-bold text-gray-400 group-hover:text-primary transition-colors mt-auto">
                  Selengkapnya{" "}
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
