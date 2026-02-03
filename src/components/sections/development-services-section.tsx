"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Sparkles } from "lucide-react";

// Development Services - NOC and Wellness as shown in reference
const DEV_SERVICES = [
  {
    id: "noc",
    title: "Ngoerah Orthopaedic Centre",
    shortTitle: "NOC",
    description: "Pusat pelayanan orthopedi terpadu dengan teknologi modern",
    icon: Building2,
    image: "/assets/2021/img-01.jpg",
    href: "/pelayanan/noc",
    hasImage: true,
  },
  {
    id: "wellness",
    title: "Wellness dan Aesthetic",
    shortTitle: "Wellness",
    description: "Layanan kesehatan dan kecantikan premium",
    icon: Sparkles,
    image: "/assets/2021/kulit-web.jpg",
    href: "/pelayanan/wellness",
    hasImage: true,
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

export function DevelopmentServicesSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#1E3A5F]">
            PELAYANAN PENGEMBANGAN
          </h2>
        </motion.div>

        {/* Service Cards - Horizontal layout matching reference */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-0"
        >
          {DEV_SERVICES.map((service, index) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Link href={service.href} className="block group">
                <div className="relative h-[300px] md:h-[350px] flex overflow-hidden">
                  {/* Left side - Image */}
                  <div className="relative w-1/2 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Right side - Content */}
                  <div
                    className={`w-1/2 ${index === 0 ? "bg-[#1E3A5F]" : "bg-primary"} text-white p-6 md:p-8 flex flex-col justify-center`}
                  >
                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold font-heading mb-3">
                      {service.title}
                    </h3>
                    <span className="text-white/80 text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      more info
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
