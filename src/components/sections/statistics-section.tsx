"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, UserCheck, Building2, UsersRound } from "lucide-react";
import { STATISTICS } from "@/lib/constants";

// Animated counter hook
function useCounter(
  end: number,
  duration: number = 2000,
  startOnView: boolean = true,
) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!startOnView && !hasStarted) return;
    if (!hasStarted) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, hasStarted, startOnView]);

  return { count, start: () => setHasStarted(true) };
}

function StatCard({
  stat,
  index,
}: {
  stat: { id: string; value: number; label: string; suffix: string };
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { count, start } = useCounter(stat.value, 2000);

  useEffect(() => {
    if (isInView) {
      start();
    }
  }, [isInView, start]);

  const icons: { [key: string]: typeof Users } = {
    patients: Users,
    doctors: UserCheck,
    departments: Building2,
    employees: UsersRound,
  };

  const Icon = icons[stat.id] || Users;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-4">
        <Icon className="w-8 h-8 text-secondary" />
      </div>
      <div className="text-4xl md:text-5xl font-bold font-heading mb-2">
        {count.toLocaleString()}
        {stat.suffix}
      </div>
      <div className="text-white/80 text-sm md:text-base">{stat.label}</div>
    </motion.div>
  );
}

export function StatisticsSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-[#1A8F8F] text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Pencapaian Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mt-2">
            Statistik & Prestasi
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATISTICS.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
