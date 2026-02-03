import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google"; // Import fonts
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { SplashScreen } from "@/components/shared/splash-screen";
import { FloatingSocials } from "@/components/shared/floating-socials";
import { BackToTop } from "@/components/shared/back-to-top";

// Configure fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RSUP Prof. Dr. I.G.N.G. Ngoerah | Rumah Sakit Rujukan Nasional",
  description:
    "Website resmi RSUP Prof. Dr. I.G.N.G. Ngoerah - Rumah Sakit Umum Pusat Kelas A di Denpasar, Bali. Layanan kesehatan terpadu dan paripurna.",
  keywords:
    "RSUP Ngoerah, Rumah Sakit Sanglah, RSUP Sanglah, RS Bali, Rumah Sakit Denpasar, Kemenkes",
  authors: [
    {
      name: "RSUP Prof. Dr. I.G.N.G. Ngoerah",
      url: "https://profngoerahhospitalbali.com",
    },
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://profngoerahhospitalbali.com",
    title: "RSUP Prof. Dr. I.G.N.G. Ngoerah",
    description:
      "Ikhlas Melayani - Rumah Sakit Rujukan Nasional wilayah Bali dan Nusa Tenggara",
    siteName: "RSUP Prof. Dr. I.G.N.G. Ngoerah",
  },
  twitter: {
    card: "summary_large_image",
    title: "RSUP Prof. Dr. I.G.N.G. Ngoerah",
    description: "Ikhlas Melayani",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} font-sans antialiased`}
      >
        {/* Splash Screen - Shows on initial load */}
        <SplashScreen />

        {/* Floating Elements */}
        <FloatingSocials />
        <BackToTop />

        {children}
        <Toaster />
      </body>
    </html>
  );
}
