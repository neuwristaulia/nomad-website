export type ServiceIcon = "architecture" | "interior" | "planning" | "project";

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  gallery: string[];
  client: string;
  location: string;
  year: string;
  area: string;
  description: string;
}

export interface PricingPackage {
  title: string;
  value: string;
  description: string;
  features: string[];
  popular: boolean;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface CareerOpening {
  title: string;
  type: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ContactInfo {
  address: string;
  email: string;
  phone: string;
}
