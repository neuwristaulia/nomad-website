import { FadeUp } from "@/components/FadeUp";
import { SectionTitle } from "@/components/SectionTitle";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Budi Santoso",
    role: "CEO, Tech Inovasi",
    content: "Kolaborasi dengan Nomad Studio sangat luar biasa. Mereka memahami visi kami untuk ruang kantor baru dan menghadirkannya dengan cara yang melebihi ekspektasi. Desain mereka benar-benar meningkatkan produktivitas tim kami.",
  },
  {
    name: "Siti Rahmawati",
    role: "Pemilik Rumah, Casa House",
    content: "Rumah impian kami menjadi kenyataan berkat tim Nomad. Perhatian terhadap detail dan pemilihan material sangat brilian. Kami sangat menikmati setiap sudut rumah baru kami.",
  },
  {
    name: "Andi Wijaya",
    role: "Direktur, Retail Group",
    content: "Profesionalisme tingkat tinggi dan kemampuan untuk menyelesaikan proyek tepat waktu. Desain interior untuk flagship store kami mendapat banyak pujian dari pelanggan.",
  },
];

export function Testimonial() {
  return (
    <section className="py-24 bg-background" id="testimonials">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <SectionTitle title="Testimoni Klien" subtitle="Ulasan" centered />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {TESTIMONIALS.map((testimonial, index) => (
            <FadeUp key={index} delay={0.1 * (index + 1)}>
              <div className="bg-surface border border-border p-8 rounded-2xl h-full flex flex-col transition-colors hover:border-primary/50 group">
                <Quote size={40} className="text-primary/20 mb-6 group-hover:text-primary/40 transition-colors" />
                <p className="text-white/80 leading-relaxed mb-8 flex-grow">
                  "{testimonial.content}"
                </p>
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-primary">{testimonial.role}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
