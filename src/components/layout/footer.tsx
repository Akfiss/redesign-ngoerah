"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ChevronRight,
} from "lucide-react";
import {
  CONTACT_INFO,
  SOCIAL_LINKS,
  SITE_CONFIG,
  OPERATING_HOURS,
  NAV_ITEMS,
} from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#1A8F8F] to-[#0D5D5D] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo & Contact */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 bg-white rounded-lg p-1">
                <Image
                  src="/images/logo-rs.png"
                  alt="Logo RSUP Ngoerah"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg font-heading">RS Ngoerah</h3>
                <p className="text-xs text-white/70">Kemenkes RI</p>
              </div>
            </Link>

            <div className="space-y-3 text-sm">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/80 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </a>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Operating Hours */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg font-heading flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Jam Operasional
            </h4>

            <div className="space-y-4 text-sm">
              {/* Visiting Hours */}
              <div className="p-4 rounded-lg bg-white/10">
                <h5 className="font-semibold mb-2">Waktu Berkunjung (Besuk)</h5>
                <ul className="space-y-1 text-white/80">
                  <li>
                    {OPERATING_HOURS.visiting.afternoon.label}:{" "}
                    {OPERATING_HOURS.visiting.afternoon.start} -{" "}
                    {OPERATING_HOURS.visiting.afternoon.end} WITA
                  </li>
                  <li>
                    {OPERATING_HOURS.visiting.evening.label}:{" "}
                    {OPERATING_HOURS.visiting.evening.start} -{" "}
                    {OPERATING_HOURS.visiting.evening.end} WITA
                  </li>
                </ul>
                <p className="mt-2 text-xs text-white/60 italic">
                  * {OPERATING_HOURS.visiting.note}
                </p>
              </div>

              {/* Registration Hours */}
              <div className="p-4 rounded-lg bg-white/10">
                <h5 className="font-semibold mb-2">Waktu Pendaftaran</h5>
                <ul className="space-y-1 text-white/80">
                  <li>
                    Senin - Kamis:{" "}
                    {OPERATING_HOURS.registration.mondayToThursday.start} -{" "}
                    {OPERATING_HOURS.registration.mondayToThursday.end}
                  </li>
                  <li>
                    Jumat: {OPERATING_HOURS.registration.friday.start} -{" "}
                    {OPERATING_HOURS.registration.friday.end}
                  </li>
                </ul>
                <p className="mt-2 text-xs text-white/60 italic">
                  * {OPERATING_HOURS.registration.note}
                </p>
              </div>
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg font-heading">Navigasi Cepat</h4>
            <nav className="space-y-1">
              {NAV_ITEMS.slice(0, 7).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 py-1.5 text-sm text-white/80 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 4: Additional Info */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg font-heading">Layanan Kami</h4>
            <nav className="space-y-1">
              <Link
                href="/pelayanan/jadwal-dokter"
                className="flex items-center gap-2 py-1.5 text-sm text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                Jadwal Dokter
              </Link>
              <Link
                href="/pelayanan/poliklinik"
                className="flex items-center gap-2 py-1.5 text-sm text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                Poliklinik
              </Link>
              <Link
                href="/pelayanan/kapasitas"
                className="flex items-center gap-2 py-1.5 text-sm text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                Kapasitas Tempat Tidur
              </Link>
              <Link
                href="/pelayanan/tarif"
                className="flex items-center gap-2 py-1.5 text-sm text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                Tarif Pelayanan
              </Link>
              <a
                href={SITE_CONFIG.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-1.5 text-sm text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                Pendaftaran Online
              </a>
              <Link
                href="/pelayanan/pengaduan"
                className="flex items-center gap-2 py-1.5 text-sm text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                Pengaduan
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/70">
            <p>
              © {currentYear} Inst. Sistem Informasi Rumah Sakit RSUP Sanglah
              Denpasar. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
