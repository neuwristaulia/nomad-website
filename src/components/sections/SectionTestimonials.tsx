"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/constants/data";

export function SectionTestimonials() {
  return (
    <section className="bg-background text-white py-28">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.4em] text-primary mb-6">Testimonials</p>
          <h2 className="text-5xl font-bold leading-tight tracking-[-0.03em]">
            Clients describe our work as elegant, thoughtful, and transformative.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-[32px] border border-border/70 bg-surface p-10 shadow-[0_18px_60px_rgba(0,0,0,0.22)]"
            >
              <Quote size={32} className="text-primary mb-8" />
              <p className="text-lg leading-8 text-white/75">"{testimonial.quote}"</p>
              <div className="mt-10 border-t border-border/70 pt-6">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-white/60">{testimonial.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
