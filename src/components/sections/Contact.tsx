import { FadeUp } from "@/components/FadeUp";
import { SectionTitle } from "@/components/SectionTitle";
import { CONTACT_INFO } from "@/constants/data";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section className="py-24 bg-background" id="contact">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <SectionTitle title="Mari Bicarakan Proyek Anda" subtitle="Kontak" />
            <FadeUp delay={0.2}>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Punya ide yang ingin diwujudkan? Hubungi tim kami untuk konsultasi awal. Kami siap membantu Anda merancang ruang impian dengan pendekatan profesional.
              </p>
              
              <div className="flex flex-col gap-8 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center text-primary flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Kantor Pusat</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center text-primary flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Telepon</h4>
                    <p className="text-muted-foreground text-sm">
                      +62 811 2345 6789
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center text-primary flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Email</h4>
                    <p className="text-muted-foreground text-sm">
                      hello@nomadstudio.com
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
          
          <div className="h-[500px] bg-surface rounded-3xl overflow-hidden border border-border relative">
            <FadeUp className="w-full h-full">
              {/* Google Maps Placeholder */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.30360279116!2d112.61819767503455!3d-7.978404475155482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd629c7b7ff8d4f%3A0x48fb44f81f6f5228!2sJl.%20Papa%20Biru%2C%20Malang%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
                className="w-full h-full filter grayscale contrast-125 opacity-80"
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </FadeUp>
          </div>
          
        </div>
      </div>
    </section>
  );
}
