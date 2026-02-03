"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Activity,
  HeartPulse,
  Stethoscope,
  Pill,
  ShieldAlert,
  Building2,
} from "lucide-react";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { cn } from "@/lib/utils";

// Data based on the user's image (Layanan Kementerian Kesehatan)
const SERVICES = [
  {
    id: 1,
    title: "SATUSEHAT",
    icon: Activity, // Placeholder, will try to match "Plus" logo style if possible or use generic
    color: "text-teal-500",
  },
  {
    id: 2,
    title: "PENANGGULANGAN PENYAKIT",
    icon: Stethoscope,
    color: "text-teal-500",
  },
  {
    id: 3,
    title: "FARMASI DAN ALAT KESEHATAN",
    icon: Pill, // Closest to pharmacy symbol
    color: "text-teal-500",
  },
  {
    id: 4,
    title: "KEBIJAKAN KESEHATAN",
    icon: Building2, // Handshake icon is specific, using Building/Generic for policy or Handshake if available
    color: "text-teal-500",
  },
  {
    id: 5,
    title: "PANTAUAN KEJADIAN KRISIS KESEHATAN",
    icon: ShieldAlert, // Warning/Crisis symbol
    color: "text-teal-500",
  },
  // Duplicating for infinite scroll effect if needed, or just regular scroll
  {
    id: 6,
    title: "SDM KESEHATAN",
    icon: HeartPulse,
    color: "text-teal-500",
  },
];

export function MinistryServicesSection() {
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
    <SectionWrapper className="py-16 bg-gray-50/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-gray-700 uppercase tracking-wide">
            Layanan Kementerian Kesehatan
          </h2>
        </div>

        <div className="relative group/slider">
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll("left")}
            className={cn(
              "absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-lg text-teal-600 transition-all duration-300 opacity-0 group-hover/slider:opacity-100 hover:scale-110 disabled:opacity-0",
              !canScrollLeft && "hidden",
            )}
            disabled={!canScrollLeft}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => scroll("right")}
            className={cn(
              "absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-lg text-teal-600 transition-all duration-300 opacity-0 group-hover/slider:opacity-100 hover:scale-110 disabled:opacity-0",
              !canScrollRight && "hidden",
            )}
            disabled={!canScrollRight}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto pb-8 px-4 scrollbar-hide snap-x snap-mandatory touch-pan-x cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {SERVICES.map((service) => (
              <motion.div
                key={service.id}
                className="flex-shrink-0 w-[240px] md:w-[280px] snap-center"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="relative h-full bg-white rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100 hover:shadow-xl hover:border-teal-100 transition-all duration-300 group h-[280px]">
                  {/* Decorative circle bg for icon */}
                  <div className="w-20 h-20 rounded-2xl bg-teal-50 flex items-center justify-center mb-6 group-hover:bg-teal-500 transition-colors duration-300">
                    <service.icon
                      className="w-10 h-10 text-teal-500 group-hover:text-white transition-colors duration-300"
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="text-sm font-bold text-gray-600 uppercase tracking-tight group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Bottom colored bar on hover */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-emerald-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
