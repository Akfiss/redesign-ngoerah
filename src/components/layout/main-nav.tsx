"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { ChevronDown, ChevronRight, Menu, Globe } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { MAIN_NAV_ITEMS, NavItem } from "@/lib/navigation-data";
import { SITE_CONFIG } from "@/lib/constants";

export function MainNav() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className={cn(
          "hidden lg:block fixed top-0 left-0 w-full z-40 transition-all duration-300",
          // Navbar now always at top since Top Bar is gone
        )}
      >
        <div
          className={cn(
            "w-full transition-all duration-300",
            isScrolled
              ? "bg-white/70 backdrop-blur-2xl border-b border-white/20 shadow-sm py-2 supports-[backdrop-filter]:bg-white/60"
              : "bg-white/40 backdrop-blur-md border-b border-white/10 shadow-none py-4 supports-[backdrop-filter]:bg-white/30",
          )}
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-20">
              {/* Logo Section */}
              <Link
                href="/"
                className="flex-shrink-0 relative group"
                onClick={() => window.location.reload()}
              >
                <div className="relative w-64 h-16 transition-transform duration-300 group-hover:scale-105 flex items-center">
                  <Image
                    src="/images/logo-rs.png"
                    alt="Logo RS Ngoerah"
                    fill
                    className="object-contain object-left"
                    priority
                  />
                </div>
              </Link>

              {/* Navigation Items + Language Switcher */}
              <div className="flex items-center justify-center flex-1 px-4 gap-4">
                <div className="flex items-center">
                  {MAIN_NAV_ITEMS.map((item) => (
                    <NavItemLevel1 key={item.title} item={item} />
                  ))}
                </div>
                {/* Language Switcher - Moved here after FAQ */}
                <div className="h-6 w-px bg-gray-300/50 mx-2" /> {/* Divider */}
                <button className="flex items-center gap-1.5 text-sm font-bold text-gray-600 hover:text-primary transition-colors px-2 py-1 rounded-full hover:bg-white/50">
                  <Globe className="w-4 h-4" />
                  <span>ID</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>

              {/* CTA Button */}
              <div className="flex-shrink-0 pl-4">
                <Button
                  asChild
                  className="rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 px-6 py-5 font-bold tracking-wide group transition-all duration-300 hover:scale-105"
                >
                  <a
                    href={SITE_CONFIG.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pendaftaran Pasien
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Toggle */}
      <div
        className={cn(
          "lg:hidden fixed right-4 z-50 transition-all duration-300",
          isScrolled ? "top-3" : "top-3",
        )}
      >
        {/* Mobile Logo when scrolled */}
        <div
          className={cn(
            "fixed top-4 left-4 transition-opacity duration-300",
            isScrolled ? "opacity-100" : "opacity-0 pointer-events-none",
          )}
        >
          <div className="w-32 h-10 relative">
            <Image
              src="/images/logo-rs.png"
              alt="Logo"
              fill
              className="object-contain object-left"
            />
          </div>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-md border border-gray-100"
            >
              <Menu className="w-6 h-6 text-primary" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[85vw] sm:w-[400px] p-0 border-l border-white/20"
          >
            <div className="bg-gradient-to-b from-white to-gray-50 h-full flex flex-col">
              <div className="p-6 border-b border-gray-100">
                <span className="text-xl font-bold font-heading text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Menu Utama
                </span>
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              </div>

              <ScrollArea className="flex-1 px-4 py-4">
                <div className="space-y-2 pb-10">
                  <Accordion type="multiple" className="w-full">
                    {MAIN_NAV_ITEMS.map((item, index) => (
                      <MobileNavItem
                        key={item.title}
                        item={item}
                        index={index}
                        setIsOpen={setIsOpen}
                      />
                    ))}
                  </Accordion>

                  {/* Mobile Language Switcher */}
                  <div className="py-2 px-1">
                    <button className="flex items-center gap-2 py-3 px-4 w-full text-sm font-semibold text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl transition-all">
                      <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-primary">
                        <Globe className="w-4 h-4" />
                      </div>
                      Bahasa: Indonesia (ID)
                    </button>
                  </div>

                  {/* Mobile CTA */}
                  <div className="mt-4 px-2">
                    <Button
                      className="w-full rounded-full bg-primary h-12 text-base font-bold"
                      asChild
                    >
                      <a href={SITE_CONFIG.registrationUrl}>
                        Pendaftaran Pasien
                      </a>
                    </Button>
                  </div>
                </div>
              </ScrollArea>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

