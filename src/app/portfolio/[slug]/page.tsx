import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Calendar, Square } from "lucide-react";
import { PROJECTS } from "@/constants/data";
import { SectionTitle } from "@/components/SectionTitle";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";

interface PortfolioPageParams {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default function PortfolioDetailPage({ params }: PortfolioPageParams) {
  const project = PROJECTS.find((item) => item.slug === params.slug);
  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-white">
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <SectionTitle title={project.title} subtitle={project.category} centered />
          <p className="max-w-3xl mx-auto text-center text-white/70 mb-16 leading-relaxed">
            {project.description}
          </p>

          <div className="grid gap-8 lg:grid-cols-[1.3fr,0.7fr]">
            <div className="space-y-8">
              <PortfolioGallery gallery={project.gallery} />
            </div>

            <aside className="rounded-[28px] border border-border/70 bg-surface p-8 shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
              <div className="space-y-8">
                <div className="space-y-3">
                  <h3 className="text-lg uppercase tracking-[0.3em] text-primary">Project Info</h3>
                  <p className="text-white/80 leading-relaxed">Detail proyek, lokasi, dan tahun pelaksanaan.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-white/70">
                    <MapPin size={18} className="text-primary" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/70">
                    <Calendar size={18} className="text-primary" />
                    <span>{project.year}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/70">
                    <Square size={18} className="text-primary" />
                    <span>{project.area}</span>
                  </div>
                  <div className="text-sm text-white/70">
                    <span className="block font-semibold text-white mb-1">Client</span>
                    <span>{project.client}</span>
                  </div>
                </div>

                <div className="rounded-3xl bg-background p-6 border border-border/60">
                  <h4 className="font-semibold text-white mb-4">Ingin bekerja sama?</h4>
                  <p className="text-sm leading-relaxed text-white/70 mb-6">
                    Hubungi tim kami untuk diskusi proyek, anggaran, dan tahapan desain berikutnya.
                  </p>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary/10 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/20"
                  >
                    Hubungi Kami
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
