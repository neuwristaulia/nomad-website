"use client";

import { motion } from "framer-motion";
import { Briefcase, Building2, Home, PencilRuler } from "lucide-react";
import type { Service } from "@/types";

const SERVICE_ICONS = {
  architecture: Building2,
  interior: Home,
  planning: PencilRuler,
  project: Briefcase,
} as const;

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group min-h-[360px] overflow-hidden rounded-[32px] border border-border/60 bg-surface/95 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-[0_10px_25px_rgba(208,0,0,0.1)]">
          <Icon size={24} />
        </div>
        <span className="text-xs uppercase tracking-[0.3em] text-white/40">{service.id}</span>
      </div>
      <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
      <p className="text-sm leading-relaxed text-white/70 mb-6">{service.description}</p>
      <div className="mt-auto text-sm font-semibold text-primary">Read more →</div>
    </motion.div>
  );
}
