import { FadeUp } from "@/components/FadeUp";
import { SectionTitle } from "@/components/SectionTitle";
import { PencilRuler, Home, Building2, Briefcase } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  {
    id: "01",
    title: "Desain Arsitektur",
    description: "Kami menciptakan desain arsitektur yang inovatif, fungsional, dan berkelanjutan untuk proyek residensial dan komersial yang luar biasa.",
    icon: Building2,
  },
  {
    id: "02",
    title: "Desain Interior",
    description: "Transformasi ruang dalam yang mencerminkan kepribadian Anda dengan estetika modern, material premium, dan perhatian pada setiap detail.",
    icon: Home,
  },
  {
    id: "03",
    title: "Manajemen Proyek",
    description: "Pengawasan komprehensif dari konsep awal hingga penyelesaian untuk memastikan proyek selesai tepat waktu dan sesuai anggaran dengan standar kualitas tinggi.",
    icon: Briefcase,
  },
  {
    id: "04",
    title: "Konsultasi Tata Ruang",
    description: "Layanan konsultasi profesional untuk memaksimalkan potensi ruang, efisiensi energi, dan integrasi lanskap yang harmonis.",
    icon: PencilRuler,
  },
];

export function Services() {
  return (
    <section className="py-24 bg-surface" id="services">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <SectionTitle title="Layanan Kami" subtitle="Keahlian" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <FadeUp key={service.id} delay={0.1 * (index + 1)}>
                <Link href={`/services#${service.id}`} className="block group h-full">
                  <div className="bg-background border border-border/50 p-8 rounded-2xl h-full transition-all duration-300 hover:border-primary/50 hover:shadow-[0_8px_30px_rgb(208,0,0,0.1)] hover:-translate-y-2 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-150" />
                    
                    <div className="flex justify-between items-start mb-8 relative z-10">
                      <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon size={24} />
                      </div>
                      <span className="text-3xl font-bold text-muted-foreground/30">
                        {service.id}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-4 text-white relative z-10 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed relative z-10 text-sm">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
