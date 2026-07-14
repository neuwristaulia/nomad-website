import { SectionTitle } from "@/components/SectionTitle";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SERVICES } from "@/constants/data";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-white">
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <SectionTitle title="Layanan Kami" subtitle="Services" centered />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mt-12">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
