"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Trophy } from "lucide-react";

export const HospitalFeatureCard = () => {
  return (
    <div className="relative w-full max-w-[600px] aspect-[4/3] md:aspect-[16/12] flex items-center justify-center">
      {/* Decorative Background Elements - Subtler and larger */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-teal-50/50 to-blue-50/50 rounded-full blur-[100px] -z-10" />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full h-full"
      >
        {/* Main Image with refined framing */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-white">
          <Image
            src="/assets/slider/Slide-6.png"
            alt="Medical Team"
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
            priority
          />

          {/* Professional Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/80 via-[#1E3A5F]/10 to-transparent opacity-80" />

          {/* Bottom Content Area */}
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold tracking-wider uppercase border border-white/20">
                Pusat Rujukan Nasional
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold font-heading mb-2 leading-tight">
              Layanan Kesehatan <br /> Berstandar Global
            </h3>
            <p className="text-white/80 text-sm md:text-base max-w-sm line-clamp-2">
              Mengutamakan keselamatan dan kenyamanan pasien dengan teknologi
              medis terkini.
            </p>
          </div>
        </div>

        {/* Floating Stat Card 1 - Positioned for balance */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="absolute -right-6 top-12 bg-white p-4 pr-6 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-50 flex items-center gap-4 animate-float-slow max-w-[220px]"
        >
          <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500">
            <Trophy size={24} strokeWidth={2} />
          </div>
          <div>
            <div className="text-xl font-bold text-gray-900 leading-none mb-1">
              Top 10
            </div>
            <div className="text-xs text-gray-500 font-medium">
              Rumah Sakit Terbaik
            </div>
          </div>
        </motion.div>

        {/* Floating Stat Card 2 - Positioned for balance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="absolute -left-6 -bottom-6 bg-white p-4 pr-6 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-50 flex items-center gap-4 animate-float-delayed max-w-[240px]"
        >
          <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center text-teal-600">
            <ShieldCheck size={24} strokeWidth={2} />
          </div>
          <div>
            <div className="text-xl font-bold text-gray-900 leading-none mb-1">
              JCI Accredited
            </div>
            <div className="text-xs text-gray-500 font-medium">
              Standar Kualitas Dunia
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
