"use client";

import { motion } from "framer-motion";
import { Play, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/shared/section-wrapper";

// YouTube Video Data
const VIDEOS = [
  {
    id: "main-video",
    title: "Video Profil RSUP Prof. Dr. I.G.N.G Ngoerah",
    url: "https://www.youtube.com/embed/1x7T6Sdb72w",
    thumbnail: "/assets/slider/Slide-1.png", // Use a thumbnail if actual YT thumb not avail
  },
  {
    id: "secondary-video",
    title: "Layanan Unggulan Kanker Terpadu",
    url: "https://www.youtube.com/embed/CalxIzh-I58",
    thumbnail: "/assets/2021/kanker-terpadu.jpg",
  },
];

export function YouTubeGallerySection() {
  return (
    <SectionWrapper className="py-20 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50 -skew-x-12 -z-10 opacity-50" />

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="text-secondary font-bold tracking-wider text-sm uppercase mb-2 block flex items-center gap-2">
              <Youtube className="w-4 h-4" /> Galeri Video
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#1E3A5F]">
              Kenali Kami Lebih Dekat
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button
              asChild
              variant="outline"
              className="rounded-full border-[#FF0000] text-[#FF0000] hover:bg-[#FF0000] hover:text-white"
            >
              <a
                href="https://www.youtube.com/channel/UC1ZeH_Twu4nQdD_4JCeCAIA"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat Semua Video <Play className="ml-2 w-4 h-4 fill-current" />
              </a>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {VIDEOS.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl overflow-hidden shadow-lg bg-black aspect-video border-4 border-white"
            >
              <iframe
                src={video.url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
