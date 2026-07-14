import { FadeUp } from "@/components/FadeUp";
import { SectionTitle } from "@/components/SectionTitle";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    id: "casa-house",
    title: "Casa House",
    category: "Residensial",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "cork-trees",
    title: "Cork Trees House",
    category: "Residensial",
    image: "https://images.unsplash.com/photo-1613490908592-54c7d0d04c4b?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "salisbury",
    title: "Salisbury House",
    category: "Komersial",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
  },
];

export function Portfolio() {
  return (
    <section className="py-24 bg-background" id="portfolio">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionTitle title="Karya Terbaik Kami" subtitle="Portofolio" />
          <FadeUp delay={0.2} className="mb-12 md:mb-0">
            <Link 
              href="/portfolio"
              className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors border-b border-primary pb-1"
            >
              Lihat Semua Proyek
              <ArrowRight size={16} />
            </Link>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <FadeUp key={project.id} delay={0.1 * (index + 1)}>
              <Link href={`/portfolio/${project.id}`} className="group block">
                <div className="relative h-[400px] rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-primary font-medium text-sm tracking-wider uppercase mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <div className="w-10 h-1 bg-primary rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 delay-100" />
                  </div>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
