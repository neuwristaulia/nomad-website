import { About } from "@/components/sections/About";
import { SectionTitle } from "@/components/SectionTitle";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-white">
      <About />
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <SectionTitle title="Sejarah & Filosofi" subtitle="About" centered />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Sejarah Kami</h3>
                <p className="text-white/80 leading-relaxed">
                  Nomad Studio dibentuk oleh sekelompok arsitek dan desainer interior dengan visi untuk menciptakan ruang yang memiliki estetika yang kuat dan fungsi yang elegan.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Misi Kami</h3>
                <p className="text-white/80 leading-relaxed">
                  Mewujudkan desain yang meaningful, berkualitas tinggi, dan selaras dengan gaya hidup klien.
                </p>
              </div>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Visi Kami</h3>
                <p className="text-white/80 leading-relaxed">
                  Menjadi studio pilihan untuk proyek arsitektur dan interior masa depan yang penuh gaya dan ketenangan.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Nilai Perusahaan</h3>
                <p className="text-white/80 leading-relaxed">
                  Integritas, ketelitian, keberlanjutan, dan pengalaman klien adalah fondasi setiap proyek yang kami tangani.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
