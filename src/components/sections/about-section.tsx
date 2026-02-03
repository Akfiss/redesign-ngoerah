"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HospitalFeatureCard } from "@/components/ui/hospital-feature-card";

export function AboutSection() {
  return (
    <SectionWrapper className="py-20 md:py-28 bg-gradient-to-br from-teal-50/50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Text Content */}
          <div className="lg:w-1/2 relative z-10 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold tracking-wider text-sm md:text-base uppercase mb-2 block">
                IKHLAS MELAYANI
              </span>
              <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 leading-tight text-[#1E3A5F]">
                Rumah Sakit Umum Pusat <br />
                <span className="text-gradient">Prof. Dr. I.G.N.G Ngoerah</span>
              </h2>
              <div className="h-1 w-20 bg-secondary rounded-full mb-6" />

              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Rumah Sakit Umum Pusat (RSUP) Prof. Dr. I.G.N.G Ngoerah adalah
                rumah sakit tipe A milik Kementerian Kesehatan yang berlokasi di
                Bali.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Sebagai rumah sakit rujukan Bali dan Nusa Tenggara, RSUP Prof.
                Dr. I.G.N.G Ngoerah selalu mengutamakan mutu dan keselamatan
                pasien dengan didukung oleh fasilitas medis terkini dan tenaga
                medis profesional.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                {[
                  "Rujukan Nasional",
                  "Akreditasi Internasional",
                  "Pelayanan Paripurna",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-[#1E3A5F] font-medium"
                  >
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-6 mb-8">
                <Button
                  size="lg"
                  className="rounded-full px-8 bg-[#1E3A5F] hover:bg-[#1E3A5F]/90"
                >
                  Selengkapnya <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

                {/* Badges */}
                <div className="flex items-center gap-4">
                  {[
                    {
                      src: "/assets/2021/kemenkes-300x300.png.webp",
                      alt: "Kemenkes",
                    },
                    {
                      src: "/assets/2021/germas-300x300.png.webp",
                      alt: "Germas",
                    },
                    {
                      src: "/assets/2021/kars-transparan-300x300.png.webp",
                      alt: "KARS",
                    },
                  ].map((badge, i) => (
                    <motion.div
                      key={i}
                      className="w-12 h-12 bg-white rounded-lg shadow-sm p-2 border border-gray-100"
                      whileHover={{ y: -5 }}
                    >
                      <Image
                        src={badge.src}
                        alt={badge.alt}
                        width={100}
                        height={100}
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Image Composition */}
          <div className="lg:w-1/2 relative z-10 order-1 lg:order-2 flex justify-center lg:justify-end">
            <HospitalFeatureCard />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
