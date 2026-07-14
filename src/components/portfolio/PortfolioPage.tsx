"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/SectionTitle";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { PROJECTS } from "@/constants/data";

const FILTERS = ["All", "Residensial", "Komersial"];

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="py-24 bg-background text-white min-h-screen">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <SectionTitle title="Portofolio Kami" subtitle="Portfolio" centered />

        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border/70 text-white/70 hover:border-white/80 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
