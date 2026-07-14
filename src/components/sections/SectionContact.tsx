import { CONTACT_INFO } from "@/constants/data";
import { MapPin, Mail, Phone } from "lucide-react";

export function SectionContact() {
  return (
    <section className="bg-surface text-white py-28">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-primary mb-6">Contact</p>
            <h2 className="text-5xl font-bold leading-tight tracking-[-0.03em]">
              Let’s discuss your next architecture or interior project.
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70">
              Reach out to schedule a consultation or to learn more about our design process and packages.
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <div className="rounded-[28px] border border-border/70 bg-background p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                  <MapPin size={20} />
                </div>
                <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">Address</p>
                <p className="text-sm text-white/70 leading-relaxed">{CONTACT_INFO.address}</p>
              </div>
              <div className="rounded-[28px] border border-border/70 bg-background p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                  <Mail size={20} />
                </div>
                <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">Email</p>
                <p className="text-sm text-white/70 leading-relaxed">{CONTACT_INFO.email}</p>
              </div>
              <div className="rounded-[28px] border border-border/70 bg-background p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                  <Phone size={20} />
                </div>
                <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">Phone</p>
                <p className="text-sm text-white/70 leading-relaxed">{CONTACT_INFO.phone}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[40px] border border-border/70 bg-background/90 p-10 shadow-[0_24px_70px_rgba(0,0,0,0.26)]">
            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block text-sm text-white/70">
                  <span className="mb-2 block">Nama</span>
                  <input
                    type="text"
                    placeholder="Nama lengkap"
                    className="w-full rounded-3xl border border-border/70 bg-surface px-4 py-4 text-white outline-none transition focus:border-primary"
                  />
                </label>
                <label className="block text-sm text-white/70">
                  <span className="mb-2 block">Email</span>
                  <input
                    type="email"
                    placeholder="email@contoh.com"
                    className="w-full rounded-3xl border border-border/70 bg-surface px-4 py-4 text-white outline-none transition focus:border-primary"
                  />
                </label>
              </div>
              <label className="block text-sm text-white/70">
                <span className="mb-2 block">Subjek</span>
                <input
                  type="text"
                  placeholder="Judul pesan"
                  className="w-full rounded-3xl border border-border/70 bg-surface px-4 py-4 text-white outline-none transition focus:border-primary"
                />
              </label>
              <label className="block text-sm text-white/70">
                <span className="mb-2 block">Pesan</span>
                <textarea
                  rows={5}
                  placeholder="Ceritakan tentang proyek atau pertanyaan Anda..."
                  className="w-full rounded-[28px] border border-border/70 bg-surface px-4 py-4 text-white outline-none transition focus:border-primary"
                />
              </label>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white transition hover:bg-primary/90"
              >
                Send a Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
