import { FadeUp } from "@/components/FadeUp";
import { FadeIn } from "@/components/FadeIn";
import Image from "next/image";

export function About() {
  return (
    <section className="py-24 bg-background overflow-hidden" id="about">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-16 items-center">
          <div className="relative">
            <FadeIn className="relative aspect-[4/5] w-full overflow-hidden rounded-[40px] border border-border/70 bg-surface shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
              <Image
                src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1000"
                alt="Architecture Design"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </FadeIn>

            <FadeUp delay={0.3} className="absolute -bottom-8 right-0 w-full max-w-[380px] rounded-[32px] border border-border/50 bg-background/95 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-3xl font-semibold text-primary">10+</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60 mt-1">Years Exp.</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-primary">150+</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60 mt-1">Projects</p>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="lg:pl-8">
            <FadeUp>
              <p className="text-sm uppercase tracking-[0.4em] text-primary mb-4">About</p>
            </FadeUp>
            <FadeUp>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
                Menciptakan ruang yang <span className="text-primary">menginspirasi</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="h-1 w-24 rounded-full bg-primary mb-8" />
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className="space-y-6 max-w-xl">
                <p className="text-lg text-white/75 leading-relaxed">
                  Nomad Studio adalah biro arsitektur dan desain interior terkemuka. Kami percaya bahwa setiap ruang memiliki cerita yang kuat, dan misi kami adalah mewujudkan visi Anda dengan desain berkelas dan eksekusi yang teliti.
                </p>
                <p className="text-lg text-white/75 leading-relaxed">
                  Pendekatan kami menggabungkan keindahan estetika dengan fungsionalitas yang mulus. Setiap detail dirancang untuk mencerminkan kepribadian dan gaya hidup klien secara otentik.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.4}>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Desain Arsitektur Modern",
                  "Perencanaan Tata Ruang",
                  "Konsultasi Interior",
                  "Manajemen Proyek",
                  "Desain Berkelanjutan",
                  "Material Premium"
                ].map((item, index) => (
                  <div key={index} className="rounded-3xl border border-border/60 bg-surface/80 p-4">
                    <p className="text-white/90">{item}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
