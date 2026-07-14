"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface PortfolioGalleryProps {
  gallery: string[];
}

export function PortfolioGallery({ gallery }: PortfolioGalleryProps) {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        {gallery.map((image, index) => (
          <motion.div
            key={image}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.45, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[28px] bg-surface h-[280px]"
          >
            <Image
              src={image}
              alt={`Project gallery image ${index + 1}`}
              fill
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
