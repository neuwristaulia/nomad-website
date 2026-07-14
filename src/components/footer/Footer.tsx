import Link from "next/link";
import { ExternalLink, Globe2, Link2, Share2 } from "lucide-react";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/constants/data";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/70 text-white/80">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white">
              Nomad
            </Link>
            <p className="leading-relaxed text-sm text-white/70 max-w-sm">
              Studio desain arsitektur dan interior yang menghadirkan ruang dengan karakter kuat, material premium, dan detail yang elegan.
            </p>
            <div className="flex items-center gap-3">
              <Link href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Globe2 size={16} />
              </Link>
              <Link href="#" aria-label="Linkedin" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Link2 size={16} />
              </Link>
              <Link href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Share2 size={16} />
              </Link>
              <Link href="#" aria-label="Twitter" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <ExternalLink size={16} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-primary mb-6">
              Menu
            </h3>
            <ul className="space-y-3 text-sm">
              {['Home', 'About', 'Services', 'Portfolio', 'Pricing', 'Career', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`/${item === 'Home' ? '' : item.toLowerCase()}`} className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-primary mb-6">
              Layanan
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Desain Arsitektur
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Desain Interior
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Manajemen Proyek
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Konsultasi Tata Ruang
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-primary mb-6">
              Kontak
            </h3>
            <p className="text-sm leading-relaxed text-white/70 mb-4">
              {CONTACT_INFO.address}
            </p>
            <p className="text-sm text-white/70 mb-2">{CONTACT_INFO.email}</p>
            <p className="text-sm text-white/70">{CONTACT_INFO.phone}</p>
          </div>
        </div>

        <div className="mt-16 border-t border-border/60 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm text-white/60">
          <p>© {new Date().getFullYear()} Nomad Studio. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
