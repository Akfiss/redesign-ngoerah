"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote, User } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import Autoplay from "embla-carousel-autoplay";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Bpk. Wayan Sudarma",
    role: "Pasien Rawat Inap",
    rating: 5,
    message:
      "Pelayanan di RS Ngoerah sangat memuaskan. Dokter dan perawat sangat ramah dan profesional. Fasilitas kamar juga bersih dan nyaman.",
    image: null, // Can replace with actual avatar if available
  },
  {
    id: 2,
    name: "Ibu Made Yuliani",
    role: "Pasien Poliklinik",
    rating: 5,
    message:
      "Proses pendaftaran online sangat membantu mengurangi waktu tunggu. Dokter spesialis menjelaskan penyakit dengan sangat detail dan mudah dimengerti.",
    image: null,
  },
  {
    id: 3,
    name: "Anak Agung Gede",
    role: "Keluarga Pasien",
    rating: 4,
    message:
      "Terima kasih atas penanganan cepat di IGD. Petugas sigap dan peralatan sangat lengkap. Semoga terus dipertahankan kualitasnya.",
    image: null,
  },
  {
    id: 4,
    name: "Ibu Ketut Sari",
    role: "Pasien Medical Check Up",
    rating: 5,
    message:
      "Paket MCU sangat lengkap dengan harga yang terjangkau. Hasil pemeriksaan juga keluar tepat waktu. Sangat recommended.",
    image: null,
  },
];

export function TestimonialsSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true }),
  );

  return (
    <SectionWrapper
      className="py-20 bg-fixed bg-center bg-cover relative bg-[url('/assets/slider/Slide-5.png')]"
      focusEffect={false}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1E3A5F]/90 backdrop-blur-sm" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-secondary font-bold tracking-wider text-sm uppercase mb-2 block"
          >
            Apa Kata Mereka
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold font-heading text-white"
          >
            Testimonial Pasien
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Carousel
            plugins={[plugin.current]}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {TESTIMONIALS.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="md:basis-1/2 lg:basis-1/3 p-4"
                >
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl h-full flex flex-col hover:bg-white/20 transition-colors duration-300">
                    <div className="mb-6 text-secondary">
                      <Quote className="w-10 h-10 fill-current opacity-50" />
                    </div>

                    <p className="text-white/90 text-lg mb-6 flex-grow italic leading-relaxed">
                      "{testimonial.message}"
                    </p>

                    <div className="flex items-center gap-4 mt-auto border-t border-white/10 pt-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white">
                        <User className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-base">
                          {testimonial.name}
                        </h4>
                        <p className="text-white/60 text-xs uppercase tracking-wider mb-1">
                          {testimonial.role}
                        </p>
                        <div className="flex text-yellow-400 gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "w-3 h-3",
                                i < testimonial.rating
                                  ? "fill-current"
                                  : "text-white/30",
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex bg-white/10 hover:bg-white/20 border-white/20 text-white" />
            <CarouselNext className="hidden md:flex bg-white/10 hover:bg-white/20 border-white/20 text-white" />
          </Carousel>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
