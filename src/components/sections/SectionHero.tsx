"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function SectionHero() {
  return (
    <section className="relative min-h-[980px] overflow-hidden bg-background text-white">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2400"
          alt="Architecture background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
      </div>

      <div className="container relative mx-auto px-4 md:px-6 lg:px-8 pt-40 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-primary mb-8">Architecture & Interior Studio</p>
          <h1 className="text-[4.75rem] leading-[0.96] font-bold tracking-[-0.04em] text-white max-w-4xl md:text-[5.5rem] lg:text-[6rem]">
            Bring Beauty to Every Corner of Your Home
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70">
            We craft luxury living spaces through thoughtful architecture and refined interior design for modern homes and commercial spaces.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white transition hover:bg-primary/90"
            >
              View Portfolio
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
