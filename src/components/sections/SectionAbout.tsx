"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { STATS } from "@/constants/data";

export function SectionAbout() {
  return (
    <section className="bg-background text-white py-28">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="space-y-8">
            <p className="text-sm uppercase tracking-[0.4em] text-primary">About</p>
            <h2 className="text-5xl font-bold leading-tight tracking-[-0.03em]">
              A Studio That Crafts High-End Architecture and Timeless Interiors.
            </h2>
            <div className="h-1 w-24 rounded-full bg-primary" />
            <p className="max-w-2xl text-lg leading-8 text-white/70">
              Nomad Studio blends refined materiality and elegant form to create spaces that feel luxurious, warm, and modern. Our work is rooted in clarity, craftsmanship, and spatial balance.
            </p>
            <p className="max-w-2xl text-lg leading-8 text-white/70">
              From residential homes to commercial interiors, our studio offers a full-service approach through concept, design development, and execution.
            </p>
          </div>

          <div className="relative aspect-square w-full max-w-[720px] overflow-hidden rounded-[40px] border border-border bg-surface shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <Image
              src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1600"
              alt="Interior design detail"
              fill
              className="object-cover"
            />
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-x-6 bottom-6 rounded-[32px] border border-border bg-background/90 p-6 shadow-[0_20px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl"
            >
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {STATS.map((stat) => (
                  <div key={stat.label} className="space-y-2 text-center">
                    <p className="text-3xl font-semibold text-white">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