// ========== DESKTOP COMPONENTS ==========

function NavItemLevel1({ item }: { item: NavItem }) {
  const [isHovered, setIsHovered] = React.useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  const isActive = React.useMemo(() => {
    if (item.href === "/" && pathname === "/") return true;
    if (item.href && item.href !== "/" && pathname.startsWith(item.href))
      return true;
    if (item.children) {
      return item.children.some(
        (child) =>
          child.href && child.href !== "#" && pathname.startsWith(child.href),
      );
    }
    return false;
  }, [pathname, item.href, item.children]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsHovered(false), 200);
  };

  if (!item.children) {
    return (
      <Link
        href={item.href || "#"}
        className={cn(
          "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-300 relative rounded-full",
          isActive
            ? "text-primary font-bold bg-primary/10"
            : "text-gray-600 hover:text-primary hover:bg-primary/5",
        )}
      >
        {item.icon && <item.icon className="w-4 h-4" />}
        {item.title}
      </Link>
    );
  }

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={cn(
          "flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-all duration-300 outline-none rounded-full mx-1",
          isHovered || isActive
            ? "bg-primary/10 text-primary font-bold"
            : "text-gray-600 hover:text-primary hover:bg-primary/5",
        )}
      >
        {item.icon && <item.icon className="w-4 h-4" />}
        {item.title}
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 transition-transform duration-300 opacity-70",
            isHovered && "rotate-180",
          )}
        />
      </button>

      {isHovered && (
        <div className="absolute top-full left-0 w-full h-4 bg-transparent z-40" />
      )}

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute top-[calc(100%+8px)] left-0 min-w-[260px] p-2 bg-white/90 backdrop-blur-2xl rounded-2xl shadow-xl shadow-gray-200/50 border border-white/40 z-50 glass-panel"
            style={{ transformOrigin: "top left" }}
          >
            <div className="absolute inset-0 rounded-2xl border border-white/50 pointer-events-none" />

            <ul className="flex flex-col gap-1 relative z-10">
              {item.children.map((child) => (
                <NavItemLevel2 key={child.title} item={child} />
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavItemLevel2({ item }: { item: NavItem }) {
  const [isHovered, setIsHovered] = React.useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsHovered(false), 200);
  };

  const menuItemClass = cn(
    "flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl transition-all duration-200 group w-full text-left",
    isHovered
      ? "bg-white/80 shadow-sm text-primary"
      : "text-gray-700 hover:bg-white/50 hover:shadow-sm hover:text-primary",
  );

  const iconBoxClass = cn(
    "w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 flex-shrink-0",
    isHovered
      ? "bg-primary text-white shadow-md shadow-primary/20"
      : "bg-gradient-to-br from-gray-50 to-gray-100 text-gray-500 group-hover:text-primary",
  );

  if (!item.children) {
    return (
      <li>
        <Link
          href={item.href || "#"}
          className={menuItemClass}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className={iconBoxClass}>
            {item.icon && <item.icon className="w-4 h-4" />}
          </div>
          <span className="font-medium text-sm">{item.title}</span>
        </Link>
      </li>
    );
  }

  return (
    <li
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button className={menuItemClass}>
        <div className="flex items-center gap-3">
          <div className={iconBoxClass}>
            {item.icon && <item.icon className="w-4 h-4" />}
          </div>
          <span className="font-medium text-sm">{item.title}</span>
        </div>
        <ChevronRight
          className={cn(
            "w-3.5 h-3.5 opacity-40 transition-opacity",
            isHovered && "opacity-100",
          )}
        />
      </button>

      {isHovered && (
        <div className="absolute top-0 left-full w-4 h-full bg-transparent z-40" />
      )}

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: -10, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -5, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute top-0 left-[calc(100%+8px)] min-w-[240px] p-1.5 bg-white/95 backdrop-blur-2xl rounded-xl shadow-xl shadow-gray-200/50 border border-white/40 z-50 glass-panel"
          >
            <div className="absolute inset-0 rounded-xl border border-white/50 pointer-events-none" />

            <ul className="flex flex-col gap-0.5 relative z-10">
              {item.children.map((child) => (
                <li key={child.title}>
                  <Link
                    href={child.href || "#"}
                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 rounded-xl hover:bg-white/50 hover:shadow-sm hover:text-primary transition-all duration-200 group"
                  >
                    <div className="w-8 h-8 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 group-hover:border-primary/20 group-hover:text-primary transition-colors flex-shrink-0">
                      {child.icon ? (
                        <child.icon className="w-3.5 h-3.5" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                      )}
                    </div>
                    <span className="font-medium text-sm">{child.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileNavItem({
  item,
  index,
  setIsOpen,
}: {
  item: NavItem;
  index: number;
  setIsOpen: (open: boolean) => void;
}) {
  if (!item.children) {
    return (
      <Link
        href={item.href || "#"}
        onClick={() => setIsOpen(false)}
        className="flex items-center gap-3 py-3 px-4 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl transition-all mb-1"
      >
        <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-primary">
          {item.icon && <item.icon className="w-4 h-4" />}
        </div>
        {item.title}
      </Link>
    );
  }

  return (
    <AccordionItem value={`item-${index}`} className="border-b-0 mb-1">
      <AccordionTrigger className="py-3 px-4 text-sm font-semibold text-gray-700 hover:text-primary hover:no-underline hover:bg-primary/5 rounded-xl transition-all [&[data-state=open]]:bg-primary/5 [&[data-state=open]]:text-primary">
        <span className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-primary">
            {item.icon && <item.icon className="w-4 h-4" />}
          </div>
          {item.title}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <div className="pl-4 pr-2 py-2 space-y-1">
          {item.children.map((child, childIndex) => (
            <MobileNavItemLevel2
              key={child.title}
              item={child}
              parentIndex={index}
              index={childIndex}
              setIsOpen={setIsOpen}
            />
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

function MobileNavItemLevel2({
  item,
  parentIndex,
  index,
  setIsOpen,
}: {
  item: NavItem;
  parentIndex: number;
  index: number;
  setIsOpen: (open: boolean) => void;
}) {
  if (!item.children) {
    return (
      <Link
        href={item.href || "#"}
        onClick={() => setIsOpen(false)}
        className="flex items-center gap-3 py-2.5 px-3 text-sm font-medium text-gray-600 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
        {item.title}
      </Link>
    );
  }

  return (
    <Accordion type="single" collapsible>
      <AccordionItem
        value={`item-${parentIndex}-${index}`}
        className="border-b-0"
      >
        <AccordionTrigger className="py-2.5 px-3 text-sm font-medium text-gray-600 hover:text-primary hover:no-underline rounded-lg hover:bg-primary/5 [&[data-state=open]]:text-primary">
          <span className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            {item.title}
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="pl-6 space-y-1 pt-1">
            {item.children.map((child) => (
              <Link
                key={child.title}
                href={child.href || "#"}
                onClick={() => setIsOpen(false)}
                className="block py-2 px-3 text-xs font-medium text-gray-500 hover:text-primary hover:bg-primary/5 rounded-md transition-colors border-l border-gray-100 ml-1"
              >
                {child.title}
              </Link>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
