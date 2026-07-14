import { FadeUp } from "@/components/FadeUp";
import { SectionTitle } from "@/components/SectionTitle";
import { Check } from "lucide-react";
import Link from "next/link";

const PACKAGES = [
  {
    name: "Desain Konseptual",
    price: "IDR 25.000.000",
    description: "Cocok untuk eksplorasi ide dan visualisasi awal proyek Anda.",
    features: [
      "Konsultasi awal & pengumpulan kebutuhan",
      "Konsep desain arsitektur/interior",
      "Moodboard & sketsa awal",
      "Visualisasi 3D dasar (2 view)",
      "Revisi desain 2 kali"
    ],
    isPopular: false,
  },
  {
    name: "Paket Komprehensif",
    price: "IDR 75.000.000",
    description: "Solusi lengkap dari desain hingga gambar kerja detail untuk konstruksi.",
    features: [
      "Semua fitur Paket Konseptual",
      "Pengembangan desain mendalam",
      "Visualisasi 3D photorealistic (5 view)",
      "Gambar kerja detail (DED) lengkap",
      "Rencana Anggaran Biaya (RAB)",
      "Revisi desain 4 kali"
    ],
    isPopular: true,
  },
];

export function Pricing() {
  return (
    <section className="py-24 bg-surface" id="pricing">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <SectionTitle title="Paket Layanan" subtitle="Harga" centered />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-16">
          {PACKAGES.map((pkg, index) => (
            <FadeUp key={pkg.name} delay={0.1 * (index + 1)}>
              <div className={`relative p-8 rounded-3xl h-full border ${pkg.isPopular ? 'bg-background border-primary shadow-[0_8px_30px_rgb(208,0,0,0.15)]' : 'bg-background/50 border-border'}`}>
                {pkg.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Paling Diminati
                  </div>
                )}
                
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{pkg.description}</p>
                <div className="text-3xl font-bold text-white mb-8 border-b border-border pb-8">
                  {pkg.price}
                </div>
                
                <ul className="flex flex-col gap-4 mb-10">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 bg-primary/20 p-1 rounded-full text-primary">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-white/80 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  href="/contact"
                  className={`block w-full py-4 rounded-xl text-center font-medium transition-colors ${pkg.isPopular ? 'bg-primary text-white hover:bg-primary/90' : 'bg-surface text-white border border-border hover:border-primary hover:text-primary'}`}
                >
                  Pilih Paket
                </Link>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
