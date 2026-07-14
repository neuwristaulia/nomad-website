import { FadeUp } from "@/components/FadeUp";
import { FadeIn } from "@/components/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />
        {/* We use a placeholder since we don't have the actual image yet. Can use an unsplash architecture image. */}
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
          alt="Architecture Background"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-20 pt-20">
        <div className="max-w-4xl">
          <FadeUp delay={0.2}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Professional Studio <br />
              <span className="text-white/80">and Consultant</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.4}>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-10 leading-relaxed">
              Kami menciptakan desain yang inovatif dan fungsional, 
              memadukan estetika dengan solusi praktis untuk ruang hidup dan kerja yang lebih baik.
            </p>
          </FadeUp>
          <FadeUp delay={0.6}>
            <Link 
              href="/services" 
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium transition-transform hover:scale-105 active:scale-95"
            >
              Layanan Kami
              <ArrowRight size={18} />
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
