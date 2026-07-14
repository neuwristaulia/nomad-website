"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CAREER_OPENINGS } from "@/constants/data";

export function SectionCareer() {
  return (
    <section className="bg-background text-white py-28">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-primary mb-6">Career</p>
            <h2 className="text-5xl font-bold leading-tight tracking-[-0.03em]">
              Join our team and help shape the future of premium spaces.
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70">
              We are always looking for creative minds who can bring refined architectural and interior solutions to life.
            </p>
          </div>

          <div className="space-y-4">
            {CAREER_OPENINGS.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="rounded-[32px] border border-border/70 bg-surface p-8 shadow-[0_20px_60px_rgba(0,0,0,0.22)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{position.title}</h3>
                    <p className="text-sm uppercase tracking-[0.3em] text-primary mt-2">{position.type}</p>
                  </div>
                  <span className="text-white/70 text-sm">Apply</span>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-white/70">{position.description}</p>
              </motion.div>
            ))}
            <Link
              href="/career"
              className="inline-flex items-center justify-center rounded-full border border-primary bg-primary/10 px-8 py-4 text-sm font-semibold text-primary transition hover:bg-primary/20"
            >
              See all openings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
