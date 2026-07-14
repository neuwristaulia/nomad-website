import { FadeUp } from "@/components/FadeUp";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionTitle({ title, subtitle, centered = false }: SectionTitleProps) {
  return (
    <FadeUp delay={0.1} className={`mb-12 ${centered ? "text-center" : ""}`}>
      {subtitle && (
        <span className="text-primary font-medium tracking-wider uppercase text-sm mb-3 block">
          {subtitle}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
        {title}
      </h2>
      <div className={`h-1 rounded-full bg-primary w-24 mt-6 ${centered ? "mx-auto" : ""}`} />
    </FadeUp>
  );
}
