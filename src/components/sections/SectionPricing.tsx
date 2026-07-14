"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const PACKAGES = [
  {
    label: "Desain Konseptual",
    price: "IDR 25.000.000",
    description: "Solusi awal untuk memvisualisasikan arah proyek Anda dengan mood dan ide desain.",
    features: [
      "Konsultasi awal & site analysis",
      "Konsep desain arsitektur dan interior",
      "Moodboard dan sketsa awal",
      "Visualisasi 3D dasar",
      "Revisi hingga 2 kali",
    ],
  },
  {
    label: "Paket Komprehensif",
    price: "IDR 75.000.000",
    description: "Pendekatan lengkap dari ide hingga gambar kerja untuk pelaksanaan konstruksi.",
    features: [
      "Semua layanan Paket Konseptual",
      "Pengembangan desain lanjut",
      "Visualisasi 3D photorealistic",
      "Dokumen gambar kerja detail",
      "Rencana biaya lengkap",
      "Revisi hingga 4 kali",
    ],
    popular: true,
  },
];

export function SectionPricing() {
  return (
    <section className="bg-surface text-white py-28">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.4em] text-primary mb-6">Pricing</p>
          <h2 className="text-5xl font-bold leading-tight tracking-[-0.03em]">
            Transparent packages for thoughtful and premium design services.
          </h2>
          <div className="h-1 w-24 rounded-full bg-primary mt-8" />
        </div>

        <div className="mt-16 grid gap-6 xl:grid-cols-2">
          {PACKAGES.map((plan) => (
            <motion.div
              key={plan.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.55 }}
              className={`rounded-[32px] border p-10 shadow-[0_28px_90px_rgba(0,0,0,0.22)] ${plan.popular ? "border-primary bg-background" : "border-border bg-background/90"}`}
            >
              {plan.popular && (
                <span className="inline-flex rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                  Recommended
                </span>
              )}
              <h3 className="mt-8 text-3xl font-bold text-white">{plan.label}</h3>
              <p className="mt-4 text-white/70 leading-relaxed">{plan.description}</p>
              <p className="mt-10 text-4xl font-semibold text-white">{plan.price}</p>
              <ul className="mt-10 space-y-4 text-sm text-white/70">
                {plan.features.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-10 inline-flex w-full items-center justify-center rounded-full px-8 py-4 text-sm font-semibold transition ${plan.popular ? "bg-primary text-white hover:bg-primary/90" : "border border-white/10 bg-white/5 text-white hover:bg-white/10"}`}
              >
                Choose plan
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
