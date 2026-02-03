"use client";

import { useEffect, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { Phone, Mail, Globe, ChevronDown } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Hide top bar when scrolled down more than 50px
    setIsHidden(latest > 50);
  });

  return (
    <div
      className={cn(
        // Removed border-b to make it seamless
        // Increased softness of background for better blending
        "fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md transition-all duration-500 ease-in-out h-10",
        isHidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100",
      )}
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-end gap-6 text-xs font-medium text-gray-600">
        <div className="hidden md:flex items-center gap-6 font-sans tracking-wide">
          {/* Modernized Font: Inter/Sans, slightly darker text */}
          <span className="mr-auto hidden lg:block text-primary/90 font-bold tracking-widest uppercase text-[10px]">
            RSUP Prof. Dr. I.G.N.G. Ngoerah
          </span>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-1.5 hover:text-primary transition-colors group"
          >
            <Mail className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">{CONTACT_INFO.email}</span>
          </a>

          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="flex items-center gap-1.5 hover:text-primary transition-colors group"
          >
            <Phone className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">{CONTACT_INFO.phone}</span>
          </a>
        </div>

        {/* Language Switcher - Seamless, no border */}
        <button className="flex items-center gap-1 hover:text-primary transition-colors pl-6 h-full font-sans font-bold">
          <Globe className="w-3.5 h-3.5" />
          <span>ID</span>
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
