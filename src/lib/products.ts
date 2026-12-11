import type { Locale } from "@/i18n/config";

export type ProductSlug = "plenavia" | "fendle";

export interface Product {
  slug: ProductSlug;
  name: string;
  url: string;
  accent: string;
  tagline: Record<Locale, string>;
  description: Record<Locale, string>;
  features: Record<Locale, string[]>;
}

export const products: Product[] = [
  {
    slug: "plenavia",
    name: "Plenavia",
    url: "https://plenavia.app",
    accent: "#E8A0BF",
    tagline: {
      pt: "Companheira para percepção natural da fertilidade e Método Billings.",
      en: "Natural fertility awareness and Billings Method companion.",
    },
    description: {
      pt: "A Plenavia ajuda mulheres e casais a registrar e compreender os sinais naturais de fertilidade, com base no Método de Ovulação Billings — de forma simples, privada e respeitosa.",
      en: "Plenavia helps women and couples record and understand natural fertility signs based on the Billings Ovulation Method — simply, privately and respectfully.",
    },
    features: {
      pt: ["Registro diário de sinais", "Gráfico de ciclo intuitivo", "Dados privados no seu dispositivo", "Conteúdo educativo"],
      en: ["Daily sign tracking", "Intuitive cycle chart", "Private, on-device data", "Educational content"],
    },
  },
  {
    slug: "fendle",
    name: "Fendle",
    url: "https://fendle.app",
    accent: "#16E3BA",
    tagline: {
      pt: "Ferramentas com IA para crescimento profissional e desenvolvimento de carreira.",
      en: "AI-powered tools for professional growth and career development.",
    },
    description: {
      pt: "O Fendle usa inteligência artificial para apoiar profissionais em cada etapa da carreira — da preparação para entrevistas ao planejamento de crescimento.",
      en: "Fendle uses artificial intelligence to support professionals at every career stage — from interview preparation to growth planning.",
    },
    features: {
      pt: ["Assistente de carreira com IA", "Preparação para entrevistas", "Plano de desenvolvimento", "Insights personalizados"],
      en: ["AI career assistant", "Interview preparation", "Development planning", "Personalized insights"],
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
