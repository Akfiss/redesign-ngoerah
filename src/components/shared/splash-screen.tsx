"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate progress loading
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2; // Increment progress
      });
    }, 30); // 30ms * 50 steps = 1.5s approx

    // Hide splash screen after progress completes + buffer
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  // Calculate circle circumference
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
        >
          <div className="relative flex flex-col items-center justify-center">
            {/* Minimalist Logo Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-40 h-40 md:w-48 md:h-48 mb-10"
            >
              <Image
                src="/images/logo-rs.png"
                alt="Logo RS Ngoerah"
                fill
                className="object-contain"
                priority
              />

              {/* Elegant Glow Effect behind logo */}
              <motion.div
                className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10"
                animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            {/* Circular Progress Indicator */}
            <div className="relative w-16 h-16 flex items-center justify-center">
              {/* Background Circle */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="transparent"
                  className="stroke-gray-100"
                  strokeWidth="3"
                />
                {/* Progress Circle */}
                <motion.circle
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="transparent"
                  className="stroke-primary"
                  strokeWidth="3"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.1, ease: "linear" }}
                />
              </svg>
              {/* Percentage Text (Optional, keeping it clean for now, just the circle is fine) */}
              {/* <span className="absolute text-[10px] font-medium text-primary">{progress}%</span> */}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
