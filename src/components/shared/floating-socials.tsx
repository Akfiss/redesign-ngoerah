"use client";

import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const socials = [
  {
    icon: Facebook,
    href: SOCIAL_LINKS.facebook,
    label: "Facebook",
    color: "text-gray-600 hover:text-[#1877F2]",
  },
  {
    icon: Twitter,
    href: SOCIAL_LINKS.twitter,
    label: "Twitter",
    color: "text-gray-600 hover:text-[#1DA1F2]",
  },
  {
    icon: Instagram,
    href: SOCIAL_LINKS.instagram,
    label: "Instagram",
    color: "text-gray-600 hover:text-[#E4405F]",
  },
  {
    icon: Youtube,
    href: SOCIAL_LINKS.youtube,
    label: "YouTube",
    color: "text-gray-600 hover:text-[#FF0000]",
  },
];

export function FloatingSocials() {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      // Changed: Removed rigid container, just a flex-col wrapper positioned fixed
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-4"
    >
      {/* Optional: Thin vertical line behind/connecting them if desired, 
          but for now just the clean buttons as requested "Hilangkan border" */}

      {socials.map((social, index) => (
        <motion.a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          // Changed: Rounded-2xl (Squircle), White bg, Thin border, Shadow
          className={cn(
            "w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/50 relative group",
            social.color,
          )}
          whileHover={{ x: 5, scale: 1.05 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 + index * 0.1 }}
        >
          <social.icon className="w-5 h-5 stroke-[1.5]" />

          {/* Tooltip */}
          <span className="absolute left-full ml-3 px-2 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            {social.label}
          </span>
        </motion.a>
      ))}
    </motion.div>
  );
}
