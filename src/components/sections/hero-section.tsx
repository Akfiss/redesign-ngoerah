"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDER_ITEMS = [
  {
    id: 1,
    image: "/images/slider/Slide-1.png",
    title: "Pelayanan Prima",
    subtitle: "Kesehatan Anda prioritas kami dengan standar internasional",
    cta: "Daftar Sekarang",
  },
  {
    id: 2,
    image: "/images/slider/Slide-2.png",
    title: "Teknologi Terkini",
    subtitle: "Peralatan medis modern untuk akurasi diagnosa terbaik",
    cta: "Lihat Fasilitas",
  },
  {
    id: 3,
    image: "/images/slider/Slide-3.png",
    title: "Tim Medis Ahli",
    subtitle: "Ditangani oleh dokter spesialis berpengalaman dan berdedikasi",
    cta: "Cari Dokter",
  },
  {
    id: 4,
    image: "/images/slider/Slide-4.png",
    title: "Rawat Inap Nyaman",
    subtitle: "Fasilitas rawat inap yang menjamin kenyamanan pemulihan",
    cta: "Info Kamar",
  },
  {
    id: 5,
    image: "/images/slider/Slide-5.png",
    title: "IGD 24 Jam",
    subtitle: "Siap melayani kegawatdaruratan kapan saja",
    cta: "Hubungi IGD",
  },
  {
    id: 6,
    image: "/images/slider/Slide-6.png",
    title: "Poliklinik Lengkap",
    subtitle: "Berbagai spesialisasi untuk kebutuhan kesehatan keluarga",
    cta: "Jadwal Dokter",
  },
  {
    id: 7,
    image: "/images/slider/Slide-7.png",
    title: "Penunjang Medis",
    subtitle: "Laboratorium dan radiologi dengan hasil cepat dan akurat",
    cta: "Layanan Penunjang",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDER_ITEMS.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + SLIDER_ITEMS.length) % SLIDER_ITEMS.length,
    );
  };

  useEffect(() => {
    if (autoplay) {
      timeoutRef.current = setTimeout(nextSlide, 5000);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentSlide, autoplay]);

  // Drag handler for swipe navigation
  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setAutoplay(false);
    if (info.offset.x < -50) {
      // Swiped Left -> Next Slide
      nextSlide();
    } else if (info.offset.x > 50) {
      // Swiped Right -> Prev Slide
      prevSlide();
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center pt-32 pb-12 bg-gray-50/50">
      {/* Floating Card Container */}
      <div className="relative w-[95%] lg:w-[94%] h-[70vh] md:h-[75vh] rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border border-white/40 ring-1 ring-gray-100 dark:ring-white/10 mx-auto transform transition-all hover:scale-[1.002]">
        {/* Slides */}
        <AnimatePresence initial={false} mode="popLayout">
          {SLIDER_ITEMS.map((slide, index) =>
            index === currentSlide ? (
              <motion.div
                key={slide.id}
                // Animation states
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, zIndex: -1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                // Drag Properties
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                className="absolute inset-0 cursor-grab active:cursor-grabbing touch-pan-y"
                style={{ touchAction: "pan-y" }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 pointer-events-none">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  {/* Premium Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 lg:px-24 pointer-events-none">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="max-w-2xl text-white"
                  >
                    <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider uppercase bg-white/20 backdrop-blur-md rounded-full border border-white/20">
                      RS Ngoerah
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold font-heading mb-6 leading-tight drop-shadow-lg">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 mb-8 font-light leading-relaxed drop-shadow-md">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-4 pointer-events-auto">
                      <button className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-primary/30">
                        {slide.cta}
                      </button>
                      <button className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/30 rounded-full font-semibold transition-all">
                        Lihat Layanan
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ) : null,
          )}
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={() => {
            setAutoplay(false);
            prevSlide();
          }}
          className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 transition-all hover:scale-110 group z-10"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
        </button>
        <button
          onClick={() => {
            setAutoplay(false);
            nextSlide();
          }}
          className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 transition-all hover:scale-110 group z-10"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {SLIDER_ITEMS.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setAutoplay(false);
                setCurrentSlide(index);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[98%] h-[82%] bg-primary/5 rounded-[3rem] -z-10 blur-3xl opacity-50" />
    </section>
  );
}
