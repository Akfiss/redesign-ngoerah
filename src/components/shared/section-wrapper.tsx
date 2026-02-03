"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  focusEffect?: boolean;
}

export function SectionWrapper({
  children,
  className = "",
  id,
  focusEffect = true,
}: SectionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Dramatic focus effect
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.4, 0.5, 0.6, 1],
    [0.2, 1, 1, 1, 0.2],
  );

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  const filter = useTransform(
    scrollYProgress,
    [0, 0.4, 0.5, 0.6, 1],
    [
      "blur(4px) grayscale(60%)",
      "blur(0px) grayscale(0%)",
      "blur(0px) grayscale(0%)",
      "blur(0px) grayscale(0%)",
      "blur(4px) grayscale(60%)",
    ],
  );

  return (
    <motion.div
      ref={ref}
      id={id}
      style={focusEffect ? { opacity, scale, filter } : undefined}
      // Added min-h-screen and flex alignment to isolate sections
      className={`relative w-full min-h-screen flex flex-col justify-center py-20 ${className}`}
    >
      {children}
    </motion.div>
  );
}
