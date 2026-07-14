"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group overflow-hidden rounded-[28px] border border-border/70 bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
    >
      <Link href={`/portfolio/${project.slug}`} className="block h-full">
        <div className="relative h-[380px] overflow-hidden bg-slate-950">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
        </div>

        <div className="p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary mb-4">
            {project.category}
          </p>
          <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-white/70 mb-6">
            {project.subtitle}
          </p>
          <div className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            <span>View project</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
