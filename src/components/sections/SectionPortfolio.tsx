"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "Casa House",
    category: "Residensial",
    href: "/portfolio/casa-house",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600",
  },
  {
    title: "Cork Trees House",
    category: "Residensial",
    href: "/portfolio/cork-trees-house",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1600",
  },
  {
    title: "Salisbury House",
    category: "Komersial",
    href: "/portfolio/salisbury-house",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600",
  },
];

export function SectionPortfolio() {
  return (
    <section className="bg-background text-white py-28">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.4em] text-primary mb-6">Portfolio</p>
            <h2 className="text-5xl font-bold leading-tight tracking-[-0.03em]">
              Showcasing signature projects with strong architectural storytelling.
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:border-primary hover:text-primary"
          >
            View all projects
          </Link>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group overflow-hidden rounded-[32px] border border-border/70 bg-surface shadow-[0_20px_70px_rgba(0,0,0,0.28)]"
            >
              <Link href={project.href} className="block h-full">
                <div className="relative h-[420px] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                </div>
                <div className="space-y-4 p-8">
                  <p className="text-xs uppercase tracking-[0.35em] text-primary">{project.category}</p>
                  <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">Detail project showcase dengan atmosfir mewah dan rapi.</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
