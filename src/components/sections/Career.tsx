import { FadeUp } from "@/components/FadeUp";
import { SectionTitle } from "@/components/SectionTitle";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const POSITIONS = [
  { title: "Arsitek Senior", type: "Full-time" },
  { title: "Arsitek Junior", type: "Full-time" },
  { title: "Desainer Interior", type: "Full-time" },
  { title: "Praktik Magang", type: "Internship" },
];

export function Career() {
  return (
    <section className="py-24 bg-surface" id="career">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <SectionTitle title="Bergabung dengan Tim Kami" subtitle="Karir" />
            <FadeUp delay={0.2}>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Kami selalu mencari bakat kreatif yang penuh semangat untuk bergabung dengan studio kami. Jika Anda memiliki visi untuk menciptakan desain yang luar biasa, mari berkarya bersama kami.
              </p>
              
              <div className="flex flex-col gap-4">
                {POSITIONS.map((pos, index) => (
                  <div key={index} className="bg-background border border-border p-6 rounded-xl flex items-center justify-between group hover:border-primary transition-colors">
                    <div>
                      <h4 className="font-bold text-white text-lg">{pos.title}</h4>
                      <p className="text-sm text-primary">{pos.type}</p>
                    </div>
                    <Link href="/career" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-white group-hover:bg-primary group-hover:border-primary transition-all">
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                ))}
              </div>
              
              <div className="mt-10">
                <Link href="/career" className="text-primary font-medium hover:text-white transition-colors underline underline-offset-4 decoration-primary/30 hover:decoration-primary">
                  Lihat Semua Posisi & FAQ
                </Link>
              </div>
            </FadeUp>
          </div>
          
          <div className="bg-background rounded-3xl p-8 md:p-12 border border-border">
            <FadeUp>
              <h3 className="text-3xl font-bold mb-2">Join Us</h3>
              <p className="text-muted-foreground mb-8">Tinggalkan pesan dan portofolio Anda.</p>
              
              <form className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="firstName" className="text-sm text-white/80">Nama Depan</label>
                    <input type="text" id="firstName" className="bg-surface border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="lastName" className="text-sm text-white/80">Nama Belakang</label>
                    <input type="text" id="lastName" className="bg-surface border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm text-white/80">Email</label>
                  <input type="email" id="email" className="bg-surface border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="portfolio" className="text-sm text-white/80">Link Portofolio</label>
                  <input type="url" id="portfolio" className="bg-surface border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="https://" />
                </div>
                
                <button type="button" className="bg-primary text-white font-medium py-4 rounded-lg mt-2 hover:bg-primary/90 transition-colors">
                  Kirim Lamaran
                </button>
              </form>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
