"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Home, Briefcase, PencilRuler } from "lucide-react";

const SERVICES = [
  {
    title: "Desain Arsitektur",
    description: "Rancangan fasad dan struktur yang berani dan elegan untuk hunian maupun bangunan komersial.",
    icon: Building2,
  },
  {
    title: "Desain Interior",
    description: "Solusi interior mewah dengan material dan pencahayaan yang memperkuat suasana ruang.",
    icon: Home,
  },
  {
    title: "Manajemen Proyek",
    description: "Pengelolaan proyek dari awal hingga selesai dengan koordinasi teknis dan estetika.",
    icon: Briefcase,
  },
  {
    title: "Konsultasi Tata Ruang",
    description: "Optimalisasi fungsi ruang dengan pendekatan yang bersih dan jelas.",
    icon: PencilRuler,
  },
];

export function SectionServices() {
  return (
    <section className="bg-surface py-28 text-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.4em] text-primary mb-6">Services</p>
            <h2 className="text-5xl font-bold leading-tight tracking-[-0.03em]">
              Exceptional services for architecture, interior, and project delivery.
            </h2>
          </div>
          <div className="flex gap-4">
            <Link
              href="/services"
              className="rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:border-primary hover:text-primary"
            >
              Explore all services
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group overflow-hidden rounded-[32px] border border-border/70 bg-background p-8 text-white transition hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_18px_60px_rgba(208,0,0,0.15)]"
              >
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface text-primary shadow-[0_18px_40px_rgba(208,0,0,0.16)]">
                  <Icon size={26} />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-sm leading-relaxed text-white/70 mb-8">{service.description}</p>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  <span>Discover</span>
                  <ArrowRight size={16} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
